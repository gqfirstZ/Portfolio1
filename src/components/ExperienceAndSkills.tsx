import { useState } from 'react';
import { ChevronDown, ChevronUp, Download } from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCES,
  LANGUAGES,
  Language,
  RESUME_PDF_PATH,
  SKILL_GROUPS,
  TOOLS_LIST,
} from '../data/portfolioData';

interface ExperienceAndSkillsProps {
  lang: Language;
}

export function ExperienceAndSkills({ lang }: ExperienceAndSkillsProps) {
  const [expandedIds, setExpandedIds] = useState<string[]>([
    EXPERIENCES[0].id,
    EXPERIENCES[1].id,
  ]);

  const allExpanded = expandedIds.length === EXPERIENCES.length;

  const toggleItem = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIds([EXPERIENCES[0].id]);
    } else {
      setExpandedIds(EXPERIENCES.map((e) => e.id));
    }
  };

  return (
    <>
      {/* 03. Professional Experience Timeline */}
      <section id="experience" className="py-20 md:py-28 border-t border-[#DCE2D4]">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#2E5A44]">
                {lang === 'th' ? '03. เส้นทางประสบการณ์ทำงาน' : '03. Professional Experience'}
              </p>
              <h2 className="mt-2 font-serif text-3xl md:text-4xl font-medium tracking-tight text-[#1B261E]">
                {lang === 'th'
                  ? '3 ปีกับ 7 บทบาทด้าน AI Data, Evaluation และ Localization'
                  : '3 years across 7 remote AI data & localization roles'}
              </h2>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-auto">
              <button
                type="button"
                onClick={toggleAll}
                className="px-4 py-2 text-xs font-medium text-[#1B261E] bg-[#EEF1E8] hover:bg-[#E3E8DB] border border-[#DCE2D4] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                {allExpanded
                  ? lang === 'th'
                    ? 'ย่อรายการ'
                    : 'Collapse Details'
                  : lang === 'th'
                    ? 'เปิดดูรายละเอียดทั้งหมด'
                    : 'Expand All Roles'}
              </button>

              <a
                href={RESUME_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#2E5A44] hover:text-[#1B261E] transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF</span>
              </a>
            </div>
          </div>

          <div className="mt-12 divide-y divide-[#DCE2D4] border-t border-b border-[#DCE2D4]">
            {EXPERIENCES.map((exp) => {
              const isOpen = expandedIds.includes(exp.id);
              return (
                <div key={exp.id} className="py-6 md:py-7">
                  <button
                    type="button"
                    onClick={() => toggleItem(exp.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start group cursor-pointer"
                  >
                    {/* Date & Location */}
                    <div className="md:col-span-3">
                      <p className="font-mono text-xs font-medium text-[#2E5A44] tabular-nums">
                        {exp.period}
                      </p>
                      <p className="mt-1 text-xs text-[#68776B]">{exp.location[lang]}</p>
                    </div>

                    {/* Role, Company & Headline Outcome */}
                    <div className="md:col-span-8">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                        <h3 className="text-lg font-semibold text-[#1B261E] group-hover:text-[#2E5A44] transition-colors">
                          {exp.role[lang]}
                        </h3>
                        <span aria-hidden="true" className="text-[#B6C2AB]">·</span>
                        <span className="font-serif text-base text-[#4E5D52]">{exp.company}</span>
                      </div>

                      <p className="mt-1.5 text-sm text-[#4E5D52]">{exp.keyResult[lang]}</p>
                    </div>

                    {/* Expand / Collapse Affordance */}
                    <div className="md:col-span-1 flex md:justify-end items-center text-xs text-[#68776B] group-hover:text-[#1B261E]">
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="mt-5 md:grid md:grid-cols-12 md:gap-6">
                      <div className="md:col-start-4 md:col-span-8">
                        <ul className="space-y-2.5 text-sm leading-relaxed text-[#37443B]">
                          {exp.bullets.map((bullet, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span className="text-[#2E5A44] mt-1">•</span>
                              <span>{bullet[lang]}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="mt-4 text-xs text-[#68776B]">
                          <span className="font-medium text-[#1B261E]">
                            {lang === 'th' ? 'ขอบเขตและเครื่องมือ: ' : 'Focus & Tools: '}
                          </span>
                          {exp.tools.join(' · ')}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 04. Skills, Tools, Education & Languages */}
      <section id="skills" className="py-20 md:py-28 bg-[#EEF1E8]/65 border-t border-[#DCE2D4]">
        <div className="max-w-[1160px] mx-auto px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#2E5A44]">
              {lang === 'th' ? '04. ทักษะ เครื่องมือ และพื้นฐานการศึกษา' : '04. Capabilities, Tools & Background'}
            </p>
            <h2 className="mt-2 font-serif text-3xl md:text-4xl font-medium tracking-tight text-[#1B261E]">
              {lang === 'th'
                ? 'ผสานความเข้าใจภาษา วัฒนธรรม และพื้นฐานด้านไอทีเข้าด้วยกัน'
                : 'Combining linguistic precision with technical troubleshooting'}
            </h2>
          </div>

          {/* 4 Core Skill Columns */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SKILL_GROUPS.map((group, idx) => (
              <div
                key={idx}
                className="pt-5 border-t border-[#C6D0BC]"
              >
                <h3 className="text-base font-semibold text-[#1B261E]">
                  {group.title[lang]}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#4E5D52]">
                  {group.items.map((item, i) => (
                    <li key={i} className="leading-relaxed">
                      {item[lang]}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Platforms, Education & Languages Row */}
          <div className="mt-14 pt-12 border-t border-[#DCE2D4] grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Platforms & Tools */}
            <div className="lg:col-span-4">
              <h3 className="text-sm font-semibold text-[#1B261E]">
                {lang === 'th' ? 'แพลตฟอร์มและเครื่องมือที่ใช้งานจริง' : 'Hands-On Platforms'}
              </h3>
              <dl className="mt-4 divide-y divide-[#DCE2D4]">
                {TOOLS_LIST.map((tool) => (
                  <div key={tool.name} className="py-3 flex items-baseline justify-between gap-4">
                    <dt className="text-sm font-medium text-[#1B261E]">{tool.name}</dt>
                    <dd className="text-xs text-[#4E5D52] text-right">{tool.note[lang]}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Education */}
            <div className="lg:col-span-4">
              <h3 className="text-sm font-semibold text-[#1B261E]">
                {lang === 'th' ? 'ประวัติการศึกษา' : 'Education'}
              </h3>
              <div className="mt-4 space-y-5">
                {EDUCATION.map((edu, idx) => (
                  <div key={idx} className="pb-4 border-b border-[#DCE2D4] last:border-b-0 last:pb-0">
                    <p className="font-mono text-xs text-[#2E5A44] tabular-nums">{edu.period}</p>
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

            {/* Languages */}
            <div className="lg:col-span-4">
              <h3 className="text-sm font-semibold text-[#1B261E]">
                {lang === 'th' ? 'ทักษะทางภาษา' : 'Languages'}
              </h3>
              <div className="mt-4 space-y-4">
                {LANGUAGES.map((item, idx) => (
                  <div key={idx}>
                    <div className="flex items-baseline justify-between text-sm">
                      <span className="font-medium text-[#1B261E]">{item.name[lang]}</span>
                      <span className="text-xs text-[#4E5D52]">{item.level[lang]}</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full bg-[#DCE2D4] rounded-full overflow-hidden">
                      <div
                        style={{ width: `${item.percent}%` }}
                        className="h-full bg-[#2E5A44] rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
