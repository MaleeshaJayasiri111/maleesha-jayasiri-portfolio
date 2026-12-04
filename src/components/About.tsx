import { Landmark, Lightbulb, MapPin, ShieldCheck, Users, Workflow } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

function renderHighlightIcon(icon: string) {
  switch (icon) {
    case 'landmark':
      return <Landmark className="h-5 w-5 text-[color:var(--accent-solid)]" />;
    case 'shield':
      return <ShieldCheck className="h-5 w-5 text-[color:var(--accent-solid)]" />;
    case 'workflow':
      return <Workflow className="h-5 w-5 text-[color:var(--accent-solid)]" />;
    default:
      return <Users className="h-5 w-5 text-[color:var(--accent-solid)]" />;
  }
}

export function About() {
  const { about, personal } = PORTFOLIO_DATA;

  return (
    <section id="about" className="relative pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader eyebrow="Who I am" title="About Me" />

        <div className="grid items-stretch gap-8 lg:grid-cols-2">
          {/* Left: Clean Compact Portrait Card + Stats + Fun Fact */}
          <div className="flex flex-col justify-between gap-5">
            <div className="group relative overflow-hidden rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10">
              <div
                className="pointer-events-none absolute -top-12 -left-12 h-36 w-36 rounded-full opacity-30 blur-3xl"
                style={{ background: 'var(--accent-from)' }}
              />
              <div
                className="pointer-events-none absolute -right-12 -bottom-12 h-36 w-36 rounded-full opacity-30 blur-3xl"
                style={{ background: 'var(--accent-to)' }}
              />

              <div className="relative flex flex-col items-center gap-5 sm:flex-row">
                {/* Crisp smaller studio portrait (displayed well below native resolution to stay razor sharp) */}
                <div className="relative w-28 shrink-0 overflow-hidden rounded-2xl bg-[#0d152a] p-1 ring-2 ring-[color:var(--accent-from)]/45 shadow-xl sm:w-32">
                  <div className="aspect-[271/374] overflow-hidden rounded-xl bg-[#0d152a]">
                    <img
                      src={personal.profileImage}
                      alt={`${personal.firstName} ${personal.lastName}`}
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                {/* Profile Meta Beside Portrait */}
                <div className="text-center sm:text-left">
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-bold text-emerald-300 ring-1 ring-emerald-500/25">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    <span>Available for Opportunities</span>
                  </div>

                  <h3 className="mt-3 text-xl font-extrabold text-white">
                    {personal.firstName} {personal.lastName}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[color:var(--accent-solid)]">
                    BSc (Hons) Software Engineering
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Cardiff Metropolitan University · ICBT
                  </p>

                  <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-white/[0.05] px-2.5 py-1 text-[11px] text-slate-300 ring-1 ring-white/10">
                      <MapPin className="h-3 w-3 text-[color:var(--accent-solid)]" />
                      {personal.location}
                    </span>
                    <span className="rounded-lg bg-white/[0.05] px-2.5 py-1 text-[11px] text-slate-300 ring-1 ring-white/10">
                      DevOps · QA · Automation
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {personal.stats.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl bg-white/[0.04] p-4 text-center ring-1 ring-white/10"
                >
                  <div className="text-xl font-extrabold text-[color:var(--accent-solid)] sm:text-2xl">
                    {item.value}
                  </div>
                  <div className="mt-1 text-xs text-slate-400">{item.label}</div>
                </div>
              ))}
            </div>

            <div className="flex items-start gap-3 rounded-2xl bg-gradient-to-r from-[color:var(--accent-from)]/10 to-[color:var(--accent-to)]/10 p-4 ring-1 ring-white/10">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-amber-300">
                <Lightbulb className="h-4 w-4" />
              </div>
              <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                <span className="font-bold text-white">Fun Fact — </span>
                {about.funFact}
              </p>
            </div>
          </div>

          {/* Right: Intro Bio + 2x2 Highlights + Soft Skills */}
          <div className="flex flex-col justify-between gap-5">
            <div className="rounded-3xl bg-white/[0.04] p-7 ring-1 ring-white/10">
              <h3 className="text-2xl font-extrabold text-slate-100">
                Hi, I&apos;m{' '}
                <span className="bg-gradient-to-r from-[color:var(--accent-from)] to-[color:var(--accent-to)] bg-clip-text text-transparent">
                  {personal.firstName} {personal.lastName}
                </span>
              </h3>
              <p className="mt-1 text-xs font-semibold text-[color:var(--accent-solid)] sm:text-sm">
                {about.roleLine}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {about.bio}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {about.highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white/[0.04] p-5 ring-1 ring-white/10 transition-all hover:bg-white/[0.07] hover:ring-[color:var(--accent-from)]/40"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] ring-1 ring-white/10">
                    {renderHighlightIcon(item.icon)}
                  </div>
                  <h4 className="mt-3 text-sm font-bold text-slate-100">{item.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-white/[0.04] p-5 ring-1 ring-white/10">
              <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                Core Strengths & Soft Skills
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {about.softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-slate-200 ring-1 ring-white/10"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
