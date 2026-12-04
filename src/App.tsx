import { useEffect, useState } from 'react';
import type { ThemeName } from './data/portfolioData';
import { ParticleCanvas } from './components/ParticleCanvas';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Services } from './components/Services';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { PixelMascot } from './components/PixelMascot';
import { CvModal } from './components/CvModal';

const THEMES: ThemeName[] = [
  'theme-ocean',
  'theme-emerald',
  'theme-purple',
  'theme-sunset',
];

export function App() {
  const [themeIndex, setThemeIndex] = useState(0);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const currentTheme = THEMES[themeIndex];

  useEffect(() => {
    document.body.classList.remove(...THEMES);
    document.body.classList.add(currentTheme);
  }, [currentTheme]);

  const cycleTheme = () => {
    setThemeIndex((prev) => (prev + 1) % THEMES.length);
  };

  return (
    <div className="bg-grid-pattern relative min-h-screen">
      <div className="no-print">
        <ParticleCanvas theme={currentTheme} />
        <Navbar theme={currentTheme} onCycleTheme={cycleTheme} />

        <main className="relative z-10">
          <Hero onOpenCvModal={() => setCvModalOpen(true)} />
          <About />
          <Skills />
          <Services />
          <Projects />
          <Experience onOpenCvModal={() => setCvModalOpen(true)} />
          <Contact onOpenCvModal={() => setCvModalOpen(true)} />
        </main>

        <PixelMascot />
      </div>

      <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  );
}

export default App;
