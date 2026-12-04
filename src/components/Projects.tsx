import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Github } from 'lucide-react';
import { PORTFOLIO_DATA, type ProjectCategory } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'QA & DevOps',
  'FinTech & Backend',
  'Web App',
  'PWA & Mobile',
];

export function Projects() {
  const { projects } = PORTFOLIO_DATA;
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [progress, setProgress] = useState(0);

  // Auto-advance spotlight carousel
  useEffect(() => {
    const tickMs = 100;
    const durationMs = 6000;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setSpotlightIndex((idx) => (idx + 1) % projects.length);
          return 0;
        }
        return prev + (tickMs / durationMs) * 100;
      });
    }, tickMs);

    return () => window.clearInterval(timer);
  }, [projects.length]);

  const spotlight = projects[spotlightIndex];
  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const goPrev = () => {
    setSpotlightIndex((prev) => (prev - 1 + projects.length) % projects.length);
    setProgress(0);
  };

  const goNext = () => {
    setSpotlightIndex((prev) => (prev + 1) % projects.length);
    setProgress(0);
  };

  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader eyebrow="Some of my work" title="Projects" />

        {/* Featured Spotlight Carousel */}
        <div
          id="pf"
          className="project-spotlight overflow-hidden rounded-[2rem] bg-[#080c18] ring-1 ring-white/10"
        >
          <div className="grid min-h-[420px] lg:grid-cols-2">
            {/* Left Image Side */}
            <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden bg-[#0a1020]">
              <img
                key={spotlight.image}
                src={spotlight.image}
                alt={spotlight.title}
                className="animate-fade-slide h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#080c18]" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080c18]/80 via-transparent to-transparent lg:hidden" />

              <span className="absolute top-5 left-5 rounded-full bg-[#070b16]/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[color:var(--accent-solid)] ring-1 ring-white/15 backdrop-blur-md">
                {spotlight.category}
              </span>

              {/* Prev/Next Arrows */}
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous project"
                className="absolute top-1/2 left-4 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white ring-1 ring-white/15 backdrop-blur-md transition hover:bg-black/80"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next project"
                className="absolute top-1/2 right-4 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white ring-1 ring-white/15 backdrop-blur-md transition hover:bg-black/80 lg:right-6"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* Right Info Side */}
            <div
              key={spotlight.id}
              className="animate-fade-slide flex flex-col justify-between border-t border-white/[0.06] p-7 sm:p-9 lg:border-t-0 lg:border-l"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[color:var(--accent-solid)]">
                  <span className="h-[2px] w-5 bg-[color:var(--accent-from)]" />
                  <span>{spotlight.category}</span>
                </div>

                <h3 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
                  {spotlight.title}
                </h3>

                <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-slate-300">
                  {spotlight.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {spotlight.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-[color:var(--accent-from)]/10 px-3 py-1 text-xs font-semibold text-[color:var(--accent-solid)] ring-1 ring-[color:var(--accent-from)]/25"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7">
                <div className="flex flex-wrap items-center gap-3">
                  {spotlight.demoUrl ? (
                    <a
                      href={spotlight.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[color:var(--accent-from)] to-[color:var(--accent-to)] px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:opacity-90"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[color:var(--accent-from)] to-[color:var(--accent-to)] px-4 py-2.5 text-xs font-bold text-slate-950 transition hover:opacity-90"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Request Demo</span>
                    </a>
                  )}

                  <a
                    href={spotlight.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-slate-200 ring-1 ring-white/12 transition hover:bg-white/10"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>Source Code</span>
                  </a>
                </div>

                {/* Pagination Dots + Auto-Advance Bar */}
                <div className="mt-6 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    {projects.map((p, idx) => (
                      <button
                        key={p.id}
                        type="button"
                        aria-label={`Show ${p.title}`}
                        onClick={() => {
                          setSpotlightIndex(idx);
                          setProgress(0);
                        }}
                        className={`h-2 cursor-pointer rounded-full transition-all ${
                          idx === spotlightIndex
                            ? 'w-7 bg-gradient-to-r from-[color:var(--accent-from)] to-[color:var(--accent-to)]'
                            : 'w-2 bg-white/20 hover:bg-white/40'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="h-1 w-24 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full bg-gradient-to-r from-[color:var(--accent-from)] to-[color:var(--accent-to)] transition-[width] duration-100"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((category) => {
            const count =
              category === 'All'
                ? projects.length
                : projects.filter((p) => p.category === category).length;
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-[color:var(--accent-from)] to-[color:var(--accent-to)] text-slate-950 shadow-lg'
                    : 'bg-white/[0.04] text-slate-300 ring-1 ring-white/10 hover:bg-white/[0.08]'
                }`}
              >
                {category} <span className="opacity-75">({count})</span>
              </button>
            );
          })}
        </div>

        {/* 3-Column Project Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="project-card group flex flex-col justify-between rounded-3xl bg-white/[0.04] ring-1 ring-white/10"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0b1224]">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#070b16]/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[color:var(--accent-solid)] ring-1 ring-white/15 backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-code text-xs font-bold text-[color:var(--accent-solid)]">
                      {project.index}
                    </span>
                    <h4 className="text-base font-bold text-slate-100">{project.title}</h4>
                  </div>
                  <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-slate-400">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-white/[0.05] px-2 py-0.5 text-[11px] font-medium text-slate-300 ring-1 ring-white/10"
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="rounded-md bg-white/[0.05] px-2 py-0.5 text-[11px] font-medium text-slate-400">
                        +{project.tech.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/[0.06] px-5 py-3.5 text-xs">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {project.category}
                </span>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-slate-300 transition hover:text-[color:var(--accent-solid)]"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
