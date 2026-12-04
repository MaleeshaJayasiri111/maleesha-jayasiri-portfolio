import { useState } from 'react';
import { Code2, Database, Layers, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_DATA, type SkillCategory } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

function getCategoryIcon(id: SkillCategory['id']) {
  switch (id) {
    case 'languages':
      return <Code2 className="h-5 w-5" />;
    case 'frameworks':
      return <Layers className="h-5 w-5" />;
    case 'databases':
      return <Database className="h-5 w-5" />;
    case 'devops_qa':
      return <ShieldCheck className="h-5 w-5" />;
  }
}

export function Skills() {
  const [activeId, setActiveId] = useState<SkillCategory['id']>('languages');
  const activeCategory =
    PORTFOLIO_DATA.skillCategories.find((c) => c.id === activeId) ??
    PORTFOLIO_DATA.skillCategories[0];

  const avgProficiency = Math.round(
    activeCategory.skills.reduce((sum, item) => sum + item.level, 0) /
      activeCategory.skills.length
  );

  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader eyebrow="Technologies I work with" title="Skills" />

        {/* 4-Tab Switcher */}
        <div className="grid grid-cols-2 gap-2 rounded-2xl bg-white/[0.04] p-2 ring-1 ring-white/10 sm:grid-cols-4">
          {PORTFOLIO_DATA.skillCategories.map((category) => {
            const isActive = category.id === activeId;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveId(category.id)}
                className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all sm:text-sm ${
                  isActive
                    ? 'bg-white/[0.09] text-white ring-1 ring-[color:var(--accent-from)]/60 shadow-lg'
                    : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
                }`}
              >
                <span className={isActive ? 'text-[color:var(--accent-solid)]' : 'text-slate-500'}>
                  {getCategoryIcon(category.id)}
                </span>
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* 2-Column Skills Panel */}
        <div
          key={activeCategory.id}
          className="animate-fade-slide mt-6 grid gap-6 lg:grid-cols-[260px_1fr]"
        >
          {/* Left Summary Card */}
          <div className="flex flex-col justify-between rounded-3xl bg-white/[0.04] p-6 ring-1 ring-[color:var(--accent-from)]/30">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[color:var(--accent-from)] to-[color:var(--accent-to)] text-slate-950 shadow-lg">
                {getCategoryIcon(activeCategory.id)}
              </div>
              <h3 className="mt-5 text-xl font-extrabold text-slate-100">
                {activeCategory.label}
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                {activeCategory.skills.length} technologies
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-400">
                {activeCategory.description}
              </p>
            </div>

            <div className="mt-8 border-t border-white/10 pt-5">
              <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Avg. Proficiency
              </div>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="bg-gradient-to-r from-[color:var(--accent-from)] to-[color:var(--accent-to)] bg-clip-text text-4xl font-black text-transparent">
                  {avgProficiency}
                </span>
                <span className="text-sm font-bold text-[color:var(--accent-solid)]">%</span>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[color:var(--accent-from)] to-[color:var(--accent-to)] transition-all duration-700"
                  style={{ width: `${avgProficiency}%` }}
                />
              </div>
            </div>
          </div>

          {/* Right Skill Progress Cards */}
          <div className="grid gap-4 rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10 sm:grid-cols-2">
            {activeCategory.skills.map((skill) => (
              <div
                key={skill.name}
                className="rounded-2xl bg-white/[0.03] p-4 ring-1 ring-white/[0.06] transition-all hover:bg-white/[0.06] hover:ring-white/15"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.06] text-base">
                      {skill.badge}
                    </span>
                    <span className="text-sm font-semibold text-slate-100">
                      {skill.name}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-[color:var(--accent-solid)]">
                    {skill.level}%
                  </span>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[color:var(--accent-from)] to-[color:var(--accent-to)] transition-all duration-700"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
