import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Check, Copy, Download, Linkedin, Mail } from 'lucide-react';
import {
  HERO_COPY,
  Language,
  MODALITIES,
  PROFILE,
  PROOF_METRICS,
  RESUME_PDF_PATH,
} from '../data/portfolioData';

interface HeroSectionProps {
  lang: Language;
  onJumpToSandbox: (tabId: 'llm' | 'image' | 'localization' | 'asr') => void;
}

export function HeroSection({ lang, onJumpToSandbox }: HeroSectionProps) {
  const [activeModalityId, setActiveModalityId] = useState<'text' | 'image' | 'video' | 'audio'>('text');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeModality =
    MODALITIES.find((item) => item.id === activeModalityId) ?? MODALITIES[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const modalityToSandboxTab: Record<'text' | 'image' | 'video' | 'audio', 'llm' | 'image' | 'localization' | 'asr'> = {
    text: 'llm',
    image: 'image',
    video: 'localization',
    audio: 'asr',
  };

  return (
    <section id="top" className="pt-10 pb-16 md:pt-14 md:pb-24">
      <div className="max-w-[1160px] mx-auto px-6">
        {/* Top Kicker */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#DCE2D4]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#4E5D52]">
            <span className="font-medium text-[#1B261E]">{PROFILE.fullName}</span>
            <span aria-hidden="true" className="text-[#B6C2AB]">·</span>
            <span>{HERO_COPY.kicker[lang]}</span>
            <span aria-hidden="true" className="hidden sm:inline text-[#B6C2AB]">·</span>
            <span className="hidden sm:inline text-[#2E5A44] font-medium">{PROFILE.availability[lang]}</span>
          </div>
        </div>

        {/* Split-Screen Hero */}
        <div className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Typography & Direct Actions */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <h1 className="font-serif text-[clamp(2.15rem,4vw,3.45rem)] leading-[1.15] tracking-tight text-[#1B261E] font-medium">
                {HERO_COPY.headline[lang]}
              </h1>

              <p className="mt-6 text-base md:text-[17px] leading-[1.75] text-[#4E5D52] max-w-[62ch]">
                {HERO_COPY.lead[lang]}
              </p>

              {/* Primary + Secondary CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#works"
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-[#F7F8F4] bg-[#2E5A44] hover:bg-[#234735] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E5A44]"
                >
                  <span>{HERO_COPY.primaryCta[lang]}</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>

                <a
                  href={RESUME_PDF_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-[#1B261E] bg-[#EEF1E8] hover:bg-[#E3E8DB] border border-[#DCE2D4] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2E5A44]"
                >
                  <Download className="w-4 h-4 text-[#2E5A44]" />
                  <span>{HERO_COPY.secondaryCta[lang]}</span>
                </a>
              </div>
            </div>

            {/* Quick Accessible Social & Direct Contact Strip */}
            <div className="mt-10 pt-6 border-t border-[#DCE2D4] flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#4E5D52]">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#1B261E] hover:text-[#2E5A44] transition-colors whitespace-nowrap"
              >
                <Linkedin className="w-4 h-4 text-[#2E5A44]" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
              </a>

              <a
                href={PROFILE.upworkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#1B261E] hover:text-[#2E5A44] transition-colors whitespace-nowrap"
              >
                <span className="font-serif font-semibold text-[#2E5A44] text-sm leading-none">
                  Up
                </span>
                <span>Upwork (5.0)</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
              </a>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 text-[#1B261E] hover:text-[#2E5A44] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#2E5A44]" />
                <span className="truncate max-w-[240px] sm:max-w-none">{PROFILE.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4E5D52] hover:text-[#1B261E] transition-colors cursor-pointer whitespace-nowrap"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#265C3E]" />
                    <span className="text-[#265C3E]">
                      {lang === 'th' ? 'คัดลอกอีเมลแล้ว' : 'Email copied'}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>{lang === 'th' ? 'คัดลอกอีเมล' : 'Copy email'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Matching-Height Interactive Modality Overview Card */}
          <div className="lg:col-span-5 flex">
            <div className="w-full h-full bg-[#EEF1E8] border border-[#DCE2D4] rounded-2xl p-6 md:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#DCE2D4]">
                  <div>
                    <p className="text-xs font-medium text-[#68776B]">
                      {lang === 'th' ? 'ความเชี่ยวชาญ 4 รูปแบบข้อมูล' : '4-Modality Practice Overview'}
                    </p>
                    <p className="mt-1 text-base font-semibold text-[#1B261E]">
                      {lang === 'th' ? 'เลือกดูตัวอย่างมาตรฐานงานแต่ละสาย' : 'Inspect benchmark & rubric focus'}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#2E5A44] tabular-nums shrink-0">
                    TH / EN
                  </span>
                </div>

                {/* Interactive Modality Selector Tabs */}
                <div
                  role="tablist"
                  aria-label={lang === 'th' ? 'ประเภทข้อมูล AI' : 'AI Data Modalities'}
                  className="mt-5 grid grid-cols-2 gap-2"
                >
                  {MODALITIES.map((item) => {
                    const isActive = item.id === activeModality.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveModalityId(item.id)}
                        className={`px-3.5 py-2.5 text-left text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap truncate ${
                          isActive
                            ? 'bg-[#FFFFFF] text-[#1B261E] border-[#C6D0BC]'
                            : 'bg-transparent text-[#4E5D52] border-transparent hover:bg-[#E3E8DB] hover:text-[#1B261E]'
                        }`}
                      >
                        {item.label[lang]}
                      </button>
                    );
                  })}
                </div>

                {/* Selected Modality Details */}
                <div className="mt-6 pt-5 border-t border-[#DCE2D4]">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-serif text-3xl font-medium text-[#1B261E] tabular-nums">
                      {activeModality.metric}
                    </span>
                    <span className="text-xs text-[#68776B] text-right truncate">
                      {activeModality.tools}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-medium text-[#2E5A44]">
                    {activeModality.metricLabel[lang]}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4E5D52]">
                    {activeModality.summary[lang]}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-xs text-[#1B261E]">
                    {activeModality.rubricSample.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="font-mono text-[#2E5A44] tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="leading-relaxed text-[#37443B]">{point[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#DCE2D4] flex items-center justify-between gap-4">
                <span className="text-xs text-[#4E5D52]">
                  {lang === 'th' ? 'อยากเห็นขั้นตอนการให้คะแนนจริง?' : 'Want to test this workflow?'}
                </span>
                <button
                  type="button"
                  onClick={() => onJumpToSandbox(modalityToSandboxTab[activeModality.id])}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#2E5A44] hover:text-[#1B261E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>{HERO_COPY.trySandbox[lang]}</span>
                  <ArrowDownRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Strip Below Hero Split */}
        <div className="mt-14 pt-8 border-t border-[#DCE2D4] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROOF_METRICS.map((metric, idx) => (
            <div key={idx} className="flex flex-col">
              <span className="font-serif text-3xl md:text-[34px] font-medium text-[#1B261E] tracking-tight tabular-nums">
                {metric.value}
              </span>
              <span className="mt-1.5 text-sm font-semibold text-[#1B261E]">
                {metric.label[lang]}
              </span>
              <span className="mt-1 text-xs leading-relaxed text-[#4E5D52]">
                {metric.context[lang]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
