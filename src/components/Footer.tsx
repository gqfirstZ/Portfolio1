import { ArrowUp, Download, Linkedin, Mail, Phone } from 'lucide-react';
import { Language, PROFILE, RESUME_PDF_PATH } from '../data/portfolioData';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  return (
    <footer className="border-t border-[#DCE2D4] bg-[#F7F8F4] py-12">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <p className="font-serif text-lg font-medium text-[#1B261E]">
              {PROFILE.fullName}
            </p>
            <p className="mt-1 text-sm text-[#4E5D52]">
              {PROFILE.title[lang]} · {PROFILE.location[lang]}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#4E5D52]">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#1B261E] transition-colors whitespace-nowrap"
            >
              <Linkedin className="w-4 h-4 text-[#2E5A44]" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.upworkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#1B261E] transition-colors whitespace-nowrap"
            >
              <span className="font-serif text-xs font-semibold text-[#2E5A44]">Up</span>
              <span>Upwork</span>
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#1B261E] transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4 text-[#2E5A44]" />
              <span>Email</span>
            </a>
            <a
              href={PROFILE.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-[#1B261E] transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#2E5A44]" />
              <span className="tabular-nums">{PROFILE.phone}</span>
            </a>
            <a
              href={RESUME_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#1B261E] transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4 text-[#2E5A44]" />
              <span>Resume PDF</span>
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#DCE2D4] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#68776B]">
          <p>
            © {new Date().getFullYear()} {PROFILE.fullName}.{' '}
            {lang === 'th'
              ? 'จัดทำขึ้นเพื่อแสดงประสบการณ์จริงและเปิดโอกาสในการร่วมงาน'
              : 'Crafted to showcase real AI evaluation experience and open collaboration.'}
          </p>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-[#4E5D52] hover:text-[#1B261E] transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <span>{lang === 'th' ? 'กลับขึ้นด้านบน' : 'Back to top'}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
