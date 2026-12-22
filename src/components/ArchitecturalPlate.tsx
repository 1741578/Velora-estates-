import React from 'react';

interface ArchitecturalPlateProps {
  variant: 'manor-elevation' | 'about-monograph';
  className?: string;
}

export const ArchitecturalPlate: React.FC<ArchitecturalPlateProps> = ({
  variant,
  className = '',
}) => {
  if (variant === 'manor-elevation') {
    return (
      <div
        className={`relative flex flex-col justify-between bg-[#1C1B19] text-[#FAF8F4] p-7 overflow-hidden ${className}`}
        role="img"
        aria-label="Architectural elevation line drawing for The Limestone Manor concept estate"
      >
        <div className="flex items-center justify-between text-[11px] tracking-[0.14em] uppercase text-[#C6A975]">
          <span>Elevation Study</span>
          <span className="tabular-nums">Scale 1 : 100</span>
        </div>

        <svg
          viewBox="0 0 480 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto my-4"
        >
          {/* Baseline horizon */}
          <line x1="20" y1="200" x2="460" y2="200" stroke="#C6A975" strokeWidth="1" strokeOpacity="0.65" />
          <line x1="36" y1="208" x2="444" y2="208" stroke="#FAF8F4" strokeWidth="0.6" strokeOpacity="0.25" />

          {/* Left garden wing */}
          <rect x="52" y="132" width="110" height="68" stroke="#FAF8F4" strokeWidth="1" strokeOpacity="0.7" />
          <line x1="44" y1="132" x2="170" y2="132" stroke="#C6A975" strokeWidth="1.4" />
          <rect x="68" y="146" width="32" height="54" stroke="#FAF8F4" strokeWidth="0.75" strokeOpacity="0.45" />
          <rect x="114" y="146" width="32" height="54" stroke="#FAF8F4" strokeWidth="0.75" strokeOpacity="0.45" />

          {/* Central double-height limestone mass */}
          <rect x="162" y="72" width="156" height="128" stroke="#FAF8F4" strokeWidth="1.2" strokeOpacity="0.9" />
          <line x1="150" y1="72" x2="330" y2="72" stroke="#C6A975" strokeWidth="1.6" />
          <line x1="162" y1="132" x2="318" y2="132" stroke="#FAF8F4" strokeWidth="0.65" strokeOpacity="0.35" />

          {/* Recessed colonnade */}
          <rect x="184" y="88" width="112" height="112" stroke="#C6A975" strokeWidth="0.8" strokeOpacity="0.7" />
          <line x1="212" y1="88" x2="212" y2="200" stroke="#FAF8F4" strokeWidth="0.75" strokeOpacity="0.5" />
          <line x1="240" y1="88" x2="240" y2="200" stroke="#FAF8F4" strokeWidth="0.75" strokeOpacity="0.5" />
          <line x1="268" y1="88" x2="268" y2="200" stroke="#FAF8F4" strokeWidth="0.75" strokeOpacity="0.5" />

          {/* Right courtyard pavilion */}
          <rect x="318" y="114" width="110" height="86" stroke="#FAF8F4" strokeWidth="1" strokeOpacity="0.75" />
          <line x1="312" y1="114" x2="438" y2="114" stroke="#C6A975" strokeWidth="1.4" />
          <rect x="336" y="132" width="74" height="68" stroke="#FAF8F4" strokeWidth="0.75" strokeOpacity="0.45" />
          <line x1="360" y1="132" x2="360" y2="200" stroke="#FAF8F4" strokeWidth="0.5" strokeOpacity="0.3" />
          <line x1="386" y1="132" x2="386" y2="200" stroke="#FAF8F4" strokeWidth="0.5" strokeOpacity="0.3" />

          {/* Architectural vertical dimension guides */}
          <line x1="240" y1="34" x2="240" y2="66" stroke="#C6A975" strokeWidth="0.6" strokeDasharray="3 3" />
          <circle cx="240" cy="34" r="2.5" stroke="#C6A975" strokeWidth="0.8" />
          <line x1="52" y1="48" x2="428" y2="48" stroke="#FAF8F4" strokeWidth="0.5" strokeOpacity="0.2" strokeDasharray="2 4" />
        </svg>

        <div className="flex items-center justify-between text-[11px] text-[#D9CEBC]">
          <span>Concept Drawing · Manikonda</span>
          <span>North–East Axis</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col justify-between bg-[#1C1B19] text-[#FAF8F4] p-8 md:p-10 min-h-[380px] ${className}`}
      role="img"
      aria-label="Minimalist architectural floor plan monograph representing Velora Estates design sensibility"
    >
      <div className="flex items-center justify-between border-b border-[#FAF8F4]/15 pb-4 text-xs tracking-[0.14em] uppercase text-[#C6A975]">
        <span>Spatial Philosophy</span>
        <span>Hyderabad · India</span>
      </div>

      <svg
        viewBox="0 0 420 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto my-6"
      >
        {/* Outer estate wall */}
        <rect x="24" y="24" width="372" height="212" stroke="#FAF8F4" strokeWidth="1" strokeOpacity="0.3" />
        {/* Primary courtyard axis */}
        <rect x="52" y="52" width="144" height="156" stroke="#C6A975" strokeWidth="1.2" />
        <rect x="82" y="88" width="84" height="84" stroke="#FAF8F4" strokeWidth="0.7" strokeOpacity="0.55" />
        {/* Water court diagonals */}
        <line x1="82" y1="88" x2="166" y2="172" stroke="#C6A975" strokeWidth="0.5" strokeOpacity="0.4" />
        <line x1="166" y1="88" x2="82" y2="172" stroke="#C6A975" strokeWidth="0.5" strokeOpacity="0.4" />

        {/* Living pavilion */}
        <rect x="220" y="52" width="148" height="72" stroke="#FAF8F4" strokeWidth="1" strokeOpacity="0.85" />
        <line x1="220" y1="88" x2="368" y2="88" stroke="#FAF8F4" strokeWidth="0.5" strokeOpacity="0.25" strokeDasharray="4 4" />

        {/* Private sanctuary wing */}
        <rect x="220" y="140" width="68" height="68" stroke="#FAF8F4" strokeWidth="0.85" strokeOpacity="0.7" />
        <rect x="300" y="140" width="68" height="68" stroke="#FAF8F4" strokeWidth="0.85" strokeOpacity="0.7" />

        {/* Connecting gallery */}
        <line x1="196" y1="88" x2="220" y2="88" stroke="#C6A975" strokeWidth="1" />
        <line x1="196" y1="172" x2="220" y2="172" stroke="#C6A975" strokeWidth="1" />

        {/* Compass rose */}
        <circle cx="364" cy="40" r="8" stroke="#C6A975" strokeWidth="0.7" strokeOpacity="0.7" />
        <line x1="364" y1="28" x2="364" y2="52" stroke="#C6A975" strokeWidth="0.7" strokeOpacity="0.7" />
        <line x1="352" y1="40" x2="376" y2="40" stroke="#C6A975" strokeWidth="0.7" strokeOpacity="0.7" />
      </svg>

      <div className="border-t border-[#FAF8F4]/15 pt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#D9CEBC]">
        <span className="font-serif italic text-base text-[#FAF8F4]">
          Architecture, proportion, and quiet permanence.
        </span>
        <span className="tracking-[0.12em] uppercase text-[11px] text-[#C6A975]">
          Advisory Monograph
        </span>
      </div>
    </div>
  );
};
