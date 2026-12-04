import { useState } from 'react';
import {
  ChevronRight,
  Code2,
  Database,
  GitBranch,
  Landmark,
  Mail,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

function getServiceIcon(index: number) {
  switch (index) {
    case 0:
      return <ShieldCheck className="h-5 w-5 text-white" />;
    case 1:
      return <Landmark className="h-5 w-5 text-white" />;
    case 2:
      return <Code2 className="h-5 w-5 text-white" />;
    case 3:
      return <GitBranch className="h-5 w-5 text-white" />;
    case 4:
      return <Database className="h-5 w-5 text-white" />;
    default:
      return <Workflow className="h-5 w-5 text-white" />;
  }
}

export function Services() {
  const [expanded, setExpanded] = useState<string | null>('01');

  return (
    <section id="services" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader eyebrow="What I can contribute" title="Areas of Focus" />

        {/* Expandable Service Rows */}
        <div className="divide-y divide-white/[0.06] overflow-hidden rounded-3xl bg-white/[0.03] ring-1 ring-white/10">
          {PORTFOLIO_DATA.services.map((service, idx) => {
            const isOpen = expanded === service.number;
            return (
              <div key={service.number} className="transition-colors hover:bg-white/[0.03]">
                <button
                  type="button"
                  onClick={() => setExpanded(isOpen ? null : service.number)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left sm:px-7"
                >
                  <div className="flex items-center gap-4 sm:gap-5">
                    <span className="font-mono-code text-xs font-bold text-slate-500">
                      {service.number}
                    </span>
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${service.gradient} shadow-lg`}
                    >
                      {getServiceIcon(idx)}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-100 sm:text-lg">
                        {service.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-400 sm:text-sm">
                        {service.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="hidden text-right sm:block">
                      <div className="text-base font-extrabold text-[color:var(--accent-solid)]">
                        {service.metric}
                      </div>
                      <div className="text-[10px] font-semibold tracking-wider text-slate-500">
                        {service.metricLabel}
                      </div>
                    </div>
                    <ChevronRight
                      className={`h-5 w-5 text-slate-400 transition-transform duration-300 ${
                        isOpen ? 'rotate-90 text-[color:var(--accent-solid)]' : ''
                      }`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="animate-fade-slide border-t border-white/[0.05] bg-white/[0.02] px-5 pt-4 pb-6 sm:px-7 sm:pl-24">
                    <p className="max-w-3xl text-sm leading-relaxed text-slate-300">
                      {service.description}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {service.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-white/[0.06] px-3 py-1 text-xs font-medium text-slate-300 ring-1 ring-white/10"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[color:var(--accent-solid)] hover:underline"
                      >
                        <span>Discuss Opportunity</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* How I Work 4-Step Grid */}
        <div className="mt-10 rounded-3xl bg-white/[0.03] p-7 ring-1 ring-white/10">
          <div className="text-center text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
            How I Work
          </div>
          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PORTFOLIO_DATA.processSteps.map((step) => (
              <div key={step.step} className="text-center">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[color:var(--accent-from)] to-[color:var(--accent-to)] text-sm font-black text-slate-950 shadow-lg">
                  {step.step}
                </div>
                <h4 className="mt-4 text-sm font-bold text-slate-100">{step.title}</h4>
                <p className="mt-1 text-xs text-slate-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-3xl bg-gradient-to-r from-[color:var(--accent-from)]/15 via-white/[0.04] to-[color:var(--accent-to)]/15 p-7 ring-1 ring-white/12 sm:flex-row">
          <div>
            <h3 className="text-lg font-extrabold text-white sm:text-xl">
              Looking for a dedicated Software, QA or FinTech Intern?
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              Available for Software Engineering, Quality Assurance, DevOps & Banking IT roles.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[color:var(--accent-from)] to-[color:var(--accent-to)] px-5 py-3 text-sm font-bold text-slate-950 shadow-lg transition-transform hover:scale-105"
          >
            <Mail className="h-4 w-4" />
            <span>Let&apos;s Talk</span>
            <ChevronRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
