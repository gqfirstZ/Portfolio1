import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Play,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  CASE_STUDIES,
  CaseCategory,
  CaseStudy,
  Language,
  UPWORK_PROFILE,
  WORK_EVIDENCE_GALLERY,
  WorkEvidenceItem,
} from '../data/portfolioData';

interface InteractiveWorksProps {
  lang: Language;
  onJumpToSandbox: (tabId: 'llm' | 'image' | 'localization' | 'asr') => void;
}

export function InteractiveWorks({ lang, onJumpToSandbox }: InteractiveWorksProps) {
  const [selectedCategory, setSelectedCategory] = useState<CaseCategory>('all');
  const [showAllCases, setShowAllCases] = useState(false);
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);
  const [activeEvidenceIndex, setActiveEvidenceIndex] = useState<number | null>(null);

  const filterOptions: { id: CaseCategory; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'upwork', label: 'Upwork' },
    { id: 'llm', label: 'LLM & Safety' },
    { id: 'multimodal', label: 'Multimodal' },
    { id: 'localization', label: 'Localization' },
    { id: 'asr-qa', label: 'ASR & QA' },
  ];

  const filteredCases =
    selectedCategory === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === selectedCategory);

  const visibleCases =
    selectedCategory === 'all' && !showAllCases
      ? filteredCases.slice(0, 4)
      : filteredCases;

  const activeEvidence: WorkEvidenceItem | null =
    activeEvidenceIndex !== null ? WORK_EVIDENCE_GALLERY[activeEvidenceIndex] : null;

  const openLightboxById = (evidenceId: string) => {
    const idx = WORK_EVIDENCE_GALLERY.findIndex((item) => item.id === evidenceId);
    if (idx !== -1) {
      setActiveEvidenceIndex(idx);
    }
  };

  const openCaseById = (caseStudyId: string) => {
    const found = CASE_STUDIES.find((c) => c.id === caseStudyId);
    if (found) {
      setActiveEvidenceIndex(null);
      setActiveCase(found);
    }
  };

  useEffect(() => {
    if (!activeCase && activeEvidenceIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeEvidenceIndex !== null) {
          setActiveEvidenceIndex(null);
        } else {
          setActiveCase(null);
        }
        return;
      }

      if (activeEvidenceIndex !== null) {
        if (e.key === 'ArrowRight') {
          setActiveEvidenceIndex((prev) =>
            prev === null ? null : (prev + 1) % WORK_EVIDENCE_GALLERY.length
          );
        } else if (e.key === 'ArrowLeft') {
          setActiveEvidenceIndex((prev) =>
            prev === null
              ? null
              : (prev - 1 + WORK_EVIDENCE_GALLERY.length) % WORK_EVIDENCE_GALLERY.length
          );
        }
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeCase, activeEvidenceIndex]);

  const handleOpenSandboxFromModal = (tabId: 'llm' | 'image' | 'localization' | 'asr') => {
    setActiveCase(null);
    window.setTimeout(() => {
      onJumpToSandbox(tabId);
    }, 80);
  };

  return (
    <section id="works" className="py-24 md:py-32 border-t border-[#DCE2D4]/80">
      <div className="max-w-[1120px] mx-auto px-6">
        {/* Section Header + Quiet Editorial Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-xs tracking-[0.06em] font-medium text-[#2E5A44]">Selected Work</p>
            <h2 className="mt-2.5 font-serif text-3xl md:text-4xl font-normal tracking-tight text-[#1B261E]">
              Case studies &amp; workspace proof
            </h2>
            <p className="mt-3 text-[15px] text-[#4E5D52] leading-relaxed">
              Open any project to explore rubrics, edge cases, and outcomes—or inspect real production captures below.
            </p>
          </div>

          {/* Minimal Editorial Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter case studies"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#DCE2D4]/80 pb-2 self-start lg:self-auto"
          >
            {filterOptions.map((option) => {
              const isSelected = selectedCategory === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(option.id)}
                  className={`pb-1.5 -mb-[9px] text-xs font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'border-[#2E5A44] text-[#1B261E]'
                      : 'border-transparent text-[#68776B] hover:text-[#1B261E]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Quiet Verified Upwork & Clients Line */}
        <div className="mt-8 pb-5 border-b border-[#DCE2D4]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm text-[#4E5D52]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-medium text-[#2E5A44]">Upwork · 5.0 / 5.0</span>
            <span aria-hidden="true" className="text-[#B6C2AB]">·</span>
            <span>Trusted across Human Signal, Rekan Remote, LILT, RWS &amp; SIGMA AI</span>
          </div>

          <a
            href={UPWORK_PROFILE.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#2E5A44] hover:text-[#1B261E] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View Upwork Profile</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Airy Visual-First Case Studies Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {visibleCases.map((study) => {
              const cover = study.evidenceImages?.[0];
              const extraCount = (study.evidenceImages?.length ?? 0) - 1;
              return (
                <motion.article
                  key={study.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => setActiveCase(study)}
                  className="group bg-[#FFFFFF] border border-[#DCE2D4]/90 hover:border-[#2E5A44]/50 rounded-[4px] overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xs cursor-pointer"
                >
                  <div>
                    {/* Optional Visual Preview Header */}
                    {cover && (
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EEF1E8] border-b border-[#E7ECE0]">
                        <img
                          src={cover.src}
                          alt={cover.alt[lang]}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openLightboxById(cover.id);
                          }}
                          aria-label={`Zoom screenshot: ${cover.title[lang]}`}
                          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#1B261E]/85 hover:bg-[#2E5A44] text-[#F7F8F4] text-[11px] font-medium backdrop-blur-xs transition-colors cursor-pointer"
                        >
                          <Expand className="w-3 h-3" />
                          <span>
                            {extraCount > 0 ? `Inspect (+${extraCount})` : 'Inspect'}
                          </span>
                        </button>
                      </div>
                    )}

                    <div className="p-6 sm:p-7">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#68776B]">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-[#2E5A44]">{study.client}</span>
                          <span aria-hidden="true">·</span>
                          <span>{study.categoryLabel[lang]}</span>
                        </div>
                        <span className="font-mono tabular-nums">{study.period}</span>
                      </div>

                      <h3 className="mt-3 font-serif text-xl sm:text-2xl font-medium leading-snug text-[#1B261E] group-hover:text-[#2E5A44] transition-colors">
                        {study.title[lang]}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#4E5D52] line-clamp-2">
                        {study.subtitle[lang]}
                      </p>
                    </div>
                  </div>

                  {/* Clean Card Footer */}
                  <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-[#E7ECE0] flex items-center justify-between gap-4">
                    <div className="flex items-baseline gap-2.5 min-w-0">
                      <span className="font-serif text-xl sm:text-2xl font-medium text-[#1B261E] tabular-nums whitespace-nowrap">
                        {study.headlineMetric}
                      </span>
                      <span className="text-xs text-[#68776B] truncate">
                        {study.headlineMetricLabel[lang]}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2E5A44] group-hover:translate-x-0.5 transition-transform whitespace-nowrap shrink-0">
                      <span>Details</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Progressive Disclosure Toggle when in "All" view */}
        {selectedCategory === 'all' && filteredCases.length > 4 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllCases((prev) => !prev)}
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-medium tracking-[0.04em] text-[#1B261E] bg-[#EEF1E8] hover:bg-[#E3E8DB] border border-[#DCE2D4] rounded-[3px] transition-colors cursor-pointer"
            >
              <span>
                {showAllCases
                  ? 'Show fewer case studies'
                  : `Show all ${filteredCases.length} case studies`}
              </span>
            </button>
          </div>
        )}

        {/* Compact Visual Proof Strip: All 5 Real Workspace Captures at a Glance */}
        <div id="work-evidence" className="mt-16 pt-14 border-t border-[#DCE2D4]/80">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.04em] text-[#2E5A44]">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Verified Production Captures ({WORK_EVIDENCE_GALLERY.length})</span>
              </div>
              <h3 className="mt-2 font-serif text-xl sm:text-2xl font-normal text-[#1B261E]">
                Real screens from active client platforms
              </h3>
            </div>
            <p className="text-xs text-[#68776B]">Click any capture for full-resolution view</p>
          </div>

          <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {WORK_EVIDENCE_GALLERY.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveEvidenceIndex(idx)}
                aria-label={`Inspect capture: ${item.title[lang]}`}
                className="group text-left bg-[#FFFFFF] border border-[#DCE2D4]/90 hover:border-[#2E5A44] rounded-[4px] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E5A44]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF1E8]">
                  <img
                    src={item.src}
                    alt={item.alt[lang]}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.05]"
                  />
                  <span className="absolute top-2 right-2 w-7 h-7 rounded-md bg-[#1B261E]/80 text-[#F7F8F4] inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="p-3 border-t border-[#E7ECE0]">
                  <p className="text-[11px] font-semibold text-[#2E5A44] truncate">
                    {item.company}
                  </p>
                  <p className="mt-0.5 text-xs text-[#1B261E] font-medium truncate">
                    {item.platform}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen Case Study Detail Modal (Deep Dive on Demand) */}
      {activeCase && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          className="fixed inset-0 z-50 bg-[#1B261E]/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setActiveCase(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#F7F8F4] border border-[#DCE2D4] rounded-2xl p-6 sm:p-8 md:p-10 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Modal Bar */}
            <div className="flex items-start justify-between gap-6 pb-6 border-b border-[#DCE2D4]">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#68776B]">
                  <span className="font-semibold text-[#2E5A44]">{activeCase.client}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeCase.role[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{activeCase.period}</span>
                </div>
                <h3
                  id="case-modal-title"
                  className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-[#1B261E] leading-snug"
                >
                  {activeCase.title[lang]}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveCase(null)}
                aria-label="Close dialog"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#EEF1E8] hover:bg-[#2E5A44] text-[#1B261E] hover:text-[#F7F8F4] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Verified Workspace Captures inside Case Modal */}
            {activeCase.evidenceImages && activeCase.evidenceImages.length > 0 && (
              <div className="mt-6 pb-6 border-b border-[#DCE2D4]">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h4 className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B261E]">
                    <ShieldCheck className="w-4 h-4 text-[#2E5A44]" />
                    <span>Verified Workspace Captures</span>
                  </h4>
                  <span className="text-xs text-[#68776B]">Click to inspect full-size</span>
                </div>

                <div
                  className={`grid gap-4 ${
                    activeCase.evidenceImages.length > 1
                      ? 'grid-cols-1 sm:grid-cols-2'
                      : 'grid-cols-1'
                  }`}
                >
                  {activeCase.evidenceImages.map((img) => (
                    <button
                      key={img.id}
                      type="button"
                      onClick={() => openLightboxById(img.id)}
                      className="group/modalimg block text-left rounded-xl overflow-hidden border border-[#DCE2D4] hover:border-[#2E5A44] bg-[#FFFFFF] transition-colors cursor-pointer"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#EEF1E8]">
                        <img
                          src={img.src}
                          alt={img.alt[lang]}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover/modalimg:scale-[1.02]"
                        />
                      </div>
                      <div className="p-3.5 border-t border-[#E7ECE0]">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-[#1B261E] truncate">
                            {img.title[lang]}
                          </span>
                          <Expand className="w-3.5 h-3.5 text-[#2E5A44] shrink-0" />
                        </div>
                        <p className="mt-1 text-xs text-[#68776B] line-clamp-2 leading-relaxed">
                          {img.caption[lang]}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Key Result & Overview */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
              <div className="sm:col-span-4 bg-[#EEF1E8] border border-[#DCE2D4] rounded-xl p-5">
                <p className="text-xs text-[#68776B]">Key Metric</p>
                <p className="mt-1 font-serif text-3xl font-medium text-[#1B261E] tabular-nums">
                  {activeCase.headlineMetric}
                </p>
                <p className="mt-1 text-xs text-[#4E5D52]">
                  {activeCase.headlineMetricLabel[lang]}
                </p>
                <div className="mt-4 pt-4 border-t border-[#DCE2D4] text-xs text-[#4E5D52]">
                  <span className="font-medium text-[#1B261E]">Tools &amp; Methods:</span>
                  <p className="mt-1 leading-relaxed">{activeCase.tools.join(' · ')}</p>
                </div>
              </div>

              <div className="sm:col-span-8">
                <h4 className="text-sm font-semibold text-[#1B261E]">Project Overview</h4>
                <p className="mt-2 text-sm leading-relaxed text-[#4E5D52]">
                  {activeCase.overview[lang]}
                </p>

                <h4 className="mt-6 text-sm font-semibold text-[#1B261E]">
                  Evaluation Rubric Dimensions
                </h4>
                <ul className="mt-2.5 space-y-2 text-sm text-[#37443B]">
                  {activeCase.rubricDimensions.map((dim, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-[#2E5A44] mt-0.5 tabular-nums">
                        0{idx + 1}
                      </span>
                      <span className="leading-relaxed">{dim[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Workflow Steps (Lives Cleanly Inside Modal Instead of Cluttering Cards) */}
            <div className="mt-7 pt-6 border-t border-[#DCE2D4] grid grid-cols-1 sm:grid-cols-3 gap-4">
              {activeCase.workflowSteps.map((wf) => (
                <div
                  key={wf.step}
                  className="p-4 rounded-xl bg-[#FFFFFF] border border-[#DCE2D4] text-xs"
                >
                  <span className="font-mono text-[#2E5A44] tabular-nums">{wf.step}</span>
                  <p className="mt-1.5 text-[#37443B] leading-relaxed">{wf.detail[lang]}</p>
                </div>
              ))}
            </div>

            {/* Edge Cases & Measurable Outcomes */}
            <div className="mt-7 pt-6 border-t border-[#DCE2D4] grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-semibold text-[#1B261E]">
                  Edge Cases &amp; Quality Catches
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm text-[#4E5D52]">
                  {activeCase.edgeCases.map((item, idx) => (
                    <li key={idx} className="leading-relaxed flex items-start gap-2">
                      <span className="text-[#2E5A44] mt-1">•</span>
                      <span>{item[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-[#1B261E]">Verified Outcomes</h4>
                <ul className="mt-3 space-y-2.5 text-sm text-[#4E5D52]">
                  {activeCase.outcomes.map((item, idx) => (
                    <li key={idx} className="leading-relaxed flex items-start gap-2">
                      <span className="text-[#265C3E] mt-1">•</span>
                      <span>{item[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Modal Action */}
            <div className="mt-8 pt-6 border-t border-[#DCE2D4] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleOpenSandboxFromModal(activeCase.sandboxTabId)}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#F7F8F4] bg-[#2E5A44] hover:bg-[#234735] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-4 h-4" />
                  <span>Try This Workflow in Sandbox</span>
                </button>

                {activeCase.externalUrl && (
                  <a
                    href={activeCase.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-[#1B261E] bg-[#EEF1E8] hover:bg-[#E3E8DB] border border-[#DCE2D4] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>{activeCase.externalLabel?.[lang] ?? 'Open on Upwork'}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#2E5A44]" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => setActiveCase(null)}
                className="px-4 py-2.5 text-sm font-medium text-[#4E5D52] hover:text-[#1B261E] transition-colors cursor-pointer"
              >
                Close (ESC)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen High-Resolution Work Screenshot Lightbox */}
      {activeEvidence && activeEvidenceIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="evidence-lightbox-title"
          className="fixed inset-0 z-[60] bg-[#141D17]/92 backdrop-blur-xs flex flex-col justify-between p-4 sm:p-6"
          onClick={() => setActiveEvidenceIndex(null)}
        >
          {/* Lightbox Header Bar */}
          <div
            className="max-w-[1280px] w-full mx-auto flex items-center justify-between gap-4 text-[#F7F8F4]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#D6DFD1]">
              <span className="font-semibold text-[#F7F8F4]">{activeEvidence.company}</span>
              <span aria-hidden="true">·</span>
              <span>{activeEvidence.platform}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {activeEvidenceIndex + 1} / {WORK_EVIDENCE_GALLERY.length}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setActiveEvidenceIndex(null)}
              aria-label="Close fullscreen preview"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#233229] hover:bg-[#2E5A44] text-[#F7F8F4] border border-[#3B4E42] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Unobstructed High-Resolution Image Stage */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 max-w-[1280px] w-full mx-auto min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setActiveEvidenceIndex(
                  (activeEvidenceIndex - 1 + WORK_EVIDENCE_GALLERY.length) %
                    WORK_EVIDENCE_GALLERY.length
                )
              }
              aria-label="Previous capture"
              className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#233229]/90 hover:bg-[#2E5A44] text-[#F7F8F4] border border-[#3B4E42] transition-colors cursor-pointer mr-4 shrink-0"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex-1 flex items-center justify-center h-full max-h-[68vh] overflow-hidden rounded-xl border border-[#34463B] bg-[#0F1612]">
              <img
                src={activeEvidence.src}
                alt={activeEvidence.alt[lang]}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] max-w-full w-auto h-auto object-contain"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                setActiveEvidenceIndex((activeEvidenceIndex + 1) % WORK_EVIDENCE_GALLERY.length)
              }
              aria-label="Next capture"
              className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#233229]/90 hover:bg-[#2E5A44] text-[#F7F8F4] border border-[#3B4E42] transition-colors cursor-pointer ml-4 shrink-0"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Caption & Navigation Footer */}
          <div
            className="max-w-[1040px] w-full mx-auto bg-[#F7F8F4] border border-[#DCE2D4] rounded-xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <h3
                id="evidence-lightbox-title"
                className="font-serif text-base sm:text-lg font-medium text-[#1B261E] leading-snug"
              >
                {activeEvidence.title[lang]}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#4E5D52] leading-relaxed">
                {activeEvidence.caption[lang]}
              </p>
              {activeEvidence.isSensitiveSafetySample && (
                <p className="mt-1 text-[11px] text-[#68776B]">
                  Note: Standard AI Safety test prompt used to verify safe refusal compliance.
                </p>
              )}
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
              <div className="flex sm:hidden items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setActiveEvidenceIndex(
                      (activeEvidenceIndex - 1 + WORK_EVIDENCE_GALLERY.length) %
                        WORK_EVIDENCE_GALLERY.length
                    )
                  }
                  aria-label="Previous capture"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#EEF1E8] text-[#1B261E] border border-[#DCE2D4] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveEvidenceIndex((activeEvidenceIndex + 1) % WORK_EVIDENCE_GALLERY.length)
                  }
                  aria-label="Next capture"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#EEF1E8] text-[#1B261E] border border-[#DCE2D4] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => openCaseById(activeEvidence.caseStudyId)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#F7F8F4] bg-[#2E5A44] hover:bg-[#234735] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Open Case Study</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
