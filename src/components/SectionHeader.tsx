interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ eyebrow, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-12 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-100 sm:text-4xl">
        {title}
      </h2>
      <div className="mt-3 flex justify-center">
        <svg
          width="116"
          height="14"
          viewBox="0 0 116 14"
          fill="none"
          aria-hidden="true"
          className="overflow-visible"
        >
          <defs>
            <linearGradient id="waveGrad" x1="0" y1="0" x2="116" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--accent-from)" />
              <stop offset="100%" stopColor="var(--accent-to)" />
            </linearGradient>
          </defs>
          <path
            d="M4 9C24 2 44 13 64 7C84 1 98 11 112 5"
            stroke="url(#waveGrad)"
            strokeWidth="2.8"
            strokeLinecap="round"
            className="signature-wave drop-shadow-[0_0_8px_var(--accent-from)]"
          />
        </svg>
      </div>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-400">
          {subtitle}
        </p>
      )}
    </div>
  );
}
