import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, ChevronUp, Download, Expand, X } from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCES,
  LANGUAGES,
  Language,
  RESUME_PDF_PATH,
  SKILL_GROUPS,
  TOOLS_LIST,
  WORK_EVIDENCE_GALLERY,
  WorkEvidenceItem,
} from '../data/portfolioData';

interface ExperienceAndSkillsProps {
  lang: Language;
}

type SkillViewTab = 'expertise' | 'platforms' | 'background';

export function ExperienceAndSkills({ lang }: ExperienceAndSkillsProps) {
  const [expandedIds, setExpandedIds] = useState<string[]>([]);
  const [skillTab, setSkillTab] = useState<SkillViewTab>('expertise');
  const [previewEvidence, setPreviewEvidence] = useState<WorkEvidenceItem | null>(null);

  useEffect(() => {
    if (!previewEvidence) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewEvidence(null);
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [previewEvidence]);

  const getExperienceCaptures = (company: string): WorkEvidenceItem[] => {
    const normalized = company.toLowerCase();
    return WORK_EVIDENCE_GALLERY.filter((item) =>
      item.company.toLowerCase().includes(normalized)
    );
  };

  const allExpanded = expandedIds.length === EXPERIENCES.length;

  const toggleItem = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIds([]);
    } else {
      setExpandedIds(EXPERIENCES.map((e) => e.id));
    }
  };

  const skillTabs: { id: SkillViewTab; label: string }[] = [
    { id: 'expertise', label: 'Core Expertise' },
    { id: 'platforms', label: 'Platforms & Tools' },
    { id: 'background', label: 'Education & Languages' },
  ];

  return (
    <>
      {/* Career Timeline — Clean, Collapsed-by-Default Scannable Accordion */}
      <section id="experience" className="py-24 md:py-32 border-t border-[#DCE2D4]/80">
        <div className="max-w-[1120px] mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs tracking-[0.06em] font-medium text-[#2E5A44]">Career Timeline</p>
              <h2 className="mt-2.5 font-serif text-3xl md:text-4xl font-normal tracking-tight text-[#1B261E]">
                3 years across 7 remote AI data roles
              </h2>
              <p className="mt-2.5 text-sm sm:text-[15px] text-[#4E5D52]">
                Select any role below to expand deliverables, metrics, and tools.
              </p>
            </div>

            <div className="flex items-center gap-4 self-start sm:self-auto">
              <button
                type="button"
                onClick={toggleAll}
                className="px-4 py-2 text-xs font-medium tracking-[0.03em] text-[#1B261E] bg-[#EEF1E8] hover:bg-[#E3E8DB] border border-[#DCE2D4] rounded-[3px] transition-colors cursor-pointer whitespace-nowrap"
              >
                {allExpanded ? 'Collapse All' : 'Expand All'}
              </button>

              <a
                href={RESUME_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#2E5A44] hover:text-[#1B261E] transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>

          <div className="mt-10 divide-y divide-[#DCE2D4] border-t border-b border-[#DCE2D4]">
            {EXPERIENCES.map((exp) => {
              const isOpen = expandedIds.includes(exp.id);
              return (
                <div key={exp.id} className="py-5 md:py-6">
                  <button
                    type="button"
                    onClick={() => toggleItem(exp.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-center group cursor-pointer"
                  >
                    {/* Date */}
                    <div className="md:col-span-3">
                      <p className="font-mono text-xs font-medium text-[#2E5A44] tabular-nums">
                        {exp.period}
                      </p>
                    </div>

                    {/* Role, Company & One-Line Outcome */}
                    <div className="md:col-span-8">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <h3 className="text-base sm:text-lg font-semibold text-[#1B261E] group-hover:text-[#2E5A44] transition-colors">
                          {exp.role[lang]}
                        </h3>
                        <span aria-hidden="true" className="text-[#B6C2AB]">·</span>
                        <span className="font-serif text-base text-[#4E5D52]">{exp.company}</span>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm text-[#68776B]">
                        {exp.keyResult[lang]}
                      </p>
                    </div>

                    {/* Expand / Collapse Icon */}
                    <div className="md:col-span-1 flex md:justify-end items-center text-[#68776B] group-hover:text-[#2E5A44] transition-colors">
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-5 md:grid md:grid-cols-12 md:gap-6">
                          <div className="md:col-start-4 md:col-span-8">
                            <ul className="space-y-2 text-sm leading-relaxed text-[#37443B]">
                              {exp.bullets.map((bullet, idx) => (
                                <li key={idx} className="flex items-start gap-2.5">
                                  <span className="text-[#2E5A44] mt-1">•</span>
                                  <span>{bullet[lang]}</span>
                                </li>
                              ))}
                            </ul>
                            <p className="mt-4 text-xs text-[#68776B]">
                              <span className="font-medium text-[#1B261E]">Tools: </span>
                              {exp.tools.join(' · ')}
                            </p>

                            {(() => {
                              const captures = getExperienceCaptures(exp.company);
                              if (captures.length === 0) return null;
                              return (
                                <div className="mt-5 pt-4 border-t border-[#E7ECE0]">
                                  <p className="text-xs font-medium text-[#2E5A44]">
                                    Workspace Captures ({captures.length})
                                  </p>
                                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                                    {captures.map((capture) => (
                                      <button
                                        key={capture.id}
                                        type="button"
                                        onClick={() => setPreviewEvidence(capture)}
                                        className="group text-left bg-[#FFFFFF] border border-[#DCE2D4] hover:border-[#2E5A44] rounded-[4px] overflow-hidden transition-colors cursor-pointer"
                                      >
                                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EEF1E8]">
                                          <img
                                            src={capture.src}
                                            alt={capture.alt[lang]}
                                            loading="lazy"
                                            referrerPolicy="no-referrer"
                                            className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                                          />
                                          <span className="absolute bottom-2 right-2 inline-flex items-center justify-center w-6 h-6 rounded-[3px] bg-[#1B261E]/80 text-[#F7F8F4] group-hover:bg-[#2E5A44] transition-colors">
                                            <Expand className="w-3 h-3" />
                                          </span>
                                        </div>
                                        <p className="px-2.5 py-2 text-[11px] font-medium text-[#1B261E] truncate">
                                          {capture.platform}
                                        </p>
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              );
                            })()}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Tabbed Toolkit & Background */}
      <section id="skills" className="py-24 md:py-32 bg-[#EEF1E8]/55 border-t border-[#DCE2D4]/80">
        <div className="max-w-[1120px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-xl">
              <p className="text-xs tracking-[0.06em] font-medium text-[#2E5A44]">Toolkit &amp; Background</p>
              <h2 className="mt-2.5 font-serif text-3xl md:text-4xl font-normal tracking-tight text-[#1B261E]">
                Linguistic judgment meets technical clarity
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Browse capabilities and background"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#DCE2D4] pb-2 self-start lg:self-auto"
            >
              {skillTabs.map((tab) => {
                const isSelected = skillTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSkillTab(tab.id)}
                    className={`pb-1.5 -mb-[9px] text-xs font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'border-[#2E5A44] text-[#1B261E]'
                        : 'border-transparent text-[#68776B] hover:text-[#1B261E]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 bg-[#FFFFFF] border border-[#DCE2D4]/90 rounded-[4px] p-6 sm:p-9">
            <AnimatePresence mode="wait">
              {skillTab === 'expertise' && (
                <motion.div
                  key="expertise"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                  {SKILL_GROUPS.map((group, idx) => (
                    <div key={idx}>
                      <h3 className="text-sm font-semibold text-[#2E5A44]">
                        {group.title[lang]}
                      </h3>
                      <ul className="mt-3.5 space-y-2 text-sm text-[#4E5D52]">
                        {group.items.map((item, i) => (
                          <li key={i} className="leading-relaxed">
                            {item[lang]}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              )}

              {skillTab === 'platforms' && (
                <motion.div
                  key="platforms"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 divide-y sm:divide-y-0 sm:gap-y-4"
                >
                  {TOOLS_LIST.map((tool) => (
                    <div
                      key={tool.name}
                      className="py-3.5 sm:p-4 sm:rounded-xl sm:bg-[#F7F8F4] sm:border sm:border-[#E7ECE0] flex items-baseline justify-between gap-4"
                    >
                      <span className="text-sm font-semibold text-[#1B261E]">{tool.name}</span>
                      <span className="text-xs text-[#4E5D52] text-right">{tool.note[lang]}</span>
                    </div>
                  ))}
                </motion.div>
              )}

              {skillTab === 'background' && (
                <motion.div
                  key="background"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10"
                >
                  <div className="lg:col-span-6">
                    <h3 className="text-sm font-semibold text-[#2E5A44]">Education</h3>
                    <div className="mt-4 space-y-5">
                      {EDUCATION.map((edu, idx) => (
                        <div
                          key={idx}
                          className="pb-4 border-b border-[#E7ECE0] last:border-b-0 last:pb-0"
                        >
                          <p className="font-mono text-xs text-[#2E5A44] tabular-nums">
                            {edu.period}
                          </p>
                          <p className="mt-1 text-sm font-semibold text-[#1B261E] leading-snug">
                            {edu.degree[lang]}
                          </p>
                          <p className="mt-1 text-xs text-[#4E5D52]">
                            {edu.institution} · {edu.location[lang]}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <h3 className="text-sm font-semibold text-[#2E5A44]">Languages</h3>
                    <div className="mt-4 space-y-4">
                      {LANGUAGES.map((item, idx) => (
                        <div key={idx}>
                          <div className="flex items-baseline justify-between text-sm">
                            <span className="font-medium text-[#1B261E]">{item.name[lang]}</span>
                            <span className="text-xs text-[#4E5D52]">{item.level[lang]}</span>
                          </div>
                          <div className="mt-2 h-1.5 w-full bg-[#EEF1E8] rounded-full overflow-hidden">
                            <div
                              style={{ width: `${item.percent}%` }}
                              className="h-full bg-[#2E5A44] rounded-full"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Full-Resolution Capture Lightbox from Experience Timeline */}
      <AnimatePresence>
        {previewEvidence && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label={previewEvidence.title[lang]}
            onClick={() => setPreviewEvidence(null)}
            className="fixed inset-0 z-50 bg-[#1B261E]/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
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
                  <p className="text-xs font-medium text-[#2E5A44]">
                    {previewEvidence.company} · {previewEvidence.platform}
                  </p>
                  <h3 className="mt-0.5 font-serif text-base sm:text-lg font-normal text-[#1B261E] truncate">
                    {previewEvidence.title[lang]}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewEvidence(null)}
                  aria-label="Close capture preview"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-[3px] text-[#4E5D52] hover:text-[#1B261E] hover:bg-[#EEF1E8] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 sm:p-6 overflow-y-auto bg-[#EEF1E8]/60 flex flex-col items-center">
                <img
                  src={previewEvidence.src}
                  alt={previewEvidence.alt[lang]}
                  referrerPolicy="no-referrer"
                  className="max-h-[65vh] w-auto max-w-full rounded-[3px] border border-[#DCE2D4] bg-[#FFFFFF]"
                />
                <p className="mt-4 text-sm text-[#4E5D52] leading-relaxed max-w-3xl text-center">
                  {previewEvidence.caption[lang]}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
