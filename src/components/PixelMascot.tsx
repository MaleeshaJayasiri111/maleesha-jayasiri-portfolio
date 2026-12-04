import { useState } from 'react';

export function PixelMascot() {
  const [dodged, setDodged] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setDodged((prev) => !prev)}
      title="Boop! Click me"
      aria-label="Interactive pixel mascot"
      style={{
        transform: dodged ? 'translate(-60px, -6px)' : 'translate(0px, 0px)',
        imageRendering: 'pixelated',
      }}
      className="fixed right-6 bottom-6 z-50 cursor-pointer transition-transform duration-300 ease-out hover:scale-110 sm:right-10 sm:bottom-10"
    >
      <svg
        width="44"
        height="44"
        viewBox="0 0 16 16"
        className="drop-shadow-[0_0_10px_rgba(124,58,237,0.9)]"
      >
        <rect x="4" y="2" width="8" height="2" fill="#7c3aed" />
        <rect x="3" y="4" width="10" height="7" fill="#7c3aed" />
        <rect x="2" y="5" width="1" height="4" fill="#a78bfa" />
        <rect x="13" y="5" width="1" height="4" fill="#a78bfa" />
        <rect x="5" y="6" width="2" height="2" fill="#f8fafc" />
        <rect x="9" y="6" width="2" height="2" fill="#f8fafc" />
        <rect x="4" y="11" width="2" height="3" fill="#6d28d9" />
        <rect x="10" y="11" width="2" height="3" fill="#6d28d9" />
      </svg>
    </button>
  );
}
