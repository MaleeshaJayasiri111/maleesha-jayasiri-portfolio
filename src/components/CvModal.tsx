import { Printer, X, Mail, Linkedin, Github, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  if (!open) return null;

  const { personal, about, experiences, education, projects } = PORTFOLIO_DATA;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-[#0b1120] p-6 text-slate-200 shadow-2xl ring-1 ring-white/15 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <h3 className="text-xl font-extrabold text-white">
              {personal.firstName} {personal.lastName}
            </h3>
            <p className="text-xs font-medium text-[color:var(--accent-solid)]">
              {personal.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-[color:var(--accent-from)] to-[color:var(--accent-to)] px-3.5 py-2 text-xs font-bold text-slate-950"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-white/10 text-slate-200 hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Contact Strip (Email, Location, LinkedIn, GitHub — no mobile number) */}
        <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-300">
          <a href={`mailto:${personal.email}`} className="inline-flex items-center gap-1.5 hover:text-white">
            <Mail className="h-3.5 w-3.5 text-[color:var(--accent-solid)]" />
            {personal.email}
          </a>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[color:var(--accent-solid)]" />
            {personal.location}
          </span>
          <a
            href={personal.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white"
          >
            <Linkedin className="h-3.5 w-3.5 text-[color:var(--accent-solid)]" />
            LinkedIn
          </a>
          <a
            href={personal.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white"
          >
            <Github className="h-3.5 w-3.5 text-[color:var(--accent-solid)]" />
            GitHub
          </a>
        </div>

        {/* Summary */}
        <div className="mt-5">
          <h4 className="text-xs font-bold uppercase tracking-widest text-[color:var(--accent-solid)]">
            Summary
          </h4>
          <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
            {about.bio}
          </p>
        </div>

        {/* Experience */}
        <div className="mt-6">
          <h4 className="text-xs font-bold uppercase tracking-widest text-[color:var(--accent-solid)]">
            Experience
          </h4>
          <div className="mt-3 space-y-4">
            {experiences.map((exp) => (
              <div key={exp.company} className="rounded-2xl bg-white/[0.03] p-4 ring-1 ring-white/10">
                <div className="flex flex-wrap justify-between gap-2">
                  <div className="text-sm font-bold text-white">{exp.role}</div>
                  <div className="text-xs text-slate-400">{exp.period}</div>
                </div>
                <div className="text-xs font-semibold text-cyan-300">{exp.company}</div>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-300">
                  {exp.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Projects */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[color:var(--accent-solid)]">
              Education
            </h4>
            <div className="mt-2 space-y-2.5">
              {education.map((edu) => (
                <div key={edu.title} className="rounded-xl bg-white/[0.03] p-3 ring-1 ring-white/10">
                  <div className="text-xs font-bold text-white">{edu.title}</div>
                  <div className="text-[11px] text-slate-400">{edu.institution}</div>
                  <div className="text-[11px] text-slate-500">{edu.period}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[color:var(--accent-solid)]">
              Key Projects
            </h4>
            <div className="mt-2 space-y-2.5">
              {projects.slice(0, 4).map((p) => (
                <div key={p.id} className="rounded-xl bg-white/[0.03] p-3 ring-1 ring-white/10">
                  <div className="text-xs font-bold text-white">{p.title}</div>
                  <div className="mt-1 text-[11px] text-slate-400">{p.tech.join(' · ')}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
