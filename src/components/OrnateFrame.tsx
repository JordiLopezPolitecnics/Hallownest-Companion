import React from 'react';

export const OrnateCornerFlourishes: React.FC = () => (
  <>
    <svg
      className="pointer-events-none fixed top-2 left-2 w-8 h-8 text-on-surface-variant opacity-55 z-0"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path d="M4 34V12C4 6.5 6.5 4 12 4H34" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M9 22C9 13 13 9 22 9" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M12 16C12 13 14 12 16 14C17.5 15.5 15.5 18 13.5 17" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <circle cx="7" cy="7" r="1.4" fill="currentColor" />
    </svg>
    <svg
      className="pointer-events-none fixed top-2 right-2 w-8 h-8 text-on-surface-variant opacity-55 z-0"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path d="M36 34V12C36 6.5 33.5 4 28 4H6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M31 22C31 13 27 9 18 9" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M28 16C28 13 26 12 24 14C22.5 15.5 24.5 18 26.5 17" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <circle cx="33" cy="7" r="1.4" fill="currentColor" />
    </svg>
    <svg
      className="pointer-events-none fixed bottom-2 left-2 w-8 h-8 text-on-surface-variant opacity-55 z-0"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path d="M4 6V28C4 33.5 6.5 36 12 36H34" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M9 18C9 27 13 31 22 31" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M12 24C12 27 14 28 16 26C17.5 24.5 15.5 22 13.5 23" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <circle cx="7" cy="33" r="1.4" fill="currentColor" />
    </svg>
    <svg
      className="pointer-events-none fixed bottom-2 right-2 w-8 h-8 text-on-surface-variant opacity-55 z-0"
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path d="M36 6V28C36 33.5 33.5 36 28 36H6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M31 18C31 27 27 31 18 31" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M28 24C28 27 26 28 24 26C22.5 24.5 24.5 22 26.5 23" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <circle cx="33" cy="33" r="1.4" fill="currentColor" />
    </svg>
  </>
);

export const OrnateDivider: React.FC<{ variant?: 'diamond' | 'footer'; className?: string }> = ({
  variant = 'diamond',
  className = '',
}) => {
  if (variant === 'footer') {
    return (
      <svg
        className={`w-full h-4 text-on-surface-variant opacity-75 ${className}`}
        viewBox="0 0 320 16"
        fill="none"
        aria-hidden="true"
      >
        <path d="M16 8C64 8 106 13 148 8M304 8C256 8 214 13 172 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="160" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.1" />
        <circle cx="122" cy="10" r="1.1" fill="currentColor" />
        <circle cx="198" cy="10" r="1.1" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg
      className={`w-full h-5 text-on-surface-variant opacity-85 ${className}`}
      viewBox="0 0 320 20"
      fill="none"
      aria-hidden="true"
    >
      <path d="M10 10C62 10 104 3 146 10M310 10C258 10 216 3 174 10" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M84 10C102 14 120 14 136 10M236 10C218 14 200 14 184 10" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round" opacity="0.65" />
      <path d="M160 4L166 10L160 16L154 10Z" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="122" cy="7" r="1.3" fill="currentColor" />
      <circle cx="198" cy="7" r="1.3" fill="currentColor" />
    </svg>
  );
};

export const CardCornerTicks: React.FC<{ active?: boolean; allFour?: boolean }> = ({
  active = false,
  allFour = false,
}) => {
  if (allFour) {
    return (
      <>
        <span className="pointer-events-none absolute top-1.5 left-1.5 w-2.5 h-2.5 border-t border-l border-on-surface-variant opacity-55 z-10" aria-hidden="true" />
        <span className="pointer-events-none absolute top-1.5 right-1.5 w-2.5 h-2.5 border-t border-r border-on-surface-variant opacity-55 z-10" aria-hidden="true" />
        <span className="pointer-events-none absolute bottom-1.5 left-1.5 w-2.5 h-2.5 border-b border-l border-on-surface-variant opacity-55 z-10" aria-hidden="true" />
        <span className="pointer-events-none absolute bottom-1.5 right-1.5 w-2.5 h-2.5 border-b border-r border-on-surface-variant opacity-55 z-10" aria-hidden="true" />
      </>
    );
  }

  return (
    <>
      <span
        className={`pointer-events-none absolute top-1.5 left-1.5 ${
          active
            ? 'w-2.5 h-2.5 border-t-2 border-l-2 border-primary opacity-100'
            : 'w-2 h-2 border-t border-l border-on-surface-variant opacity-50'
        }`}
        aria-hidden="true"
      />
      <span
        className={`pointer-events-none absolute bottom-1.5 right-1.5 ${
          active
            ? 'w-2.5 h-2.5 border-b-2 border-r-2 border-primary opacity-100'
            : 'w-2 h-2 border-b border-r border-on-surface-variant opacity-50'
        }`}
        aria-hidden="true"
      />
    </>
  );
};
