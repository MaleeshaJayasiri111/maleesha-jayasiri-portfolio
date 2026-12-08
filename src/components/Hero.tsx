import { useEffect, useState } from 'react';
import { ArrowRight, Code2, FileText, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning, I'm";
  if (hour < 18) return "Good Afternoon, I'm";
  return "Good Evening, I'm";
}

interface HeroProps {
  onOpenCvModal: () => void;
}

export function Hero({ onOpenCvModal }: HeroProps) {
  const { personal } = PORTFOLIO_DATA;
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [customLine, setCustomLine] = useState('click to type...');
  const [isEditingCode, setIsEditingCode] = useState(false);

  useEffect(() => {
    const currentRole = personal.roles[roleIndex];
    const speed = isDeleting ? 35 : 70;

    const timer = window.setTimeout(() => {
      if (!isDeleting && typedText === currentRole) {
        window.setTimeout(() => setIsDeleting(true), 1600);
        return;
      }
      if (isDeleting && typedText === '') {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % personal.roles.length);
        return;
      }
      const nextLength = typedText.length + (isDeleting ? -1 : 1);
      setTypedText(currentRole.slice(0, nextLength));
    }, speed);

    return () => window.clearTimeout(timer);
  }, [typedText, isDeleting, roleIndex, personal.roles]);

  const colNumber = isEditingCode ? customLine.length + 1 : 1;

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-24 pb-16"
    >
      {/* Ambient Aurora Blobs */}
      <div
        className="hero-aurora-blob -top-10 left-10 h-72 w-72"
        style={{ background: 'var(--accent-from)' }}
      />
      <div
        className="hero-aurora-blob right-10 bottom-10 h-80 w-80"
        style={{ background: 'var(--accent-to)' }}
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1fr_415px]">
        {/* Left Column */}
        <div className="reveal-up">
          <div className="conic-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-slate-200 shadow-lg">
            <span className="h-2 w-2 rounded-full bg-[color:var(--accent-from)] shadow-[0_0_8px_var(--accent-from)]" />
            <span>{getTimeGreeting()}</span>
          </div>

          <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-100 sm:text-6xl lg:text-[64px] lg:leading-[1.06]">
            {personal.firstName}{' '}
            <span className="bg-300% animate-gradient bg-gradient-to-r from-[color:var(--accent-from)] via-[color:var(--accent-solid)] to-[color:var(--accent-to)] bg-clip-text text-transparent">
              {personal.lastName}
            </span>
          </h1>

          <p className="mt-3 text-base font-medium text-slate-300 sm:text-lg">
            {personal.subtitle}
          </p>

          {/* Animated Typewriter Role Pill */}
          <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-[color:var(--accent-solid)] ring-1 ring-white/10 sm:text-sm">
            <Terminal className="h-4 w-4 text-[color:var(--accent-from)]" />
            <span>{typedText}</span>
            <span className="cursor-blink inline-block h-4 w-[2px] bg-[color:var(--accent-from)]" />
          </div>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-[15px]">
            {personal.heroBio}
          </p>

          {/* Soft Skill Pills */}
          <div className="mt-5 flex flex-wrap gap-2">
            {personal.heroPills.map((pill) => (
              <span
                key={pill}
                className="rounded-full bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-300 ring-1 ring-white/10"
              >
                {pill}
              </span>
            ))}
          </div>

          {/* 3 Stat Cards */}
          <div className="mt-7 grid max-w-md grid-cols-3 gap-3">
            {personal.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white/[0.04] p-3.5 text-center ring-1 ring-white/10 backdrop-blur-sm transition-colors hover:bg-white/[0.07]"
              >
                <div className="bg-gradient-to-r from-[color:var(--accent-from)] to-[color:var(--accent-to)] bg-clip-text text-xl font-extrabold text-transparent sm:text-2xl">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* CTA Buttons + Direct Social Links */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[color:var(--accent-from)] to-[color:var(--accent-to)] px-5 py-3 text-sm font-bold text-slate-950 shadow-lg transition-all hover:scale-[1.02] hover:shadow-[0_0_25px_rgba(34,211,238,0.35)]"
            >
              <Mail className="h-4 w-4" />
              <span>Get In Touch</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <button
              type="button"
              onClick={onOpenCvModal}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white/[0.05] px-5 py-3 text-sm font-semibold text-slate-100 ring-1 ring-white/12 transition-all hover:bg-white/10"
            >
              <FileText className="h-4 w-4 text-[color:var(--accent-solid)]" />
              <span>View Resume</span>
            </button>

            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Maleesha Jayasiri LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.05] text-slate-300 ring-1 ring-white/12 transition-all hover:bg-white/10 hover:text-[color:var(--accent-solid)]"
            >
              <Linkedin className="h-4 w-4" />
            </a>

            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Maleesha Jayasiri GitHub"
              className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/[0.05] text-slate-300 ring-1 ring-white/12 transition-all hover:bg-white/10 hover:text-[color:var(--accent-solid)]"
            >
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Right Column: Interactive Code Editor Window + Floating Tech Badges */}
        <div className="relative mx-auto w-full max-w-[415px]">
          {/* Floating Badges */}
          <div
            className="animate-float absolute -top-5 -left-4 z-20 hidden rounded-xl bg-[#0b1224]/90 px-3 py-1.5 text-xs font-semibold text-cyan-300 shadow-xl ring-1 ring-cyan-400/30 backdrop-blur-md sm:flex sm:items-center sm:gap-1.5"
            style={{ animationDelay: '0s' }}
          >
            <span>☕</span> Java & Spring
          </div>
          <div
            className="animate-float absolute -top-4 right-4 z-20 hidden rounded-xl bg-[#0b1224]/90 px-3 py-1.5 text-xs font-semibold text-indigo-300 shadow-xl ring-1 ring-indigo-400/30 backdrop-blur-md sm:flex sm:items-center sm:gap-1.5"
            style={{ animationDelay: '0.9s' }}
          >
            <span>⚡</span> n8n & Docker
          </div>
          <div
            className="animate-float absolute -bottom-7 right-6 z-20 hidden rounded-xl bg-[#0b1224]/95 px-3 py-1.5 text-xs font-semibold text-emerald-300 shadow-xl ring-1 ring-emerald-400/30 backdrop-blur-md xl:flex xl:items-center xl:gap-1.5"
            style={{ animationDelay: '1.8s' }}
          >
            <span>🏦</span> Finacle CBS
          </div>
          <div
            className="animate-float absolute -right-8 bottom-16 z-20 hidden rounded-xl bg-[#0b1224]/95 px-3 py-1.5 text-xs font-semibold text-sky-300 shadow-xl ring-1 ring-sky-400/30 backdrop-blur-md xl:flex xl:items-center xl:gap-1.5"
            style={{ animationDelay: '2.7s' }}
          >
            <span>⚛️</span> React & Node
          </div>
          <div
            className="animate-float absolute -bottom-7 left-10 z-20 hidden rounded-xl bg-[#0b1224]/95 px-3 py-1.5 text-xs font-semibold text-violet-300 shadow-xl ring-1 ring-violet-400/30 backdrop-blur-md sm:flex sm:items-center sm:gap-1.5"
            style={{ animationDelay: '3.4s' }}
          >
            <span>✅</span> QA Testing
          </div>

          {/* Code Editor Card */}
          <div className="overflow-hidden rounded-2xl bg-[#0a0e1a]/95 shadow-2xl ring-1 ring-white/12 backdrop-blur-xl">
            {/* Title bar & tabs */}
            <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#080c18] px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
              </div>
              <div className="flex items-center gap-2 text-[11px]">
                <span className="inline-flex items-center gap-1 rounded-md bg-white/[0.07] px-2.5 py-1 font-medium text-[color:var(--accent-solid)]">
                  <Code2 className="h-3 w-3" />
                  maleesha.config.ts
                </span>
                <span className="rounded-md px-2 py-1 text-slate-500">
                  index.ts
                </span>
              </div>
            </div>

            {/* Code Lines */}
            <div className="font-mono-code space-y-1.5 p-5 text-[12px] leading-relaxed text-slate-300">
              <div className="flex gap-3">
                <span className="w-4 select-none text-right text-slate-600">1</span>
                <span>
                  <span className="text-purple-400">export type</span>{' '}
                  <span className="text-cyan-300">Profile</span> = {'{'}
                </span>
              </div>
              <div className="flex gap-3">
                <span className="w-4 select-none text-right text-slate-600">2</span>
                <span className="pl-3">
                  focus: <span className="text-emerald-300">'DevOps' | 'QA' | 'Automation'</span>;
                </span>
              </div>
              <div className="flex gap-3">
                <span className="w-4 select-none text-right text-slate-600">3</span>
                <span>{'}'};</span>
              </div>
              <div className="flex gap-3">
                <span className="w-4 select-none text-right text-slate-600">4</span>
                <span>&nbsp;</span>
              </div>
              <div className="flex gap-3">
                <span className="w-4 select-none text-right text-slate-600">5</span>
                <span>
                  <span className="text-purple-400">export const</span>{' '}
                  <span className="text-sky-300">engineer</span> = {'{'}
                </span>
              </div>
              <div className="flex gap-3">
                <span className="w-4 select-none text-right text-slate-600">6</span>
                <span className="pl-3">
                  name: <span className="text-amber-300">'Maleesha Jayasiri'</span>,
                </span>
              </div>
              <div className="flex gap-3">
                <span className="w-4 select-none text-right text-slate-600">7</span>
                <span className="pl-3">
                  degree: <span className="text-amber-300">'BSc (Hons) Software Eng'</span>,
                </span>
              </div>
              <div className="flex gap-3">
                <span className="w-4 select-none text-right text-slate-600">8</span>
                <span className="pl-3">
                  banking: [<span className="text-emerald-300">'Finacle CBS'</span>,{' '}
                  <span className="text-emerald-300">'CMS/DMS'</span>],
                </span>
              </div>
              <div className="flex gap-3">
                <span className="w-4 select-none text-right text-slate-600">9</span>
                <span className="pl-3">
                  stack: [<span className="text-emerald-300">'Docker'</span>,{' '}
                  <span className="text-emerald-300">'n8n'</span>,{' '}
                  <span className="text-emerald-300">'Java'</span>,{' '}
                  <span className="text-emerald-300">'React'</span>],
                </span>
              </div>
              <div className="flex gap-3">
                <span className="w-4 select-none text-right text-slate-600">10</span>
                <span className="pl-3">
                  available: <span className="text-cyan-400">true</span>,
                </span>
              </div>
              <div className="flex gap-3">
                <span className="w-4 select-none text-right text-slate-600">11</span>
                <span>{'}'};</span>
              </div>
              <div className="flex gap-3 pt-1">
                <span className="w-4 select-none text-right text-slate-600">12</span>
                <span>
                  <span className="text-purple-400">export default</span>{' '}
                  <span className="text-sky-300">engineer</span>;
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-4 select-none text-right text-slate-600">13</span>
                <input
                  type="text"
                  value={isEditingCode ? customLine : ''}
                  placeholder=""
                  onFocus={() => {
                    if (!isEditingCode) {
                      setIsEditingCode(true);
                      setCustomLine('');
                    }
                  }}
                  onChange={(e) => setCustomLine(e.target.value)}
                  aria-label="Interactive portfolio code editor line"
                  className="w-full bg-transparent text-cyan-300 placeholder-slate-600 outline-none"
                />
              </div>
            </div>

            {/* Bottom Gradient Status Bar */}
            <div className="flex items-center justify-between bg-gradient-to-r from-[color:var(--accent-from)] to-[color:var(--accent-to)] px-4 py-1.5 text-[10px] font-bold text-slate-950">
              <span>TS · maleesha.config.ts</span>
              <span>Ln 13, Col {colNumber} · UTF-8</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
