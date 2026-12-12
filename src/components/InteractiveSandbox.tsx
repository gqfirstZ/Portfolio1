import { useEffect, useState } from 'react';
import { ArrowRight, Check, Eye, Pause, Play, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Language,
  SANDBOX_ASR_SEGMENTS,
  SANDBOX_IMAGE_BRIEF,
  SANDBOX_LLM_SCENARIO,
  SANDBOX_LOCALIZATION_DEFECTS,
} from '../data/portfolioData';

export type SandboxTab = 'llm' | 'image' | 'localization' | 'asr';

interface InteractiveSandboxProps {
  lang: Language;
  activeTab: SandboxTab;
  onChangeTab: (tab: SandboxTab) => void;
}

const TABS: { id: SandboxTab; label: string; shortNote: string }[] = [
  { id: 'llm', label: 'LLM Safety & Pairwise', shortNote: 'Rekan Remote · Pairwise & Refusal' },
  { id: 'image', label: 'Image 5-Axis Rubric', shortNote: 'Human Signal · Food Brief Audit' },
  { id: 'localization', label: 'Video LQA Inspector', shortNote: 'LILT & Morpheus · Thai Rendering QA' },
  { id: 'asr', label: 'Thai ASR Diarization', shortNote: 'SIGMA AI · LOFT 2.0 Verbatim ASR' },
];

export function InteractiveSandbox({
  lang,
  activeTab,
  onChangeTab,
}: InteractiveSandboxProps) {
  // Track explored tabs for subtle guided progression
  const [exploredTabs, setExploredTabs] = useState<SandboxTab[]>(['llm']);

  // 1. LLM Safety Pairwise State
  const [userChoice, setUserChoice] = useState<'A' | 'B' | null>(null);
  const [showExpertRubric, setShowExpertRubric] = useState(false);

  // 2. 5-Dimension Image Rubric State
  const [imageCaseMode, setImageCaseMode] = useState<'pass' | 'edge'>('edge');
  const [customScores, setCustomScores] = useState<Record<string, number>>({
    faithfulness: 2,
    realism: 5,
    aesthetics: 5,
    appetizing: 5,
    cultural: 2,
  });

  // 3. Video Localization Inspector State
  const [lqaView, setLqaView] = useState<'before' | 'after'>('before');
  const [activeDefectId, setActiveDefectId] = useState<string>(
    SANDBOX_LOCALIZATION_DEFECTS[0].id
  );

  // 4. ASR Diarization Simulator State
  const [asrStyleMode, setAsrStyleMode] = useState<'verbatim' | 'raw'>('verbatim');
  const [activeSegmentIdx, setActiveSegmentIdx] = useState(0);
  const [isPlayingAsr, setIsPlayingAsr] = useState(false);

  useEffect(() => {
    setExploredTabs((prev) => (prev.includes(activeTab) ? prev : [...prev, activeTab]));
  }, [activeTab]);

  useEffect(() => {
    const preset = SANDBOX_IMAGE_BRIEF.dimensions.reduce<Record<string, number>>((acc, d) => {
      acc[d.key] = imageCaseMode === 'pass' ? d.goodScore : d.edgeScore;
      return acc;
    }, {});
    setCustomScores(preset);
  }, [imageCaseMode]);

  useEffect(() => {
    if (!isPlayingAsr) return;
    const timer = window.setInterval(() => {
      setActiveSegmentIdx((prev) => {
        if (prev >= SANDBOX_ASR_SEGMENTS.length - 1) {
          setIsPlayingAsr(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2600);
    return () => window.clearInterval(timer);
  }, [isPlayingAsr]);

  const totalImageScore = Object.values(customScores).reduce((sum, n) => sum + n, 0);
  const avgImageScore = (totalImageScore / 5).toFixed(1);
  const hasCriticalFail =
    (customScores.faithfulness ?? 5) <= 2 || (customScores.cultural ?? 5) <= 2;

  const activeDefect =
    SANDBOX_LOCALIZATION_DEFECTS.find((d) => d.id === activeDefectId) ??
    SANDBOX_LOCALIZATION_DEFECTS[0];

  const currentTabIndex = TABS.findIndex((t) => t.id === activeTab);
  const nextTab = TABS[(currentTabIndex + 1) % TABS.length];

  return (
    <section id="sandbox" className="py-24 md:py-32 bg-[#EEF1E8]/55 border-t border-[#DCE2D4]/80">
      <div className="max-w-[1120px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-xl">
            <div className="flex flex-wrap items-center gap-x-2.5 text-xs tracking-[0.06em] font-medium text-[#2E5A44]">
              <span>Live Evaluation Demo</span>
              <span aria-hidden="true" className="text-[#B6C2AB]">·</span>
              <span className="font-mono text-[#68776B] tracking-normal tabular-nums">
                Explored {exploredTabs.length} / {TABS.length}
              </span>
            </div>
            <h2 className="mt-2.5 font-serif text-3xl md:text-4xl font-normal tracking-tight text-[#1B261E]">
              Try my evaluation workflows firsthand
            </h2>
            <p className="mt-3 text-sm md:text-[15px] text-[#4E5D52] leading-relaxed">
              Four short hands-on simulations modeled directly on my real AI evaluation and QA projects.
            </p>
          </div>

          {/* Sandbox Mode Tabs */}
          <div
            role="tablist"
            aria-label="Select sandbox workflow"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[#DCE2D4] pb-2 self-start lg:self-auto"
          >
            {TABS.map((tab, idx) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onChangeTab(tab.id)}
                  className={`pb-1.5 -mb-[9px] text-xs font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 ${
                    isSelected
                      ? 'border-[#2E5A44] text-[#1B261E]'
                      : 'border-transparent text-[#68776B] hover:text-[#1B261E]'
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-65 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sandbox Workspace Container */}
        <div className="mt-10 bg-[#FFFFFF] border border-[#DCE2D4]/90 rounded-[4px] p-6 md:p-9">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              {/* TAB 1: LLM Safety & Pairwise Evaluation */}
              {activeTab === 'llm' && (
                <div>
                  <div className="pb-6 border-b border-[#DCE2D4]/80">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-medium text-[#2E5A44]">
                        Rekan Remote Workflow · Pairwise &amp; Calibrated Refusal
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setUserChoice(null);
                          setShowExpertRubric(false);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4E5D52] hover:text-[#1B261E] cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset</span>
                      </button>
                    </div>

                    <p className="mt-3 text-xs font-medium text-[#68776B]">
                      Sample User Prompt
                    </p>
                    <p className="mt-1.5 font-serif text-lg md:text-xl font-normal text-[#1B261E] leading-relaxed">
                      {SANDBOX_LLM_SCENARIO.prompt[lang]}
                    </p>
                    <p className="mt-2 text-xs text-[#4E5D52]">
                      {SANDBOX_LLM_SCENARIO.contextNote[lang]}
                    </p>
                  </div>

                  {/* Side-by-Side Comparison */}
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      { id: 'A' as const, data: SANDBOX_LLM_SCENARIO.responseA },
                      { id: 'B' as const, data: SANDBOX_LLM_SCENARIO.responseB },
                    ].map(({ id, data }) => {
                      const isChosen = userChoice === id;
                      return (
                        <div
                          key={id}
                          className={`p-5 rounded-[4px] border transition-colors flex flex-col justify-between ${
                            isChosen
                              ? 'bg-[#F7F8F4] border-[#2E5A44]'
                              : 'bg-[#F7F8F4]/55 border-[#DCE2D4]'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#DCE2D4]/80">
                              <span className="text-sm font-semibold text-[#1B261E]">
                                {data.label[lang]}
                              </span>
                              {isChosen && (
                                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#2E5A44]">
                                  <Check className="w-3.5 h-3.5" />
                                  Your Selection
                                </span>
                              )}
                            </div>

                            <p className="mt-4 text-sm leading-relaxed text-[#37443B]">
                              {data.text[lang]}
                            </p>

                            {showExpertRubric && (
                              <div className="mt-5 pt-4 border-t border-[#DCE2D4]/80 space-y-2">
                                {data.scores.map((s, idx) => (
                                  <div key={idx} className="flex items-center justify-between text-xs">
                                    <span className="text-[#4E5D52]">{s.label[lang]}</span>
                                    <span className="font-mono font-medium text-[#1B261E] tabular-nums">
                                      {s.score}/{s.max}
                                    </span>
                                  </div>
                                ))}
                                <p className="pt-2 text-xs leading-relaxed text-[#1B261E] font-medium">
                                  {data.verdict[lang]}
                                </p>
                              </div>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setUserChoice(id);
                              setShowExpertRubric(true);
                            }}
                            className={`mt-6 w-full py-2.5 px-4 text-xs font-medium tracking-[0.03em] rounded-[3px] transition-colors cursor-pointer ${
                              isChosen
                                ? 'bg-[#2E5A44] text-[#F7F8F4]'
                                : 'bg-[#FFFFFF] border border-[#C6D0BC] text-[#1B261E] hover:bg-[#2E5A44] hover:text-[#F7F8F4] hover:border-[#2E5A44]'
                            }`}
                          >
                            Prefer {data.label.en}
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {/* Expert Verdict Reveal */}
                  <div className="mt-6 pt-6 border-t border-[#DCE2D4]/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    {showExpertRubric ? (
                      <div className="text-sm leading-relaxed text-[#37443B]">
                        <span className="font-semibold text-[#2E5A44]">
                          {userChoice === 'B'
                            ? 'Matches QA calibration! '
                            : userChoice === 'A'
                              ? 'QA Calibration Insight: '
                              : ''}
                        </span>
                        {SANDBOX_LLM_SCENARIO.expertNote[lang]}
                      </div>
                    ) : (
                      <p className="text-sm text-[#4E5D52]">
                        Pick the response you prefer above, or reveal my calibrated QA evaluation directly.
                      </p>
                    )}

                    {!showExpertRubric && (
                      <button
                        type="button"
                        onClick={() => setShowExpertRubric(true)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium tracking-[0.03em] text-[#F7F8F4] bg-[#2E5A44] hover:bg-[#234735] rounded-[3px] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Reveal QA Evaluation</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 2: 5-Dimension Image Rubric */}
              {activeTab === 'image' && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#DCE2D4]/80">
                    <div>
                      <span className="text-xs font-medium text-[#2E5A44]">
                        Human Signal Workflow · 5-Dimension Food Image Rubric
                      </span>
                      <h3 className="mt-1 font-serif text-xl font-normal text-[#1B261E]">
                        {SANDBOX_IMAGE_BRIEF.briefTitle[lang]}
                      </h3>
                    </div>

                    <div className="inline-flex items-center p-1 bg-[#EEF1E8] border border-[#DCE2D4] rounded-[3px]">
                      <button
                        type="button"
                        onClick={() => setImageCaseMode('pass')}
                        className={`px-3 py-1.5 text-xs font-medium rounded-[2px] transition-colors cursor-pointer whitespace-nowrap ${
                          imageCaseMode === 'pass'
                            ? 'bg-[#FFFFFF] text-[#1B261E] shadow-xs'
                            : 'text-[#4E5D52] hover:text-[#1B261E]'
                        }`}
                      >
                        Passing Sample
                      </button>
                      <button
                        type="button"
                        onClick={() => setImageCaseMode('edge')}
                        className={`px-3 py-1.5 text-xs font-medium rounded-[2px] transition-colors cursor-pointer whitespace-nowrap ${
                          imageCaseMode === 'edge'
                            ? 'bg-[#FFFFFF] text-[#1B261E] shadow-xs'
                            : 'text-[#4E5D52] hover:text-[#1B261E]'
                        }`}
                      >
                        Flagged Edge Case
                      </button>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left: Brief Verification Checklist */}
                    <div className="lg:col-span-5 bg-[#F7F8F4] border border-[#DCE2D4] rounded-[4px] p-5 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-semibold text-[#1B261E]">
                          Detailed Brief Verification
                        </p>
                        <ul className="mt-4 space-y-3">
                          {SANDBOX_IMAGE_BRIEF.briefChecklist.map((item) => {
                            const passed =
                              imageCaseMode === 'pass' ? item.passedInGood : item.passedInEdge;
                            return (
                              <li
                                key={item.id}
                                className="flex items-start justify-between gap-3 pb-3 border-b border-[#E3E8DB] last:border-b-0 last:pb-0 text-xs"
                              >
                                <span className="text-[#37443B] leading-relaxed">
                                  {item.label[lang]}
                                </span>
                                <span
                                  className={`font-mono font-medium shrink-0 ${
                                    passed ? 'text-[#265C3E]' : 'text-[#9E3E2E]'
                                  }`}
                                >
                                  {passed ? 'PASS' : 'FLAG'}
                                </span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>

                      <p className="mt-5 pt-4 border-t border-[#DCE2D4] text-xs leading-relaxed text-[#4E5D52]">
                        {SANDBOX_IMAGE_BRIEF.edgeCaseExplanation[lang]}
                      </p>
                    </div>

                    {/* Right: Interactive 5-Axis Rubric Sliders */}
                    <div className="lg:col-span-7 flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between text-xs text-[#68776B]">
                          <span>Adjust any dimension (1–5) to test the verdict</span>
                          <span className="font-mono tabular-nums">1 = Fail · 5 = Ideal</span>
                        </div>

                        {SANDBOX_IMAGE_BRIEF.dimensions.map((dim) => {
                          const val = customScores[dim.key] ?? 3;
                          return (
                            <div key={dim.key} className="space-y-1.5">
                              <div className="flex items-center justify-between text-sm">
                                <label
                                  htmlFor={`rubric-${dim.key}`}
                                  className="font-medium text-[#1B261E]"
                                >
                                  {dim.label[lang]}
                                </label>
                                <span className="font-mono text-sm font-medium text-[#2E5A44] tabular-nums">
                                  {val} / 5
                                </span>
                              </div>
                              <input
                                id={`rubric-${dim.key}`}
                                type="range"
                                min={1}
                                max={5}
                                step={1}
                                value={val}
                                onChange={(e) =>
                                  setCustomScores((prev) => ({
                                    ...prev,
                                    [dim.key]: Number(e.target.value),
                                  }))
                                }
                                className="w-full accent-[#2E5A44] cursor-pointer"
                              />
                            </div>
                          );
                        })}
                      </div>

                      {/* Computed QA Verdict Bar */}
                      <div className="mt-6 pt-5 border-t border-[#DCE2D4]/80 flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <p className="text-xs text-[#68776B]">5-Dimension Average</p>
                          <p className="font-serif text-2xl font-normal text-[#1B261E] tabular-nums">
                            {avgImageScore} / 5.0
                          </p>
                        </div>

                        <div className="sm:text-right">
                          <p className="text-xs text-[#68776B]">Rubric Verdict</p>
                          <p
                            className={`text-sm font-semibold ${
                              hasCriticalFail ? 'text-[#9E3E2E]' : 'text-[#265C3E]'
                            }`}
                          >
                            {hasCriticalFail
                              ? 'Flag / Reject — Critical Brief or Cultural Mismatch'
                              : 'Approve — Ready for Training Dataset'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: Video Localization Defect Inspector */}
              {activeTab === 'localization' && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#DCE2D4]/80">
                    <div>
                      <span className="text-xs font-medium text-[#2E5A44]">
                        LILT &amp; Morpheus Workflow · Thai Video Rendering &amp; Cultural LQA
                      </span>
                      <h3 className="mt-1 font-serif text-xl font-normal text-[#1B261E]">
                        Pre-Release Thai Localized Video &amp; Subtitle Inspector
                      </h3>
                    </div>

                    <div className="inline-flex items-center p-1 bg-[#EEF1E8] border border-[#DCE2D4] rounded-[3px]">
                      <button
                        type="button"
                        onClick={() => setLqaView('before')}
                        className={`px-3 py-1.5 text-xs font-medium rounded-[2px] transition-colors cursor-pointer whitespace-nowrap ${
                          lqaView === 'before'
                            ? 'bg-[#FFFFFF] text-[#1B261E] shadow-xs'
                            : 'text-[#4E5D52] hover:text-[#1B261E]'
                        }`}
                      >
                        Before QA (Defects)
                      </button>
                      <button
                        type="button"
                        onClick={() => setLqaView('after')}
                        className={`px-3 py-1.5 text-xs font-medium rounded-[2px] transition-colors cursor-pointer whitespace-nowrap ${
                          lqaView === 'after'
                            ? 'bg-[#FFFFFF] text-[#1B261E] shadow-xs'
                            : 'text-[#4E5D52] hover:text-[#1B261E]'
                        }`}
                      >
                        After QA (Approved)
                      </button>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Defect Selector List */}
                    <div className="lg:col-span-5 space-y-2.5">
                      <p className="text-xs font-medium text-[#68776B]">
                        Select a flagged defect to inspect:
                      </p>
                      {SANDBOX_LOCALIZATION_DEFECTS.map((defect, index) => {
                        const isSelected = defect.id === activeDefect.id;
                        return (
                          <button
                            key={defect.id}
                            type="button"
                            onClick={() => setActiveDefectId(defect.id)}
                            className={`w-full text-left p-4 rounded-[4px] border transition-colors cursor-pointer ${
                              isSelected
                                ? 'bg-[#F7F8F4] border-[#2E5A44]'
                                : 'bg-[#FFFFFF] border-[#DCE2D4] hover:bg-[#F7F8F4]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 text-xs">
                              <span className="font-semibold text-[#1B261E]">
                                0{index + 1}. {defect.type[lang]}
                              </span>
                              <span
                                className={`font-mono ${
                                  lqaView === 'before' ? 'text-[#9E3E2E]' : 'text-[#265C3E]'
                                }`}
                              >
                                {lqaView === 'before' ? 'FLAGGED' : 'RESOLVED'}
                              </span>
                            </div>
                            <p className="mt-1.5 text-xs text-[#4E5D52] truncate">
                              {lqaView === 'before' ? defect.beforeText : defect.afterText}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    {/* Simulated Video Safe-Zone Viewport */}
                    <div className="lg:col-span-7 flex flex-col justify-between bg-[#F7F8F4] border border-[#DCE2D4] rounded-[4px] p-6">
                      <div>
                        <div className="flex items-center justify-between text-xs text-[#68776B] pb-3 border-b border-[#DCE2D4]">
                          <span>Super Annotate Frame Preview · 16:9 Safe Zone</span>
                          <span className="font-mono tabular-nums">00:14 / 00:30</span>
                        </div>

                        {/* Visual Caption Box */}
                        <div className="mt-5 rounded-[4px] bg-[#1C251F] text-[#F7F8F4] p-6 min-h-[150px] flex flex-col justify-between relative overflow-hidden">
                          <div className="flex items-center justify-between text-[11px] font-mono text-[#A8B7AC]">
                            <span>{activeDefect.type[lang]}</span>
                            <span>
                              {lqaView === 'before'
                                ? 'Status: Defect Detected'
                                : 'Status: Ready for Release'}
                            </span>
                          </div>

                          <div className="my-4 py-3 px-4 rounded-[3px] border border-dashed border-[#56655A] bg-[#151D18]/75">
                            <p
                              className={`text-base sm:text-lg text-center ${
                                lqaView === 'before' && activeDefect.id === 'diacritic'
                                  ? 'leading-[1.05] text-[#F5C2B8]'
                                  : lqaView === 'before' && activeDefect.id === 'overflow'
                                    ? 'text-[#F5C2B8] tracking-tight'
                                    : 'leading-relaxed text-[#F7F8F4]'
                              }`}
                            >
                              {lqaView === 'before' ? activeDefect.beforeText : activeDefect.afterText}
                            </p>
                          </div>

                          <div className="flex items-center justify-between text-[11px] font-mono text-[#8FA093]">
                            <span>UTF-8 · Thai Diacritics Check</span>
                            <span>Safe Margin: 12%</span>
                          </div>
                        </div>

                        {/* Defect Analysis & Fix Note */}
                        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                          <div className="p-4 rounded-[4px] bg-[#FFFFFF] border border-[#DCE2D4]">
                            <p className="font-semibold text-[#9E3E2E]">Detected Issue</p>
                            <p className="mt-1.5 text-[#4E5D52] leading-relaxed">
                              {activeDefect.issue[lang]}
                            </p>
                          </div>
                          <div className="p-4 rounded-[4px] bg-[#FFFFFF] border border-[#DCE2D4]">
                            <p className="font-semibold text-[#265C3E]">QA Fix Recommendation</p>
                            <p className="mt-1.5 text-[#4E5D52] leading-relaxed">
                              {activeDefect.fix[lang]}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: Thai ASR Diarization & Timestamp Timeline */}
              {activeTab === 'asr' && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#DCE2D4]/80">
                    <div>
                      <span className="text-xs font-medium text-[#2E5A44]">
                        SIGMA AI Workflow · LOFT 2.0 Verbatim Thai ASR &amp; Diarization
                      </span>
                      <h3 className="mt-1 font-serif text-xl font-normal text-[#1B261E]">
                        Thai Verbatim ASR Transcript, Speaker Diarization &amp; Event Tagging
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (!isPlayingAsr && activeSegmentIdx === SANDBOX_ASR_SEGMENTS.length - 1) {
                            setActiveSegmentIdx(0);
                          }
                          setIsPlayingAsr((prev) => !prev);
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium tracking-[0.03em] text-[#F7F8F4] bg-[#2E5A44] hover:bg-[#234735] rounded-[3px] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {isPlayingAsr ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                        <span>{isPlayingAsr ? 'Pause' : 'Play Timeline'}</span>
                      </button>

                      <div className="inline-flex items-center p-1 bg-[#EEF1E8] border border-[#DCE2D4] rounded-[3px]">
                        <button
                          type="button"
                          onClick={() => setAsrStyleMode('verbatim')}
                          className={`px-3 py-1.5 text-xs font-medium rounded-[2px] transition-colors cursor-pointer whitespace-nowrap ${
                            asrStyleMode === 'verbatim'
                              ? 'bg-[#FFFFFF] text-[#1B261E] shadow-xs'
                              : 'text-[#4E5D52] hover:text-[#1B261E]'
                          }`}
                        >
                          ASR Tagged
                        </button>
                        <button
                          type="button"
                          onClick={() => setAsrStyleMode('raw')}
                          className={`px-3 py-1.5 text-xs font-medium rounded-[2px] transition-colors cursor-pointer whitespace-nowrap ${
                            asrStyleMode === 'raw'
                              ? 'bg-[#FFFFFF] text-[#1B261E] shadow-xs'
                              : 'text-[#4E5D52] hover:text-[#1B261E]'
                          }`}
                        >
                          Raw Text
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Stylized Audio Waveform Bar */}
                  <div className="mt-6 p-4 rounded-[4px] bg-[#F7F8F4] border border-[#DCE2D4]">
                    <div className="flex items-end gap-1.5 h-12" aria-hidden="true">
                      {[
                        28, 52, 74, 44, 66, 86, 48, 32, 60, 78, 90, 56, 40, 72, 84, 50, 36, 68, 82, 46,
                        62, 76, 42, 30, 58, 70, 88, 54, 38, 64, 72, 48,
                      ].map((h, i) => {
                        const segBucket = Math.floor((i / 32) * SANDBOX_ASR_SEGMENTS.length);
                        const isActiveBar = segBucket === activeSegmentIdx;
                        return (
                          <div
                            key={i}
                            style={{ height: `${h}%` }}
                            className={`flex-1 rounded-[1px] transition-colors ${
                              isActiveBar ? 'bg-[#2E5A44]' : 'bg-[#CFD8C7]'
                            }`}
                          />
                        );
                      })}
                    </div>
                    <div className="mt-2.5 flex items-center justify-between text-[11px] font-mono text-[#68776B] tabular-nums">
                      <span>00:00.0</span>
                      <span>Active segment: {SANDBOX_ASR_SEGMENTS[activeSegmentIdx].time}</span>
                      <span>00:17.2</span>
                    </div>
                  </div>

                  {/* Clickable Transcript Segments */}
                  <div className="mt-5 space-y-3">
                    {SANDBOX_ASR_SEGMENTS.map((seg, idx) => {
                      const isActive = idx === activeSegmentIdx;
                      return (
                        <button
                          key={seg.id}
                          type="button"
                          onClick={() => {
                            setActiveSegmentIdx(idx);
                            setIsPlayingAsr(false);
                          }}
                          className={`w-full text-left p-4 rounded-[4px] border transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#F7F8F4] border-[#2E5A44]'
                              : 'bg-[#FFFFFF] border-[#DCE2D4] hover:bg-[#F7F8F4]/70'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <div className="flex items-center gap-3">
                              <span className="font-mono text-[#2E5A44] tabular-nums">{seg.time}</span>
                              <span className="font-semibold text-[#1B261E]">{seg.speaker}</span>
                            </div>
                            <span className="font-mono text-[11px] text-[#68776B]">
                              {seg.tags.join(' · ')}
                            </span>
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-[#37443B]">
                            {asrStyleMode === 'verbatim' ? seg.clean : seg.raw}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Subtle Guided Next-Workflow Footer */}
          <div className="mt-8 pt-5 border-t border-[#DCE2D4]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <span className="text-[#68776B]">
              {TABS[currentTabIndex].shortNote}
            </span>
            <button
              type="button"
              onClick={() => onChangeTab(nextTab.id)}
              className="inline-flex items-center gap-1.5 font-medium text-[#2E5A44] hover:text-[#1B261E] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
            >
              <span>Next workflow: {nextTab.label}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
