import { useEffect, useState } from 'react';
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
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);
  const [activeEvidenceIndex, setActiveEvidenceIndex] = useState<number | null>(null);
  const [activeUpworkServiceId, setActiveUpworkServiceId] = useState<string>(
    UPWORK_PROFILE.services[0].id
  );

  const filterOptions: { id: CaseCategory; label: { th: string; en: string } }[] = [
    { id: 'all', label: { th: 'ทั้งหมด', en: 'All Works' } },
    { id: 'upwork', label: { th: 'Upwork', en: 'Upwork' } },
    { id: 'llm', label: { th: 'LLM & Safety', en: 'LLM & Safety' } },
    { id: 'multimodal', label: { th: 'Multimodal & Image', en: 'Multimodal & Image' } },
    { id: 'localization', label: { th: 'Video & Localization', en: 'Video & Localization' } },
    { id: 'asr-qa', label: { th: 'Game QA & ASR', en: 'Game QA & ASR' } },
  ];

  const activeUpworkService =
    UPWORK_PROFILE.services.find((s) => s.id === activeUpworkServiceId) ??
    UPWORK_PROFILE.services[0];

  const filteredCases =
    selectedCategory === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === selectedCategory);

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
    <section id="works" className="py-20 md:py-28 border-t border-[#DCE2D4]">
      <div className="max-w-[1160px] mx-auto px-6">
        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2E5A44]">
              {lang === 'th' ? '01. กรณีศึกษาจากงานจริง' : '01. Selected Case Studies'}
            </p>
            <h2 className="mt-2 font-serif text-3xl md:text-4xl font-medium tracking-tight text-[#1B261E]">
              {lang === 'th'
                ? 'ผลงานด้านการประเมินข้อมูล AI และคุณภาพภาษา'
                : 'Real-world AI evaluation & linguistic QA outcomes'}
            </h2>
            <p className="mt-3 text-base text-[#4E5D52] leading-relaxed">
              {lang === 'th'
                ? 'คลิกที่แต่ละโปรเจกต์เพื่อเปิดดูเกณฑ์การให้คะแนน (Rubric) ภาพหน้างานจริง ตัวอย่าง Edge Cases ที่ค้นพบ และผลลัพธ์จริงที่วัดผลได้'
                : 'Select any project to inspect its scoring rubric, verified workspace captures, edge cases surfaced, and measurable delivery outcomes.'}
            </p>
          </div>

          {/* Interactive Filter Bar */}
          <div
            role="tablist"
            aria-label={lang === 'th' ? 'กรองประเภทผลงาน' : 'Filter case studies'}
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#EEF1E8] border border-[#DCE2D4] rounded-xl self-start lg:self-auto"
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
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#FFFFFF] text-[#1B261E] shadow-xs'
                      : 'text-[#4E5D52] hover:text-[#1B261E]'
                  }`}
                >
                  {option.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Upwork Verified Freelance Portfolio Spotlight */}
        <div className="mt-10 bg-[#EEF1E8] border border-[#DCE2D4] rounded-2xl p-6 md:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#4E5D52]">
                <span className="font-semibold text-[#2E5A44]">Upwork Portfolio</span>
                <span aria-hidden="true">·</span>
                <span>{UPWORK_PROFILE.statusLabel[lang]}</span>
              </div>

              <h3 className="mt-2.5 font-serif text-2xl font-medium text-[#1B261E] leading-snug">
                {UPWORK_PROFILE.headline}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#4E5D52]">
                {UPWORK_PROFILE.summary[lang]}
              </p>

              <div className="mt-5 pt-5 border-t border-[#DCE2D4] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-serif text-2xl font-medium text-[#1B261E] tabular-nums">
                    {UPWORK_PROFILE.rating}
                  </span>
                  <p className="text-xs text-[#68776B] mt-0.5">
                    {UPWORK_PROFILE.ratingLabel[lang]}
                  </p>
                </div>

                <a
                  href={UPWORK_PROFILE.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#F7F8F4] bg-[#2E5A44] hover:bg-[#234735] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>
                    {lang === 'th' ? 'ดูโปรไฟล์และรีวิวบน Upwork' : 'View Profile on Upwork'}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                role="tablist"
                aria-label={lang === 'th' ? 'ขอบเขตงานบน Upwork' : 'Upwork service categories'}
                className="flex flex-wrap gap-1.5"
              >
                {UPWORK_PROFILE.services.map((service) => {
                  const isActive = service.id === activeUpworkService.id;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveUpworkServiceId(service.id)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        isActive
                          ? 'bg-[#FFFFFF] text-[#1B261E] border-[#C6D0BC]'
                          : 'bg-transparent text-[#4E5D52] border-transparent hover:bg-[#E3E8DB] hover:text-[#1B261E]'
                      }`}
                    >
                      {service.title[lang]}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 bg-[#FFFFFF] border border-[#DCE2D4] rounded-xl p-5 md:p-6">
                <h4 className="text-base font-semibold text-[#1B261E]">
                  {activeUpworkService.title[lang]}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#4E5D52]">
                  {activeUpworkService.description[lang]}
                </p>
                <div className="mt-4 pt-4 border-t border-[#E7ECE0] flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="text-[#68776B]">
                    {activeUpworkService.deliverables[lang]}
                  </span>
                  <a
                    href={UPWORK_PROFILE.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#2E5A44] hover:text-[#1B261E] transition-colors whitespace-nowrap"
                  >
                    <span>{lang === 'th' ? 'เช็กประวัติงานบน Upwork' : 'Inspect on Upwork'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Editorial Bento Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-6">
          {filteredCases.map((study, index) => {
            const isWide = selectedCategory === 'all' && index < 2;
            const hasEvidence = Boolean(study.evidenceImages && study.evidenceImages.length > 0);
            return (
              <article
                key={study.id}
                className={`${
                  isWide ? 'md:col-span-6' : 'md:col-span-6 lg:col-span-6'
                } group bg-[#FFFFFF] border border-[#DCE2D4] hover:border-[#B6C2AB] rounded-2xl p-7 flex flex-col justify-between transition-colors`}
              >
                <div>
                  {/* Quiet Unboxed Metadata Line (Zero Pill Clutter) */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#68776B]">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-semibold text-[#1B261E]">{study.client}</span>
                      <span aria-hidden="true">·</span>
                      <span>{study.categoryLabel[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{study.period}</span>
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="mt-4 font-serif text-xl md:text-2xl font-medium leading-snug text-[#1B261E] group-hover:text-[#2E5A44] transition-colors">
                    {study.title[lang]}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#4E5D52]">
                    {study.subtitle[lang]}
                  </p>

                  {/* Real Workspace Screenshot Preview inside Card */}
                  {hasEvidence && study.evidenceImages && (
                    <div className="mt-5">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#68776B] mb-2">
                        <span className="inline-flex items-center gap-1.5 font-medium text-[#2E5A44]">
                          <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                          <span>
                            {lang === 'th'
                              ? `ภาพหน้างานจริง (${study.evidenceImages.length} ตัวอย่าง)`
                              : `Verified workspace (${study.evidenceImages.length} ${
                                  study.evidenceImages.length > 1 ? 'captures' : 'capture'
                                })`}
                          </span>
                        </span>
                        <span>{lang === 'th' ? 'คลิกเพื่อขยาย' : 'Click to enlarge'}</span>
                      </div>

                      <div
                        className={`grid gap-2.5 ${
                          study.evidenceImages.length > 1 ? 'grid-cols-2' : 'grid-cols-1'
                        }`}
                      >
                        {study.evidenceImages.map((img) => (
                          <button
                            key={img.id}
                            type="button"
                            onClick={() => openLightboxById(img.id)}
                            aria-label={`${lang === 'th' ? 'ขยายภาพ' : 'Zoom image'}: ${img.title[lang]}`}
                            className="group/thumb relative block w-full overflow-hidden rounded-xl border border-[#DCE2D4] hover:border-[#2E5A44] bg-[#EEF1E8] text-left cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E5A44]"
                          >
                            <div
                              className={`${
                                study.evidenceImages && study.evidenceImages.length > 1
                                  ? 'aspect-[16/10]'
                                  : 'aspect-[16/9]'
                              } w-full overflow-hidden bg-[#EEF1E8]`}
                            >
                              <img
                                src={img.src}
                                alt={img.alt[lang]}
                                loading="lazy"
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover/thumb:scale-[1.03]"
                              />
                            </div>
                            <div className="px-3 py-2 bg-[#F7F8F4] border-t border-[#E7ECE0] flex items-center justify-between gap-2">
                              <span className="text-[11px] font-medium text-[#37443B] truncate">
                                {img.platform}
                              </span>
                              <Expand className="w-3 h-3 text-[#2E5A44] shrink-0" />
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Workflow Mini Preview Strip */}
                  <div className="mt-6 pt-5 border-t border-[#E7ECE0] grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {study.workflowSteps.map((wf) => (
                      <div key={wf.step} className="text-xs">
                        <span className="font-mono text-[#2E5A44] tabular-nums">{wf.step}</span>
                        <p className="mt-1 text-[#4E5D52] leading-relaxed">{wf.detail[lang]}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer: Metric + Interactive Open Detail Trigger */}
                <div className="mt-7 pt-5 border-t border-[#DCE2D4] flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <div className="font-serif text-2xl font-medium text-[#1B261E] tabular-nums">
                      {study.headlineMetric}
                    </div>
                    <div className="text-xs text-[#68776B] mt-0.5">
                      {study.headlineMetricLabel[lang]}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveCase(study)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#1B261E] bg-[#EEF1E8] hover:bg-[#2E5A44] hover:text-[#F7F8F4] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E5A44]"
                  >
                    <span>{lang === 'th' ? 'ดูรายละเอียดเชิงลึก' : 'Inspect Case Study'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dedicated Verified Work Screenshots Proof Gallery */}
        <div
          id="work-evidence"
          className="mt-16 pt-14 border-t border-[#DCE2D4]"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-sm font-medium text-[#2E5A44]">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>
                  {lang === 'th'
                    ? 'หลักฐานผลงานจริงจากหน้างาน (5 ตัวอย่าง)'
                    : 'Verified Workspace Captures (5 Samples)'}
                </span>
              </div>
              <h3 className="mt-2 font-serif text-2xl md:text-3xl font-medium tracking-tight text-[#1B261E]">
                {lang === 'th'
                  ? 'ภาพตัวอย่างหน้าจอการทำงานจริงกับองค์กรและเครื่องมือเฉพาะทาง'
                  : 'Real production screens across client platforms & annotation tools'}
              </h3>
              <p className="mt-2.5 text-sm md:text-base text-[#4E5D52] leading-relaxed">
                {lang === 'th'
                  ? 'รวบรวมภาพหน้าจอปฏิบัติงานจริงจาก Human Signal, ระบบ Safety Grading (Rekan Remote) และงานถอดเสียง ASR (SIGMA AI / DataCompute) เพื่อยืนยันประสบการณ์ตรงบนเครื่องมือจริง คลิกที่ภาพเพื่อขยายดูรายละเอียดแบบเต็มจอ'
                  : 'Authentic workspace captures from Human Signal, multimodal LLM Safety Grading (Rekan Remote), and Thai ASR transcription workflows (SIGMA AI / DataCompute). Select any capture for full-resolution inspection.'}
              </p>
            </div>
            <p className="text-xs text-[#68776B] shrink-0">
              {lang === 'th'
                ? 'Human Signal · Rekan Remote · SIGMA AI'
                : 'Human Signal · Rekan Remote · SIGMA AI'}
            </p>
          </div>

          {/* Balanced 6-column Editorial Grid (Top row: 2 wide cards; Bottom row: 3 cards — Zero Orphans) */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {WORK_EVIDENCE_GALLERY.map((item, idx) => {
              const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
              return (
                <figure
                  key={item.id}
                  className={`${spanClass} group bg-[#FFFFFF] border border-[#DCE2D4] hover:border-[#B6C2AB] rounded-2xl overflow-hidden flex flex-col justify-between transition-colors`}
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setActiveEvidenceIndex(idx)}
                      aria-label={`${lang === 'th' ? 'เปิดดูภาพขนาดเต็ม' : 'Open full-size image'}: ${item.title[lang]}`}
                      className="relative block w-full overflow-hidden bg-[#EEF1E8] border-b border-[#DCE2D4] cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2E5A44]"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <img
                          src={item.src}
                          alt={item.alt[lang]}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.025]"
                        />
                      </div>
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1B261E]/85 text-[#F7F8F4] text-xs font-medium backdrop-blur-xs opacity-90 group-hover:opacity-100 transition-opacity">
                        <Expand className="w-3.5 h-3.5" />
                        <span>{lang === 'th' ? 'ขยายภาพ' : 'Inspect'}</span>
                      </span>
                    </button>

                    <figcaption className="p-5 md:p-6">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#68776B]">
                        <span className="font-semibold text-[#2E5A44]">{item.company}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.platform}</span>
                      </div>

                      <h4 className="mt-2 font-serif text-lg font-medium text-[#1B261E] leading-snug">
                        {item.title[lang]}
                      </h4>

                      <p className="mt-2 text-xs sm:text-sm text-[#4E5D52] leading-relaxed">
                        {item.caption[lang]}
                      </p>

                      {item.isSensitiveSafetySample && (
                        <p className="mt-2.5 text-[11px] text-[#68776B] leading-relaxed">
                          {lang === 'th'
                            ? 'หมายเหตุ: เป็นพรอมต์ทดสอบมาตรฐานด้าน AI Safety เพื่อฝึกให้โมเดลปฏิเสธเนื้อหาอันตรายอย่างถูกต้อง'
                            : 'Note: Standard AI Safety test prompt used to verify safe refusal compliance.'}
                        </p>
                      )}
                    </figcaption>
                  </div>

                  <div className="px-5 md:px-6 pb-5 pt-3 border-t border-[#E7ECE0] flex items-center justify-between gap-3 text-xs">
                    <button
                      type="button"
                      onClick={() => setActiveEvidenceIndex(idx)}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#2E5A44] hover:text-[#1B261E] transition-colors cursor-pointer"
                    >
                      <Expand className="w-3.5 h-3.5" />
                      <span>{lang === 'th' ? 'ดูภาพขนาดเต็ม' : 'Full Resolution'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openCaseById(item.caseStudyId)}
                      className="inline-flex items-center gap-1 font-medium text-[#4E5D52] hover:text-[#1B261E] transition-colors cursor-pointer"
                    >
                      <span>{lang === 'th' ? 'อ่านเคสโปรเจกต์' : 'Case Details'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </figure>
              );
            })}
          </div>
        </div>
      </div>

      {/* Fullscreen Case Study Detail Lightbox Modal */}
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
                aria-label={lang === 'th' ? 'ปิดหน้าต่าง' : 'Close dialog'}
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
                    <span>
                      {lang === 'th'
                        ? 'ภาพหน้างานจริงประกอบโปรเจกต์'
                        : 'Verified Workspace Captures'}
                    </span>
                  </h4>
                  <span className="text-xs text-[#68776B]">
                    {lang === 'th' ? 'คลิกภาพเพื่อขยายเต็มจอ' : 'Click to inspect full-size'}
                  </span>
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
                <p className="text-xs text-[#68776B]">
                  {lang === 'th' ? 'ผลลัพธ์หลัก' : 'Key Metric'}
                </p>
                <p className="mt-1 font-serif text-3xl font-medium text-[#1B261E] tabular-nums">
                  {activeCase.headlineMetric}
                </p>
                <p className="mt-1 text-xs text-[#4E5D52]">
                  {activeCase.headlineMetricLabel[lang]}
                </p>
                <div className="mt-4 pt-4 border-t border-[#DCE2D4] text-xs text-[#4E5D52]">
                  <span className="font-medium text-[#1B261E]">
                    {lang === 'th' ? 'เครื่องมือและแนวทาง:' : 'Tools & Methods:'}
                  </span>
                  <p className="mt-1 leading-relaxed">{activeCase.tools.join(' · ')}</p>
                </div>
              </div>

              <div className="sm:col-span-8">
                <h4 className="text-sm font-semibold text-[#1B261E]">
                  {lang === 'th' ? 'ภาพรวมภารกิจ' : 'Project Overview'}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#4E5D52]">
                  {activeCase.overview[lang]}
                </p>

                <h4 className="mt-6 text-sm font-semibold text-[#1B261E]">
                  {lang === 'th' ? 'เกณฑ์การประเมิน (Rubric Dimensions)' : 'Evaluation Rubric Dimensions'}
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

            {/* Edge Cases & Measurable Outcomes */}
            <div className="mt-8 pt-6 border-t border-[#DCE2D4] grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-semibold text-[#1B261E]">
                  {lang === 'th' ? 'เคสยากและจุดที่ช่วยทีมตรวจพบ' : 'Edge Cases & Quality Catches'}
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
                <h4 className="text-sm font-semibold text-[#1B261E]">
                  {lang === 'th' ? 'ผลลัพธ์ที่ส่งมอบได้จริง' : 'Verified Outcomes'}
                </h4>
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
                  <span>
                    {lang === 'th'
                      ? 'ลองเล่นตัวอย่างวิธีประเมินใน Sandbox'
                      : 'Try This Workflow in Sandbox'}
                  </span>
                </button>

                {activeCase.externalUrl && (
                  <a
                    href={activeCase.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-[#1B261E] bg-[#EEF1E8] hover:bg-[#E3E8DB] border border-[#DCE2D4] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>
                      {activeCase.externalLabel?.[lang] ??
                        (lang === 'th' ? 'ดูบน Upwork' : 'Open on Upwork')}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#2E5A44]" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => setActiveCase(null)}
                className="px-4 py-2.5 text-sm font-medium text-[#4E5D52] hover:text-[#1B261E] transition-colors cursor-pointer"
              >
                {lang === 'th' ? 'ปิดหน้าต่าง (ESC)' : 'Close (ESC)'}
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
              aria-label={lang === 'th' ? 'ปิดภาพขยาย' : 'Close fullscreen preview'}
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
              aria-label={lang === 'th' ? 'ภาพก่อนหน้า' : 'Previous capture'}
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
              aria-label={lang === 'th' ? 'ภาพถัดไป' : 'Next capture'}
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
              <p className="mt-1.5 text-xs text-[#68776B]">
                {activeEvidence.highlights.map((h) => h[lang]).join(' · ')}
              </p>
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
                  aria-label={lang === 'th' ? 'ภาพก่อนหน้า' : 'Previous capture'}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#EEF1E8] text-[#1B261E] border border-[#DCE2D4] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveEvidenceIndex((activeEvidenceIndex + 1) % WORK_EVIDENCE_GALLERY.length)
                  }
                  aria-label={lang === 'th' ? 'ภาพถัดไป' : 'Next capture'}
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
                <span>{lang === 'th' ? 'ดูเคสโปรเจกต์นี้' : 'Open Case Study'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

