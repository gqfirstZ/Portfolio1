import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { Language } from '../data/portfolioData';

export type SectionId = 'top' | 'works' | 'sandbox' | 'experience' | 'skills' | 'contact';

interface HeaderProps {
  lang: Language;
  activeSection: SectionId;
}

export function Header({ lang: _lang, activeSection }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { id: SectionId; href: string; label: string }[] = [
    { id: 'works', href: '#works', label: 'Works' },
    { id: 'sandbox', href: '#sandbox', label: 'Demo' },
    { id: 'experience', href: '#experience', label: 'Experience' },
    { id: 'skills', href: '#skills', label: 'Skills' },
    { id: 'contact', href: '#contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F7F8F4]/92 backdrop-blur-md border-b border-[#DCE2D4]/70">
      <div className="w-full max-w-[1120px] mx-auto px-6 h-16 md:h-20 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single text element wordmark (right on mobile, left on desktop) */}
        <a
          href="#top"
          aria-label="Back to top"
          className="order-2 md:order-1 font-serif text-xl md:text-2xl font-normal tracking-tight text-[#1B261E] hover:text-[#2E5A44] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E5A44]"
        >
          K
        </a>

        {/* Zone 2: Clean single-line editorial navigation links with active scroll-spy */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex md:order-2 items-center gap-8 text-[13px] font-medium tracking-[0.04em] text-[#4E5D52]"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E5A44] ${
                  isActive
                    ? 'border-[#2E5A44] text-[#1B261E]'
                    : 'border-transparent hover:border-[#2E5A44]/40 hover:text-[#1B261E]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Mobile menu button (left on mobile) + primary action (right on desktop) */}
        <div className="order-1 md:order-3 flex items-center shrink-0">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium tracking-[0.03em] text-[#F7F8F4] bg-[#2E5A44] hover:bg-[#234735] rounded-[3px] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E5A44]"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="md:hidden -ml-3 inline-flex items-center justify-center w-11 h-11 rounded-[3px] text-[#1B261E] hover:bg-[#EEF1E8] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E5A44]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-[#DCE2D4] bg-[#F7F8F4] px-6 py-5"
          >
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`py-3 text-base font-medium border-b border-[#DCE2D4]/70 last:border-b-0 transition-colors flex items-center justify-between ${
                      isActive ? 'text-[#2E5A44]' : 'text-[#1B261E] hover:text-[#2E5A44]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="text-[11px] font-mono text-[#2E5A44]">Current</span>
                    )}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[#F7F8F4] bg-[#2E5A44] hover:bg-[#234735] rounded-[3px] transition-colors"
              >
                Let&apos;s Talk
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
