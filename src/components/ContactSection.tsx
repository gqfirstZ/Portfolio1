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
    <section id="contact" className="py-20 md:py-28 border-t border-[#DCE2D4]">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Warm Approachable Greeting */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#2E5A44]">
              {lang === 'th' ? '05. ติดต่อและชวนร่วมงาน' : '05. Get in Touch'}
            </p>
            <h2 className="mt-2 font-serif text-3xl md:text-4xl font-medium tracking-tight text-[#1B261E]">
              {lang === 'th'
                ? 'ยินดีพูดคุยและร่วมงานกันอย่างเป็นกันเองครับ'
                : "Let's talk about your next AI data project"}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4E5D52]">
              {lang === 'th'
                ? 'ไม่ว่าคุณกำลังมองหาคนช่วยประเมินผลลัพธ์ LLM, ตรวจคุณภาพข้อมูลภาพ/วิดีโอ/เสียง, งานแปลและ Localization QA ไทย–อังกฤษ หรือแค่อยากทักทายสอบถามคิวงาน สามารถทักมาได้ทุกช่องทางที่สะดวกเลยครับ ปกติตอบกลับภายใน 24 ชั่วโมง'
                : 'Whether you need reliable LLM evaluation, multimodal annotation, Thai–English localization QA, or simply want to say hello and check availability, feel free to reach out through whichever channel is easiest for you. I typically reply within 24 hours.'}
            </p>
            <p className="mt-6 pt-5 border-t border-[#DCE2D4] text-xs text-[#68776B] leading-relaxed">
              {lang === 'th'
                ? 'ประจำอยู่ที่เชียงใหม่ (GMT+7) · คุ้นเคยกับการทำงานแบบ Remote ร่วมกับทีมต่างชาติและต่าง Timezone'
                : 'Based in Chiang Mai, Thailand (GMT+7) · Experienced with global remote teams and async workflows.'}
            </p>
          </div>

          {/* Right Column: Accessible Social & Direct Contact Channels */}
          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#DCE2D4] rounded-2xl px-6 sm:px-8 py-2 divide-y divide-[#DCE2D4]">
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
