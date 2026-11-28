import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Language } from '../data/portfolioData';

interface HeaderProps {
  lang: Language;
}

export function Header({ lang }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: '#works', label: lang === 'th' ? 'ผลงาน' : 'Works' },
    { href: '#sandbox', label: lang === 'th' ? 'ทดลองประเมิน' : 'Sandbox' },
    { href: '#experience', label: lang === 'th' ? 'ประสบการณ์' : 'Experience' },
    { href: '#skills', label: lang === 'th' ? 'ทักษะ' : 'Skills' },
    { href: '#contact', label: lang === 'th' ? 'ติดต่อ' : 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F7F8F4]/92 backdrop-blur-md border-b border-[#DCE2D4]">
      <div className="w-full max-w-[1160px] mx-auto px-6 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single text element wordmark (right on mobile, left on desktop) */}
        <a
          href="#top"
          className="order-2 md:order-1 font-serif text-lg font-medium tracking-tight text-[#1B261E] hover:text-[#2E5A44] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E5A44]"
        >
          K
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label={lang === 'th' ? 'เมนูหลัก' : 'Primary navigation'}
          className="hidden md:flex md:order-2 items-center gap-7 text-sm font-medium text-[#4E5D52]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-1 border-b border-transparent hover:border-[#2E5A44] hover:text-[#1B261E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E5A44]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Mobile menu button (left on mobile) + primary action (right on desktop) */}
        <div className="order-1 md:order-3 flex items-center shrink-0">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#F7F8F4] bg-[#2E5A44] hover:bg-[#234735] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E5A44]"
          >
            {lang === 'th' ? 'ชวนร่วมงาน' : "Let's Talk"}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={lang === 'th' ? 'เปิดหรือปิดเมนูนำทาง' : 'Toggle navigation menu'}
            className="md:hidden -ml-3 inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#1B261E] hover:bg-[#EEF1E8] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E5A44]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#DCE2D4] bg-[#F7F8F4] px-6 py-5">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-[#1B261E] border-b border-[#DCE2D4]/70 last:border-b-0 hover:text-[#2E5A44] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#F7F8F4] bg-[#2E5A44] hover:bg-[#234735] rounded-lg transition-colors"
            >
              {lang === 'th' ? 'ชวนร่วมงาน' : "Let's Talk"}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
