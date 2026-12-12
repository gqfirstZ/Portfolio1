import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Expand, Linkedin, Mail, X } from 'lucide-react';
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
  mainCompany: string;
  mainTitle: string;
  mainImage: string;
  mainAlt: string;
  mainPosition: string;
  insetCompany: string;
  insetTitle: string;
  insetImage: string;
  insetAlt: string;
  insetPosition: string;
  sandboxTab: 'llm' | 'image' | 'localization' | 'asr';
}

interface HeroZoomItem {
  company: string;
  title: string;
  src: string;
  alt: string;
}

const COLLAGE_PAIRS: CollagePair[] = [
  {
    id: 'multimodal-asr',
    label: 'Human Signal · SIGMA AI',
    mainCompany: 'Human Signal',
    mainTitle: '5-Dimension Rubric Evaluation — Pad Thai Brief',
    mainImage: '/assets/aistudio/Human_signal_75156ecc.png',
    mainAlt: 'Human Signal 5-dimension visual evaluation screen showing Thai Pad Thai brief',
    mainPosition: 'object-center',
    insetCompany: 'SIGMA AI · DataCompute',
    insetTitle: 'Waveform Segmentation & Thai ASR Diarization',
    insetImage: '/assets/aistudio/Transcript_segment_with_tools_datacompute_0a3e3a2c.png',
    insetAlt: 'DataCompute audio waveform segmentation and Thai ASR workspace',
    insetPosition: 'object-left-top',
    sandboxTab: 'image',
  },
  {
    id: 'ranking-llm',
    label: 'Human Signal · Rekan Remote',
    mainCompany: 'Human Signal',
    mainTitle: 'Side-by-Side Image Preference — Thailand Food Campaign',
    mainImage: '/assets/aistudio/Human_signal1_2589e7db.png',
    mainAlt: 'Human Signal side-by-side image preference ranking for Thai Khao Lam campaign',
    mainPosition: 'object-center',
    insetCompany: 'Rekan Remote',
    insetTitle: 'Side-by-Side LLM Comparison & Structured Rationale',
    insetImage: '/assets/aistudio/__________2026-11-26_094122_23939953.png',
    insetAlt: 'Rekan Remote multimodal LLM side-by-side response comparison interface',
    insetPosition: 'object-left-top',
    sandboxTab: 'llm',
  },
];

export function HeroSection({ lang, onJumpToSandbox }: HeroSectionProps) {
  const [pairIndex, setPairIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [zoomItem, setZoomItem] = useState<HeroZoomItem | null>(null);

  const currentPair = COLLAGE_PAIRS[pairIndex];

  const handleCyclePair = () => {
    setPairIndex((prev) => (prev + 1) % COLLAGE_PAIRS.length);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  useEffect(() => {
    if (!zoomItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomItem(null);
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [zoomItem]);

  return (
    <section id="top" className="pt-12 pb-20 md:pt-24 md:pb-28">
      <div className="max-w-[1120px] mx-auto px-6">
        {/* Editorial Asymmetric Split: Layered Visual Collage Left, Serene Typography Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Overlapping Dual-Frame Editorial Collage */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-[430px] lg:max-w-none pb-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPair.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="relative"
                >
                  {/* Primary Vertical Editorial Frame */}
                  <button
                    type="button"
                    onClick={() =>
                      setZoomItem({
                        company: currentPair.mainCompany,
                        title: currentPair.mainTitle,
                        src: currentPair.mainImage,
                        alt: currentPair.mainAlt,
                      })
                    }
                    aria-label={`Inspect ${currentPair.mainTitle}`}
                    className="relative block w-[82%] aspect-[4/5] overflow-hidden rounded-[3px] bg-[#EEF1E8] shadow-[0_14px_40px_rgba(27,38,30,0.06)] cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E5A44]"
                  >
                    <img
                      src={currentPair.mainImage}
                      alt={currentPair.mainAlt}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${currentPair.mainPosition} transition-transform duration-700 group-hover:scale-[1.03]`}
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[3px] bg-[#1B261E]/82 text-[#F7F8F4] text-[11px] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      <Expand className="w-3 h-3" />
                      <span>Inspect</span>
                    </span>
                  </button>

                  {/* Overlapping Inset Detail Frame */}
                  <button
                    type="button"
                    onClick={() =>
                      setZoomItem({
                        company: currentPair.insetCompany,
                        title: currentPair.insetTitle,
                        src: currentPair.insetImage,
                        alt: currentPair.insetAlt,
                      })
                    }
                    aria-label={`Inspect ${currentPair.insetTitle}`}
                    className="absolute right-0 bottom-5 w-[47%] aspect-[4/4] overflow-hidden rounded-[3px] border-[6px] border-[#F7F8F4] bg-[#FFFFFF] shadow-[0_14px_34px_rgba(27,38,30,0.10)] cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E5A44]"
                  >
                    <img
                      src={currentPair.insetImage}
                      alt={currentPair.insetAlt}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover ${currentPair.insetPosition} transition-transform duration-700 group-hover:scale-[1.04]`}
                    />
                    <span className="absolute bottom-2 right-2 inline-flex items-center justify-center w-6 h-6 rounded-[3px] bg-[#1B261E]/82 text-[#F7F8F4] opacity-0 group-hover:opacity-100 transition-opacity">
                      <Expand className="w-3 h-3" />
                    </span>
                  </button>
                </motion.div>
              </AnimatePresence>

              {/* Whisper-Quiet Editorial Caption & Switcher */}
              <div className="mt-5 flex items-center justify-between gap-4 text-xs text-[#68776B]">
                <span>{currentPair.label} · Click frame to zoom</span>
                <button
                  type="button"
                  onClick={handleCyclePair}
                  className="text-[#2E5A44] hover:text-[#1B261E] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Next set ({pairIndex + 1}/{COLLAGE_PAIRS.length})
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Serene High-Whitespace Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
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

            {/* Quick-Trust & Direct Contact Bar for Recruiters & Upwork Clients */}
            <div className="mt-9 pt-6 border-t border-[#DCE2D4]/80 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs sm:text-[13px] text-[#4E5D52]">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#1B261E] hover:text-[#2E5A44] transition-colors whitespace-nowrap"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#2E5A44]" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 opacity-60" />
              </a>

              <span aria-hidden="true" className="text-[#C5CFBC]">·</span>

              <a
                href={PROFILE.upworkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#1B261E] hover:text-[#2E5A44] transition-colors whitespace-nowrap"
              >
                <span className="font-serif font-semibold text-[#2E5A44] text-xs leading-none">
                  Up
                </span>
                <span>Upwork 5.0</span>
                <ArrowUpRight className="w-3 h-3 opacity-60" />
              </a>

              <span aria-hidden="true" className="text-[#C5CFBC]">·</span>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 text-[#1B261E] hover:text-[#2E5A44] transition-colors cursor-pointer whitespace-nowrap"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#265C3E]" />
                    <span className="text-[#265C3E] font-medium">Email copied</span>
                  </>
                ) : (
                  <>
                    <Mail className="w-3.5 h-3.5 text-[#2E5A44]" />
                    <span>Copy Email</span>
                    <Copy className="w-3 h-3 opacity-55" />
                  </>
                )}
              </button>

              <span aria-hidden="true" className="hidden sm:inline text-[#C5CFBC]">·</span>

              <span className="hidden sm:inline text-[#68776B] whitespace-nowrap">
                Remote Worldwide (GMT+7)
              </span>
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

      {/* Hero Real-Work Zoom Lightbox */}
      <AnimatePresence>
        {zoomItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label={zoomItem.title}
            onClick={() => setZoomItem(null)}
            className="fixed inset-0 z-[60] bg-[#141D17]/88 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl max-h-[90vh] bg-[#F7F8F4] border border-[#DCE2D4] rounded-[4px] overflow-hidden flex flex-col shadow-xl"
            >
              <div className="px-5 py-4 border-b border-[#DCE2D4] flex items-center justify-between gap-4 bg-[#FFFFFF]">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#2E5A44]">{zoomItem.company}</p>
                  <h3 className="mt-0.5 font-serif text-base sm:text-lg font-normal text-[#1B261E] truncate">
                    {zoomItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setZoomItem(null)}
                  aria-label="Close fullscreen preview"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-[3px] text-[#4E5D52] hover:text-[#1B261E] hover:bg-[#EEF1E8] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-4 sm:p-6 overflow-y-auto bg-[#EEF1E8]/60 flex justify-center">
                <img
                  src={zoomItem.src}
                  alt={zoomItem.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] w-auto max-w-full rounded-[3px] border border-[#DCE2D4] bg-[#FFFFFF]"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
