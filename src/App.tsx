import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ContactSection } from './components/ContactSection';
import { ExperienceAndSkills } from './components/ExperienceAndSkills';
import { Footer } from './components/Footer';
import { Header, SectionId } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InteractiveSandbox, SandboxTab } from './components/InteractiveSandbox';
import { InteractiveWorks } from './components/InteractiveWorks';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Language } from './data/portfolioData';

const TRACKED_SECTIONS: SectionId[] = [
  'top',
  'works',
  'sandbox',
  'experience',
  'skills',
  'contact',
];

export default function App() {
  const lang: Language = 'en';
  const [sandboxTab, setSandboxTab] = useState<SandboxTab>('llm');
  const [activeSection, setActiveSection] = useState<SectionId>('top');

  useEffect(() => {
    const computeActiveSection = () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 80) {
        setActiveSection('contact');
        return;
      }

      const offset = 150;
      let current: SectionId = 'top';
      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    computeActiveSection();
    window.addEventListener('scroll', computeActiveSection, { passive: true });
    window.addEventListener('resize', computeActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', computeActiveSection);
      window.removeEventListener('resize', computeActiveSection);
    };
  }, []);

  const handleJumpToSandbox = (tabId: SandboxTab) => {
    setSandboxTab(tabId);
    const el = document.getElementById('sandbox');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F8F4] text-[#1B261E]">
        <ScrollProgressBar />
        <Header lang={lang} activeSection={activeSection} />
        <main>
          <HeroSection
            lang={lang}
            onJumpToSandbox={handleJumpToSandbox}
          />
          <InteractiveWorks lang={lang} onJumpToSandbox={handleJumpToSandbox} />
          <InteractiveSandbox
            lang={lang}
            activeTab={sandboxTab}
            onChangeTab={setSandboxTab}
          />
          <ExperienceAndSkills lang={lang} />
          <ContactSection lang={lang} />
        </main>
        <Footer lang={lang} />
      </div>
    </MotionConfig>
  );
}
