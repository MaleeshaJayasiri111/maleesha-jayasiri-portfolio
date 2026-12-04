import { Award, Briefcase, ChevronRight, FileText, GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

interface ExperienceProps {
  onOpenCvModal: () => void;
}

export function Experience({ onOpenCvModal }: ExperienceProps) {
  const { experiences, education, certifications } = PORTFOLIO_DATA;

  return (
    <section id="experience" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader eyebrow="Where I've worked & studied" title="Experience" />

        <div className="flex flex-col gap-10 lg:flex-row">
          {/* Left Timeline: Work & Virtual Experience */}
          <div className="flex-1">
            <div className="mb-6 flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-slate-300">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[color:var(--accent-from)]/15 text-[color:var(--accent-solid)]">
                <Briefcase className="h-4 w-4" />
              </div>
              <span>Work & Banking Experience</span>
            </div>

            <div className="relative space-y-6 border-l-2 border-white/10 pl-6 sm:pl-8">
              {experiences.map((exp) => (
                <div
                  key={`${exp.company}-${exp.period}`}
                  className="relative rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10 transition-colors hover:bg-white/[0.06]"
                >
                  {/* Glowing Timeline Dot */}
                  <span className="timeline-dot-pulse absolute top-7 -left-[33px] h-3.5 w-3.5 rounded-full bg-gradient-to-r from-[color:var(--accent-from)] to-[color:var(--accent-to)] ring-4 ring-[var(--bg)] sm:-left-[41px]" />

                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-extrabold text-white">{exp.role}</h3>
                      <p className="text-sm font-semibold text-[color:var(--accent-solid)]">
                        {exp.company}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3 py-1 font-medium text-slate-200 ring-1 ring-white/10">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[color:var(--accent-from)]" />
                        {exp.period}
                      </span>
                      <span className="rounded-full bg-white/[0.04] px-2.5 py-1 text-slate-400 ring-1 ring-white/10">
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--accent-from)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[color:var(--accent-from)]/10 px-2.5 py-1 text-[11px] font-semibold text-[color:var(--accent-solid)] ring-1 ring-[color:var(--accent-from)]/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Sidebar: Education, Certifications & Resume */}
          <div className="space-y-5 lg:w-[340px]">
            <div>
              <div className="mb-4 flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-slate-300">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-300">
                  <GraduationCap className="h-4 w-4" />
                </div>
                <span>Education</span>
              </div>

              <div className="space-y-3">
                {education.map((edu) => (
                  <div
                    key={edu.title}
                    className="rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/10"
                  >
                    <h4 className="text-sm font-bold text-slate-100">{edu.title}</h4>
                    {edu.badge && (
                      <span className="mt-1.5 inline-block rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-300">
                        {edu.badge}
                      </span>
                    )}
                    <p className="mt-2 text-xs text-slate-400">{edu.institution}</p>
                    <p className="mt-1 text-[11px] font-medium text-slate-500">{edu.period}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-4 flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-slate-300">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/20 text-amber-300">
                  <Award className="h-4 w-4" />
                </div>
                <span>Certifications & Leadership</span>
              </div>

              <div className="space-y-3">
                {certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className={`rounded-2xl bg-gradient-to-r ${cert.accent} p-4 ring-1 ring-white/10`}
                  >
                    <h4 className="text-xs font-bold text-slate-100 sm:text-sm">
                      {cert.title}
                    </h4>
                    <div className="mt-1 flex items-center justify-between text-[11px] text-slate-400">
                      <span>{cert.issuer}</span>
                      <span className="font-semibold text-[color:var(--accent-solid)]">
                        {cert.year}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenCvModal}
              className="flex w-full cursor-pointer items-center justify-between rounded-2xl bg-white/[0.05] px-5 py-3.5 text-sm font-bold text-slate-100 ring-1 ring-white/12 transition-all hover:bg-white/10 hover:ring-[color:var(--accent-from)]/50"
            >
              <span className="inline-flex items-center gap-2">
                <FileText className="h-4 w-4 text-[color:var(--accent-solid)]" />
                <span>View / Print Full Resume</span>
              </span>
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
