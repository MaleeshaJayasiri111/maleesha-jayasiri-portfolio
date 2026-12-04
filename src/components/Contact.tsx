import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  FileText,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

interface ContactProps {
  onOpenCvModal: () => void;
}

type SubmitState = 'idle' | 'sending' | 'sent' | 'error';

export function Contact({ onOpenCvModal }: ContactProps) {
  const { personal } = PORTFOLIO_DATA;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<SubmitState>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setStatus('sending');
    setStatusMessage('');

    try {
      const useWeb3Forms = Boolean(personal.web3formsAccessKey);
      const endpoint = useWeb3Forms
        ? 'https://api.web3forms.com/submit'
        : `https://formsubmit.co/ajax/${personal.email}`;

      const payload = useWeb3Forms
        ? {
            access_key: personal.web3formsAccessKey,
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim() || `Portfolio Inquiry from ${name.trim()}`,
            message: message.trim(),
          }
        : {
            name: name.trim(),
            email: email.trim(),
            _subject: subject.trim() || `Portfolio Inquiry from ${name.trim()}`,
            message: message.trim(),
            _template: 'table',
            _captcha: 'false',
          };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || (data && data.success === false)) {
        throw new Error(data?.message || 'Unable to send email directly right now.');
      }

      setStatus('sent');
      setStatusMessage(
        `Your message was sent directly to ${personal.email}. Thank you for reaching out!`
      );
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setStatus('error');
      setStatusMessage(
        err instanceof Error
          ? `${err.message} You can also email me directly using the button below.`
          : 'Could not reach the mail service. Please use the direct email link below.'
      );
    }
  };

  const mailtoFallback = `mailto:${personal.email}?subject=${encodeURIComponent(
    subject || `Portfolio Inquiry from ${name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\n${message}`
  )}`;

  const quickCards = [
    {
      label: 'EMAIL',
      value: personal.email,
      href: `mailto:${personal.email}`,
      icon: <Mail className="h-4 w-4 text-[color:var(--accent-solid)]" />,
      external: false,
    },
    {
      label: 'LINKEDIN',
      value: 'Connect with me',
      href: personal.linkedinUrl,
      icon: <Linkedin className="h-4 w-4 text-[color:var(--accent-solid)]" />,
      external: true,
    },
    {
      label: 'GITHUB',
      value: 'Check my work',
      href: personal.githubUrl,
      icon: <Github className="h-4 w-4 text-[color:var(--accent-solid)]" />,
      external: true,
    },
  ];

  return (
    <section id="contact" className="relative pt-28 pb-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          eyebrow="Let's connect"
          title="Get In Touch"
          subtitle="Have an internship, graduate opportunity, QA/FinTech collaboration, or just want to say hi? Send me a direct email below — it goes straight to my inbox."
        />

        {/* Top 3 Quick-Contact Cards (Email, LinkedIn, GitHub — no mobile number) */}
        <div className="grid gap-4 sm:grid-cols-3">
          {quickCards.map((card) => (
            <a
              key={card.label}
              href={card.href}
              target={card.external ? '_blank' : undefined}
              rel={card.external ? 'noopener noreferrer' : undefined}
              className="group flex items-center justify-between rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/10 transition-all hover:bg-white/[0.08] hover:ring-[color:var(--accent-from)]/50"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] ring-1 ring-white/10 transition-transform group-hover:scale-110">
                  {card.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-bold tracking-widest text-slate-500">
                    {card.label}
                  </div>
                  <div className="truncate text-xs font-semibold text-slate-100 sm:text-sm">
                    {card.value}
                  </div>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-[color:var(--accent-solid)]" />
            </a>
          ))}
        </div>

        {/* Lower Contact Form + Sidebar */}
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_340px]">
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[11px] font-bold uppercase tracking-widest text-slate-400"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-2 w-full rounded-xl bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 ring-1 ring-white/10 outline-none transition focus:ring-[color:var(--accent-from)]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] font-bold uppercase tracking-widest text-slate-400"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-2 w-full rounded-xl bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 ring-1 ring-white/10 outline-none transition focus:ring-[color:var(--accent-from)]"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="block text-[11px] font-bold uppercase tracking-widest text-slate-400"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="QA / Software Engineering Opportunity / Collaboration"
                className="mt-2 w-full rounded-xl bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 ring-1 ring-white/10 outline-none transition focus:ring-[color:var(--accent-from)]"
              />
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="block text-[11px] font-bold uppercase tracking-widest text-slate-400"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here..."
                className="mt-2 w-full resize-none rounded-xl bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 ring-1 ring-white/10 outline-none transition focus:ring-[color:var(--accent-from)]"
              />
            </div>

            {status === 'sent' && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-emerald-500/15 p-3.5 text-xs text-emerald-200 ring-1 ring-emerald-500/30">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{statusMessage}</span>
              </div>
            )}

            {status === 'error' && (
              <div className="mt-4 space-y-2 rounded-xl bg-rose-500/15 p-3.5 text-xs text-rose-200 ring-1 ring-rose-500/30">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span>{statusMessage}</span>
                </div>
                <a
                  href={mailtoFallback}
                  className="inline-flex items-center gap-1.5 font-bold text-white underline"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Open in Email App Instead</span>
                </a>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="group mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[color:var(--accent-from)] to-[color:var(--accent-to)] px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg transition-all hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === 'sending' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Sending Direct Email...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  <span>Send Message</span>
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>

          {/* Right Status & Profiles Card */}
          <div className="flex flex-col gap-4">
            <div className="rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-widest text-emerald-400">
                <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" />
                <span>AVAILABLE FOR WORK</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Open to internships &amp; entry-level roles in Software Quality Assurance, Banking IT &amp; FinTech Systems, Full-Stack Development, and DevOps.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-[color:var(--accent-solid)]" />
                <span>{personal.location}</span>
              </div>
            </div>

            <div className="rounded-3xl bg-white/[0.04] p-6 ring-1 ring-white/10">
              <div className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                Find me on
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <a
                  href={personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-white/[0.04] px-3 py-3 text-xs font-semibold text-slate-200 ring-1 ring-white/10 transition hover:bg-[#0A66C2]/20 hover:text-white hover:ring-[#0A66C2]/50"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-white/[0.04] px-3 py-3 text-xs font-semibold text-slate-200 ring-1 ring-white/10 transition hover:bg-white/15 hover:text-white"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={`mailto:${personal.email}`}
                  className="col-span-2 flex items-center justify-center gap-2 rounded-xl bg-white/[0.04] px-3 py-3 text-xs font-semibold text-slate-200 ring-1 ring-white/10 transition hover:bg-cyan-500/20 hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                  <span>{personal.email}</span>
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenCvModal}
              className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl bg-white/[0.05] px-5 py-3.5 text-sm font-bold text-slate-100 ring-1 ring-white/10 transition hover:bg-white/10"
            >
              <FileText className="h-4 w-4 text-[color:var(--accent-solid)]" />
              <span>View / Print Resume</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
