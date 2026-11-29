import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ContactSection } from './components/ContactSection';
import { ExperienceAndSkills } from './components/ExperienceAndSkills';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InteractiveSandbox, SandboxTab } from './components/InteractiveSandbox';
import { InteractiveWorks } from './components/InteractiveWorks';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Language } from './data/portfolioData';

export default function App() {
  const lang: Language = 'en';
  const [sandboxTab, setSandboxTab] = useState<SandboxTab>('llm');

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
        <Header lang={lang} />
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
