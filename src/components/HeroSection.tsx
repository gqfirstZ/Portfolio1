import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Language,
  PROFILE,
  PROOF_METRICS,
  RESUME_PDF_PATH,
} from '../data/portfolioData';

interface HeroSectionProps {
  lang: Language;
  onJumpToSandbox: (tabId: 'llm' | 'image' | 'localization' | 'asr') => void;
}

interface CollagePair {
  id: string;
  label: string;
  mainImage: string;
  mainAlt: string;
  mainPosition: string;
  insetImage: string;
  insetAlt: string;
  insetPosition: string;
  sandboxTab: 'llm' | 'image' | 'localization' | 'asr';
}

const COLLAGE_PAIRS: CollagePair[] = [
  {
    id: 'multimodal-asr',
    label: 'Human Signal · SIGMA AI',
    mainImage: '/assets/aistudio/Human_signal_75156ecc.png',
    mainAlt: 'Human Signal 5-dimension visual evaluation screen showing Thai Pad Thai brief',
    mainPosition: 'object-center',
    insetImage: '/assets/aistudio/Transcript_segment_with_tools_datacompute_0a3e3a2c.png',
    insetAlt: 'DataCompute audio waveform segmentation and Thai ASR workspace',
    insetPosition: 'object-left-top',
    sandboxTab: 'image',
  },
  {
    id: 'ranking-llm',
    label: 'Human Signal · Rekan Remote',
    mainImage: '/assets/aistudio/Human_signal1_2589e7db.png',
    mainAlt: 'Human Signal side-by-side image preference ranking for Thai Khao Lam campaign',
    mainPosition: 'object-center',
    insetImage: '/assets/aistudio/__________2026-11-26_094122_23939953.png',
    insetAlt: 'Rekan Remote multimodal LLM side-by-side response comparison interface',
    insetPosition: 'object-left-top',
    sandboxTab: 'llm',
  },
];

export function HeroSection({ lang, onJumpToSandbox }: HeroSectionProps) {
  const [pairIndex, setPairIndex] = useState(0);
  const currentPair = COLLAGE_PAIRS[pairIndex];

  const handleCyclePair = () => {
    setPairIndex((prev) => (prev + 1) % COLLAGE_PAIRS.length);
  };

  return (
    <section id="top" className="pt-12 pb-20 md:pt-24 md:pb-28">
      <div className="max-w-[1120px] mx-auto px-6">
        {/* Editorial Asymmetric Split: Layered Visual Collage Left, Serene Typography Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Overlapping Dual-Frame Editorial Collage */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[430px] lg:max-w-none pb-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPair.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="relative"
                >
                  {/* Primary Vertical Editorial Frame */}
                  <button
                    type="button"
                    onClick={handleCyclePair}
                    aria-label="Switch featured real-work visual preview"
                    className="block w-[82%] aspect-[4/5] overflow-hidden rounded-[2px] bg-[#EEF1E8] shadow-[0_14px_40px_rgba(27,38,30,0.06)] cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E5A44]"
                  >
                    <img
                      src={currentPair.mainImage}
                      alt={currentPair.mainAlt}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${currentPair.mainPosition} transition-transform duration-700 group-hover:scale-[1.03]`}
                    />
                  </button>

                  {/* Overlapping Inset Detail Frame */}
                  <button
                    type="button"
                    onClick={handleCyclePair}
                    aria-label="Switch overlapping workspace capture"
                    className="absolute right-0 bottom-5 w-[47%] aspect-[4/4] overflow-hidden rounded-[2px] border-[6px] border-[#F7F8F4] bg-[#FFFFFF] shadow-[0_14px_34px_rgba(27,38,30,0.10)] cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E5A44]"
                  >
                    <img
                      src={currentPair.insetImage}
                      alt={currentPair.insetAlt}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${currentPair.insetPosition} transition-transform duration-700 group-hover:scale-[1.04]`}
                    />
                  </button>
                </motion.div>
              </AnimatePresence>

              {/* Whisper-Quiet Editorial Caption & Subtle Switcher */}
              <div className="mt-5 flex items-center justify-between gap-4 text-xs text-[#68776B]">
                <span>{currentPair.label}</span>
                <button
                  type="button"
                  onClick={handleCyclePair}
                  className="text-[#2E5A44] hover:text-[#1B261E] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Next capture ({pairIndex + 1}/{COLLAGE_PAIRS.length})
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Serene High-Whitespace Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 lg:pl-8"
          >
            <p className="text-xs sm:text-[13px] tracking-[0.04em] leading-relaxed text-[#2E5A44] font-medium">
              {PROFILE.fullName} · AI Data Specialist | Data Annotation | Data Quality | Data Analysis
            </p>

            <h1 className="mt-4 font-serif text-[clamp(2.35rem,4.5vw,3.75rem)] leading-[1.12] tracking-[-0.02em] text-[#1B261E] font-normal max-w-[15ch]">
              Thoughtful evaluation for AI that earns trust.
            </h1>

            <p className="mt-6 text-[15px] md:text-base leading-[1.8] text-[#4E5D52] max-w-[46ch]">
              LLM safety, multimodal image rubrics, video localization, and Thai–English ASR—crafted with care for global AI teams.
            </p>

            {/* Clean Single Focal CTA + Quiet Editorial Links */}
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href="#works"
                className="inline-flex items-center justify-center px-7 py-3.5 text-[13px] font-medium tracking-[0.06em] text-[#F7F8F4] bg-[#2E5A44] hover:bg-[#234735] rounded-[3px] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E5A44]"
              >
                Explore Selected Work
              </a>

              <button
                type="button"
                onClick={() => onJumpToSandbox(currentPair.sandboxTab)}
                className="py-1 text-[13px] font-medium text-[#1B261E] border-b border-[#2E5A44]/40 hover:border-[#2E5A44] hover:text-[#2E5A44] transition-colors cursor-pointer whitespace-nowrap"
              >
                Try Live Demo
              </button>

              <a
                href={RESUME_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1 text-[13px] font-medium text-[#4E5D52] border-b border-transparent hover:border-[#2E5A44] hover:text-[#1B261E] transition-colors whitespace-nowrap"
              >
                Resume PDF
              </a>
            </div>
          </motion.div>
        </div>

        {/* Serene Full-Width Proof Strip Below */}
        <div className="mt-20 md:mt-24 pt-10 border-t border-[#DCE2D4]/80 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {PROOF_METRICS.map((metric, idx) => (
            <div key={idx} className="flex flex-col">
              <span className="font-serif text-3xl md:text-[34px] font-normal text-[#1B261E] tracking-tight tabular-nums">
                {metric.value}
              </span>
              <span className="mt-1.5 text-xs sm:text-sm text-[#4E5D52]">
                {metric.label[lang]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
