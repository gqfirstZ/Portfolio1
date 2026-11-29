import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { Language, PROFILE, RESUME_PDF_PATH } from '../data/portfolioData';

interface ContactSectionProps {
  lang: Language;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 border-t border-[#DCE2D4]/80">
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Warm Approachable Greeting */}
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.06em] font-medium text-[#2E5A44]">Get in Touch</p>
            <h2 className="mt-2.5 font-serif text-3xl md:text-4xl font-normal tracking-tight text-[#1B261E]">
              Let&apos;s talk about your next AI data project
            </h2>
            <p className="mt-4 text-[15px] leading-[1.75] text-[#4E5D52] max-w-[44ch]">
              Open to remote projects and full-time roles in LLM evaluation, multimodal QA, and Thai–English localization. Reach out on whichever channel suits you—I reply within 24 hours.
            </p>
            <p className="mt-6 pt-5 border-t border-[#DCE2D4]/80 text-xs text-[#68776B] leading-relaxed">
              Chiang Mai, Thailand (GMT+7) · Async &amp; global timezone friendly
            </p>
          </div>

          {/* Right Column: Accessible Social & Direct Contact Channels */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#DCE2D4]/90 rounded-[4px] px-6 sm:px-8 py-2 divide-y divide-[#DCE2D4]/80">
            {/* LinkedIn */}
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-5 flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-[#EEF1E8] border border-[#DCE2D4] flex items-center justify-center shrink-0 text-[#2E5A44] group-hover:bg-[#2E5A44] group-hover:text-[#F7F8F4] transition-colors">
                  <Linkedin className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#1B261E] group-hover:text-[#2E5A44] transition-colors">
                    LinkedIn
                  </p>
                  <p className="text-xs text-[#4E5D52] truncate">{PROFILE.linkedinHandle}</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#68776B] group-hover:text-[#1B261E] shrink-0" />
            </a>

            {/* Upwork */}
            <a
              href={PROFILE.upworkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-5 flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-[#EEF1E8] border border-[#DCE2D4] flex items-center justify-center shrink-0 font-serif text-sm font-semibold text-[#2E5A44] group-hover:bg-[#2E5A44] group-hover:text-[#F7F8F4] transition-colors">
                  Up
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#1B261E] group-hover:text-[#2E5A44] transition-colors">
                    Upwork · 5.0 / 5.0
                  </p>
                  <p className="text-xs text-[#4E5D52] truncate">
                    {lang === 'th'
                      ? 'ดูผลงาน รีวิว หรือส่งคำเชิญร่วมงานผ่าน Upwork'
                      : 'View reviews & hire directly on Upwork'}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#68776B] group-hover:text-[#1B261E] shrink-0" />
            </a>

            {/* Email */}
            <div className="py-5 flex items-center justify-between gap-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3.5 min-w-0 group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#EEF1E8] border border-[#DCE2D4] flex items-center justify-center shrink-0 text-[#2E5A44] group-hover:bg-[#2E5A44] group-hover:text-[#F7F8F4] transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#1B261E] group-hover:text-[#2E5A44] transition-colors">
                    {lang === 'th' ? 'อีเมล (Email)' : 'Email'}
                  </p>
                  <p className="text-xs text-[#4E5D52] truncate">{PROFILE.email}</p>
                </div>
              </a>

              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, 'email')}
                aria-label={lang === 'th' ? 'คัดลอกอีเมล' : 'Copy email address'}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#4E5D52] hover:text-[#1B261E] bg-[#EEF1E8] hover:bg-[#E3E8DB] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#265C3E]" />
                    <span className="text-[#265C3E]">
                      {lang === 'th' ? 'คัดลอกแล้ว' : 'Copied'}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{lang === 'th' ? 'คัดลอก' : 'Copy'}</span>
                  </>
                )}
              </button>
            </div>

            {/* Phone & WhatsApp */}
            <div className="py-5 flex items-center justify-between gap-4">
              <a
                href={PROFILE.phoneHref}
                className="flex items-center gap-3.5 min-w-0 group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#EEF1E8] border border-[#DCE2D4] flex items-center justify-center shrink-0 text-[#2E5A44] group-hover:bg-[#2E5A44] group-hover:text-[#F7F8F4] transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#1B261E] group-hover:text-[#2E5A44] transition-colors">
                    {lang === 'th' ? 'โทรศัพท์ / WhatsApp' : 'Phone / WhatsApp'}
                  </p>
                  <p className="text-xs text-[#4E5D52] font-mono tabular-nums">
                    {PROFILE.phone}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={PROFILE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#1B261E] bg-[#EEF1E8] hover:bg-[#E3E8DB] rounded-md transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#2E5A44]" />
                  <span>WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  aria-label={lang === 'th' ? 'คัดลอกเบอร์โทร' : 'Copy phone number'}
                  className="inline-flex items-center justify-center w-8 h-8 text-[#4E5D52] hover:text-[#1B261E] bg-[#EEF1E8] hover:bg-[#E3E8DB] rounded-md transition-colors cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-3.5 h-3.5 text-[#265C3E]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Direct Resume PDF */}
            <a
              href={RESUME_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="py-5 flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-[#EEF1E8] border border-[#DCE2D4] flex items-center justify-center shrink-0 text-[#2E5A44] group-hover:bg-[#2E5A44] group-hover:text-[#F7F8F4] transition-colors">
                  <Download className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#1B261E] group-hover:text-[#2E5A44] transition-colors">
                    {lang === 'th' ? 'เรซูเม่ฉบับเต็ม (Resume PDF)' : 'Full Resume (PDF)'}
                  </p>
                  <p className="text-xs text-[#4E5D52]">
                    {lang === 'th'
                      ? 'เปิดอ่านหรือดาวน์โหลดไฟล์ต้นฉบับ'
                      : 'View or download original CV document'}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#68776B] group-hover:text-[#1B261E] shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
