import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';
const DEFAULT_RECIPIENT = 'kritsanakansinthusakun@gmail.com';

const ALLOWED_TOPICS = new Set(['llm', 'localization', 'remote-role', 'coffee-chat']);
const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

// Simple in-memory rate limiter (5 requests per 15 minutes per IP)
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  if (rateBuckets.size > 500) {
    for (const [key, entry] of rateBuckets.entries()) {
      if (entry.resetAt <= now) rateBuckets.delete(key);
    }
  }
  const existing = rateBuckets.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (existing.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  existing.count += 1;
  return true;
}

function stripHeaderControls(value: string): string {
  return value.replace(/[\r\n\t]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildEmailHtml(params: {
  name: string;
  email: string;
  topicLabel: string;
  subject: string;
  message: string;
}): string {
  const safeName = escapeHtml(params.name);
  const safeEmail = escapeHtml(params.email);
  const safeTopic = escapeHtml(params.topicLabel);
  const safeSubject = escapeHtml(params.subject);
  const safeMessage = escapeHtml(params.message).replace(/\n/g, '<br />');

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #F7F8F4; padding: 28px; color: #1B261E;">
      <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 1px solid #DCE2D4; border-radius: 14px; overflow: hidden;">
        <div style="background: #2E5A44; color: #F7F8F4; padding: 20px 24px;">
          <p style="margin: 0; font-size: 12px; opacity: 0.9;">New Portfolio Inquiry</p>
          <h1 style="margin: 6px 0 0; font-size: 18px; font-weight: 600;">${safeSubject}</h1>
        </div>
        <div style="padding: 24px;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 18px;">
            <tr>
              <td style="padding: 6px 0; color: #68776B; width: 110px;">From</td>
              <td style="padding: 6px 0; font-weight: 600; color: #1B261E;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #68776B;">Reply-To</td>
              <td style="padding: 6px 0; color: #2E5A44;">${safeEmail}</td>
            </tr>
            <tr>
              <td style="padding: 6px 0; color: #68776B;">Topic</td>
              <td style="padding: 6px 0; color: #1B261E;">${safeTopic}</td>
            </tr>
          </table>
          <div style="background: #F7F8F4; border: 1px solid #DCE2D4; border-radius: 10px; padding: 16px; font-size: 14px; line-height: 1.7; color: #1B261E;">
            ${safeMessage}
          </div>
          <p style="margin: 18px 0 0; font-size: 12px; color: #68776B;">
            Sent directly from your Portfolio Contact Form. Reply to this email to respond directly to ${safeName}.
          </p>
        </div>
      </div>
    </div>
  `.trim();
}

async function sendContactEmail(payload: {
  name: string;
  email: string;
  topicLabel: string;
  subject: string;
  message: string;
}): Promise<{ delivered: true; provider: 'smtp' | 'resend' } | { delivered: false; reason: 'not_configured' }> {
  const recipient = stripHeaderControls(process.env.CONTACT_TO_EMAIL || DEFAULT_RECIPIENT);
  const fullSubject = `[Portfolio] ${payload.subject} — ${payload.name}`;
  const textBody = [
    `New message from your Portfolio Website`,
    `----------------------------------------`,
    `From: ${payload.name}`,
    `Reply-To: ${payload.email}`,
    `Topic: ${payload.topicLabel}`,
    ``,
    payload.message,
  ].join('\n');
  const htmlBody = buildEmailHtml(payload);

  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  if (smtpUser && smtpPass) {
    const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
    const smtpPort = Number(process.env.SMTP_PORT) || 465;
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${smtpUser}>`,
      to: recipient,
      replyTo: `"${payload.name.replace(/"/g, '')}" <${payload.email}>`,
      subject: fullSubject,
      text: textBody,
      html: htmlBody,
    });

    return { delivered: true, provider: 'smtp' };
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    const resendFrom =
      process.env.RESEND_FROM?.trim() || 'Portfolio Contact <onboarding@resend.dev>';
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: resendFrom,
        to: [recipient],
        reply_to: payload.email,
        subject: fullSubject,
        text: textBody,
        html: htmlBody,
      }),
    });

    if (!response.ok) {
      throw new Error(`Email provider returned status ${response.status}`);
    }

    return { delivered: true, provider: 'resend' };
  }

  return { delivered: false, reason: 'not_configured' };
}

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.post('/api/contact', async (req: Request, res: Response) => {
    try {
      const body = req.body as Record<string, unknown> | undefined;
      if (!body || typeof body !== 'object') {
        res.status(400).json({ ok: false, code: 'INVALID_PAYLOAD' });
        return;
      }

      // Honeypot check for automated spam bots
      if (typeof body.website === 'string' && body.website.trim().length > 0) {
        res.status(200).json({ ok: true });
        return;
      }

      const clientIp = req.ip || 'unknown';
      if (!checkRateLimit(clientIp)) {
        res.status(429).json({ ok: false, code: 'RATE_LIMITED' });
        return;
      }

      const rawName = typeof body.name === 'string' ? stripHeaderControls(body.name) : '';
      const rawEmail = typeof body.email === 'string' ? stripHeaderControls(body.email) : '';
      const rawTopic = typeof body.topic === 'string' ? body.topic.trim() : 'coffee-chat';
      const rawTopicLabel =
        typeof body.topicLabel === 'string' ? stripHeaderControls(body.topicLabel) : rawTopic;
      const rawSubject =
        typeof body.subject === 'string'
          ? stripHeaderControls(body.subject)
          : 'Portfolio Inquiry';
      const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';

      if (!rawName || rawName.length > 120) {
        res.status(400).json({ ok: false, code: 'INVALID_NAME' });
        return;
      }

      if (!rawEmail || rawEmail.length > 254 || !EMAIL_REGEX.test(rawEmail)) {
        res.status(400).json({ ok: false, code: 'INVALID_EMAIL' });
        return;
      }

      if (!rawMessage || rawMessage.length > 4000) {
        res.status(400).json({ ok: false, code: 'INVALID_MESSAGE' });
        return;
      }

      const safeTopic = ALLOWED_TOPICS.has(rawTopic) ? rawTopic : 'coffee-chat';
      const safeTopicLabel = rawTopicLabel.slice(0, 100) || safeTopic;
      const safeSubject = rawSubject.slice(0, 180) || 'Portfolio Inquiry';

      const result = await sendContactEmail({
        name: rawName,
        email: rawEmail,
        topicLabel: safeTopicLabel,
        subject: safeSubject,
        message: rawMessage,
      });

      if (!result.delivered) {
        res.status(503).json({ ok: false, code: 'EMAIL_NOT_CONFIGURED' });
        return;
      }

      res.status(200).json({ ok: true });
    } catch (err) {
      console.error('Contact email dispatch failed:', err instanceof Error ? err.message : 'Unknown error');
      res.status(502).json({ ok: false, code: 'DELIVERY_FAILED' });
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
