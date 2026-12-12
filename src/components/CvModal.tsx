import { Download, Github, Linkedin, Mail, MapPin, Printer, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  if (!open) return null;

  const {
    personal,
    about,
    experiences,
    education,
    certifications,
    projects,
    skillCategories,
  } = PORTFOLIO_DATA;

  return (
    <div
      id="cv-print-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
    >
      <div
        id="cv-print-dialog"
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-[#0b1120] p-6 text-slate-200 shadow-2xl ring-1 ring-white/15 sm:p-8"
      >
        {/* Interactive Modal Header (Hidden when printing) */}
        <div className="screen-only-cv">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <h3 className="text-xl font-extrabold text-white">
                {personal.firstName} {personal.lastName}
              </h3>
              <p className="text-xs font-medium text-[color:var(--accent-solid)]">
                {personal.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href="/Maleesha_Jayasiri_CV.pdf"
                download="Maleesha_Jayasiri_CV.pdf"
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-bold text-white ring-1 ring-white/15 transition hover:bg-white/15"
              >
                <Download className="h-3.5 w-3.5 text-[color:var(--accent-solid)]" />
                <span>Download PDF</span>
              </a>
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

          {/* Contact Strip */}
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-300">
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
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
              linkedin.com/in/maleesha-jayasiri
            </a>
            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Github className="h-3.5 w-3.5 text-[color:var(--accent-solid)]" />
              github.com/MaleeshaJayasiri111
            </a>
          </div>

          {/* Summary */}
          <div className="mt-5">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[color:var(--accent-solid)]">
              Professional Summary
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
              {about.bio}
            </p>
          </div>

          {/* Complete Technical Skills Matrix */}
          <div className="mt-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[color:var(--accent-solid)]">
              Technical Skills &amp; Languages
            </h4>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {skillCategories.map((cat) => (
                <div
                  key={cat.id}
                  className="rounded-2xl bg-white/[0.03] p-3.5 ring-1 ring-white/10"
                >
                  <div className="text-xs font-bold text-white">{cat.label}</div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {cat.skills.map((s) => (
                      <span
                        key={s.name}
                        className="rounded-md bg-white/[0.06] px-2 py-0.5 text-[11px] text-slate-200 ring-1 ring-white/10"
                      >
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="mt-6">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[color:var(--accent-solid)]">
              Experience
            </h4>
            <div className="mt-3 space-y-3">
              {experiences.map((exp) => (
                <div
                  key={exp.company}
                  className="rounded-2xl bg-white/[0.03] p-4 ring-1 ring-white/10"
                >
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

          {/* Education, Certifications & Projects */}
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-[color:var(--accent-solid)]">
                Education &amp; Certifications
              </h4>
              <div className="mt-2 space-y-2">
                {education.map((edu) => (
                  <div
                    key={edu.title}
                    className="rounded-xl bg-white/[0.03] p-3 ring-1 ring-white/10"
                  >
                    <div className="text-xs font-bold text-white">{edu.title}</div>
                    <div className="text-[11px] text-slate-400">{edu.institution}</div>
                    <div className="text-[11px] text-slate-500">{edu.period}</div>
                  </div>
                ))}
                {certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="rounded-xl bg-white/[0.03] p-3 ring-1 ring-white/10"
                  >
                    <div className="text-xs font-bold text-white">{cert.title}</div>
                    <div className="text-[11px] text-slate-400">
                      {cert.issuer} · {cert.year}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-[color:var(--accent-solid)]">
                Projects
              </h4>
              <div className="mt-2 space-y-2">
                {projects.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-xl bg-white/[0.03] p-3 ring-1 ring-white/10"
                  >
                    <div className="text-xs font-bold text-white">{p.title}</div>
                    <div className="mt-1 text-[11px] text-slate-400">
                      {p.tech.join(' · ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated Clean A4 Black-on-White Print Sheet (up to 2 spacious pages) */}
        <div className="print-only-cv hidden text-[9.8pt] leading-[1.42] text-slate-900">
          <div className="border-b-2 border-[#0f294a] pb-2.5 text-center">
            <h1 className="text-[20pt] font-extrabold tracking-wide text-[#0f294a]">
              MALEESHA JAYASIRI
            </h1>
            <p className="text-[10.4pt] font-semibold text-slate-700">
              {personal.subtitle}
            </p>
            <p className="mt-1 text-[9.2pt] text-slate-700">
              {personal.email} &nbsp;|&nbsp; linkedin.com/in/maleesha-jayasiri &nbsp;|&nbsp;{' '}
              {personal.location} &nbsp;|&nbsp; github.com/MaleeshaJayasiri111
            </p>
          </div>

          <div className="mt-3">
            <h2 className="border-b-[1.5px] border-[#0f294a] pb-0.5 text-[10.2pt] font-bold uppercase tracking-wider text-[#0f294a]">
              Summary
            </h2>
            <p className="mt-1.5 text-[9.6pt] text-slate-800">{about.bio}</p>
          </div>

          <div className="mt-3.5">
            <h2 className="border-b-[1.5px] border-[#0f294a] pb-0.5 text-[10.2pt] font-bold uppercase tracking-wider text-[#0f294a]">
              Professional Experience
            </h2>
            <div className="mt-1.5 space-y-2.5">
              {experiences.map((exp) => (
                <div key={exp.company} className="break-inside-avoid">
                  <div className="flex justify-between text-[9.8pt] font-bold text-slate-900">
                    <span>
                      {exp.role} | {exp.company}
                    </span>
                    <span className="text-[9.2pt] font-semibold text-slate-700">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[9.3pt] text-slate-800">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3.5">
            <h2 className="border-b-[1.5px] border-[#0f294a] pb-0.5 text-[10.2pt] font-bold uppercase tracking-wider text-[#0f294a]">
              Education
            </h2>
            <div className="mt-1.5 space-y-1.5 text-[9.4pt] text-slate-800">
              {education.map((edu) => (
                <div key={edu.title} className="break-inside-avoid">
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>{edu.title}</span>
                    <span className="font-semibold text-slate-700">{edu.period}</span>
                  </div>
                  <div className="text-slate-700">{edu.institution}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3.5">
            <h2 className="border-b-[1.5px] border-[#0f294a] pb-0.5 text-[10.2pt] font-bold uppercase tracking-wider text-[#0f294a]">
              Projects
            </h2>
            <div className="mt-1.5 space-y-2">
              {projects.map((p) => (
                <div key={p.id} className="break-inside-avoid">
                  <div className="text-[9.6pt] font-bold text-slate-900">
                    {p.title} | {p.tech.join(', ')}
                  </div>
                  <p className="mt-0.5 text-[9.2pt] text-slate-800">{p.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3.5 break-inside-avoid">
            <h2 className="border-b-[1.5px] border-[#0f294a] pb-0.5 text-[10.2pt] font-bold uppercase tracking-wider text-[#0f294a]">
              Skills
            </h2>
            <div className="mt-1.5 grid grid-cols-2 gap-4 text-[9.2pt] text-slate-800">
              <div className="space-y-1">
                <div className="font-bold uppercase text-[#0f294a]">Technical Skills</div>
                {skillCategories.map((cat) => (
                  <p key={cat.id}>
                    <strong>{cat.label}:</strong> {cat.skills.map((s) => s.name).join(', ')}
                  </p>
                ))}
              </div>
              <div>
                <div className="font-bold uppercase text-[#0f294a]">Soft Skills</div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4">
                  {about.softSkills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-3.5 break-inside-avoid">
            <h2 className="border-b-[1.5px] border-[#0f294a] pb-0.5 text-[10.2pt] font-bold uppercase tracking-wider text-[#0f294a]">
              Certifications &amp; Leadership
            </h2>
            <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-[9.2pt] text-slate-800">
              {certifications.map((cert) => (
                <li key={cert.title}>
                  <strong>{cert.title}</strong> — {cert.issuer} ({cert.year})
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
