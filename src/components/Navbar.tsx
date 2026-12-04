import { useState, useEffect } from 'react';
import { Menu, X, Moon, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA, type ThemeName } from '../data/portfolioData';

interface NavbarProps {
  theme: ThemeName;
  onCycleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

const THEME_LABELS: Record<ThemeName, string> = {
  'theme-ocean': 'Ocean',
  'theme-emerald': 'Emerald',
  'theme-purple': 'Purple',
  'theme-sunset': 'Sunset',
};

export function Navbar({ theme, onCycleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 transition-all duration-500 sm:px-6">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 transition-all duration-500 ${
          scrolled
            ? 'rounded-2xl bg-[#070b16]/90 shadow-2xl ring-1 ring-white/10 backdrop-blur-2xl'
            : 'rounded-2xl bg-transparent'
        }`}
      >
        {/* Monogram */}
        <a
          href="#home"
          className="bg-gradient-to-r from-[color:var(--accent-from)] to-[color:var(--accent-to)] bg-clip-text text-xl font-black tracking-tight text-transparent transition-transform hover:scale-105"
          aria-label="Maleesha Jayasiri Home"
        >
          {PORTFOLIO_DATA.personal.monogram}
        </a>

        {/* Center floating dark pill nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full bg-white/[0.04] px-2 py-1.5 ring-1 ring-white/10 backdrop-blur-xl md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-300 transition-all hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onCycleTheme}
            aria-label="Change color theme"
            title={`Theme: ${THEME_LABELS[theme]} (click to switch)`}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/[0.05] text-slate-300 ring-1 ring-white/10 transition-all hover:bg-white/10 hover:text-[color:var(--accent-solid)]"
          >
            <Moon className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onCycleTheme}
            className="hidden cursor-pointer items-center gap-1.5 rounded-full bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-slate-300 ring-1 ring-white/10 transition-all hover:bg-white/10 hover:text-white sm:flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-[color:var(--accent-solid)]" />
            <span>{THEME_LABELS[theme]}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.05] text-slate-200 ring-1 ring-white/10 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl bg-[#070b16]/95 p-4 ring-1 ring-white/10 backdrop-blur-2xl md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-white/8"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
