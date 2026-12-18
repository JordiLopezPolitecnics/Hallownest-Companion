import React, { useEffect, useState } from 'react';

export type FallbackKind =
  | 'emblem'
  | 'hollowKnightHead'
  | 'lifebloodButterfly'
  | 'grimmHead'
  | 'godseekerHead'
  | 'knightHead'
  | 'crawlid'
  | 'vengefly'
  | 'mossKnight'
  | 'mantisWarrior'
  | 'waywardCompass'
  | 'mothwingCloak'
  | 'quickSlash'
  | 'dreamNail';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackKind: FallbackKind;
  className?: string;
}

function FallbackSvg({ kind }: { kind: FallbackKind }) {
  switch (kind) {
    case 'hollowKnightHead':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-4/5 h-4/5 text-on-surface" aria-hidden="true">
          <path
            d="M17 7 C12 18, 13 28, 19 34 C16 42, 21 53, 32 56 C43 53, 48 42, 45 34 C51 28, 52 18, 47 7 C43 16, 40 21, 36 24 L28 24 C24 21, 21 16, 17 7 Z"
            fill="currentColor"
            fillOpacity="0.92"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path d="M22 19 L17 15 M42 19 L47 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <ellipse cx="25" cy="40" rx="3.4" ry="5.5" fill="#0D0E11" />
          <ellipse cx="39" cy="40" rx="3.4" ry="5.5" fill="#0D0E11" />
        </svg>
      );
    case 'lifebloodButterfly':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-4/5 h-4/5 text-primary" aria-hidden="true">
          <path d="M32 24 C22 10, 10 14, 14 28 C17 36, 26 36, 32 33 C38 36, 47 36, 50 28 C54 14, 42 10, 32 24 Z" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeWidth="1.6" />
          <path d="M32 33 C23 36, 16 46, 22 52 C27 55, 30 46, 32 39 C34 46, 37 55, 42 52 C48 46, 41 36, 32 33 Z" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="32" cy="32" rx="2.4" ry="10" fill="currentColor" />
          <path d="M30 22 C27 16, 24 14, 21 14 M34 22 C37 16, 40 14, 43 14" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'grimmHead':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-4/5 h-4/5 text-on-surface" aria-hidden="true">
          <path d="M16 10 C12 20, 16 28, 21 31 L20 45 L32 54 L44 45 L43 31 C48 28, 52 20, 48 10 C44 19, 39 24, 32 25 C25 24, 20 19, 16 10 Z" fill="currentColor" fillOpacity="0.92" />
          <path d="M24 34 L28 38 L24 41 Z M40 34 L36 38 L40 41 Z" fill="#E63946" />
        </svg>
      );
    case 'godseekerHead':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-4/5 h-4/5 text-primary" aria-hidden="true">
          <path d="M14 14 C12 28, 18 38, 24 42 L25 51 L32 55 L39 51 L40 42 C46 38, 52 28, 50 14 C46 24, 40 28, 32 28 C24 28, 18 24, 14 14 Z" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.6" />
          <path d="M24 24 L32 12 L40 24" stroke="currentColor" strokeWidth="1.5" />
          <path d="M24 38 L29 38 M35 38 L40 38" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'emblem':
    case 'knightHead':
      return (
        <svg viewBox="0 0 64 64" fill="none" className="w-3/4 h-3/4 text-on-surface" aria-hidden="true">
          <path
            d="M19 10 C15 17, 16 24, 18 28 C14 33, 14 44, 21 50 C26 54, 38 54, 43 50 C50 44, 50 33, 46 28 C48 24, 49 17, 45 10 C42 15, 39 18, 36 20 L28 20 C25 18, 22 15, 19 10 Z"
            fill="currentColor"
            fillOpacity="0.92"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <ellipse cx="25" cy="36" rx="3.5" ry="5" fill="#0D0E11" />
          <ellipse cx="39" cy="36" rx="3.5" ry="5" fill="#0D0E11" />
        </svg>
      );
    case 'crawlid':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-3/4 h-3/4 text-on-surface" aria-hidden="true">
          <path d="M10 30 C12 18, 24 14, 35 21 C38 23, 39 28, 38 32 L10 32 Z" fill="currentColor" fillOpacity="0.85" />
          <circle cx="32" cy="25" r="2" fill="#0D0E11" />
          <path d="M14 32 L12 36 M22 32 L21 36 M30 32 L30 36" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'vengefly':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-3/4 h-3/4 text-on-surface" aria-hidden="true">
          <path d="M16 18 C12 10, 20 8, 24 16 C28 8, 36 10, 32 18" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="24" cy="26" rx="10" ry="8" fill="currentColor" fillOpacity="0.85" />
          <circle cx="20" cy="25" r="2.2" fill="#0D0E11" />
          <circle cx="28" cy="25" r="2.2" fill="#0D0E11" />
          <path d="M21 34 L22 38 M27 34 L26 38" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'mossKnight':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-3/4 h-3/4 text-success" aria-hidden="true">
          <path d="M16 16 C16 10, 32 10, 32 16 L34 36 L14 36 Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="21" cy="21" r="1.8" fill="currentColor" />
          <circle cx="27" cy="21" r="1.8" fill="currentColor" />
          <path d="M32 22 L40 16 L36 32 Z" fill="currentColor" fillOpacity="0.55" />
        </svg>
      );
    case 'mantisWarrior':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-3/4 h-3/4 text-on-surface" aria-hidden="true">
          <path d="M20 12 L24 18 L28 12 M18 18 L24 26 L30 18 L26 38 L22 38 Z" stroke="currentColor" strokeWidth="1.6" fill="currentColor" fillOpacity="0.2" />
          <path d="M12 28 L20 24 M36 28 L28 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'waywardCompass':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-3/4 h-3/4 text-primary" aria-hidden="true">
          <circle cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="1.8" />
          <path d="M24 13 L28 24 L24 35 L20 24 Z" fill="currentColor" fillOpacity="0.85" />
          <circle cx="24" cy="24" r="2.5" fill="#0D0E11" />
        </svg>
      );
    case 'mothwingCloak':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-3/4 h-3/4 text-secondary" aria-hidden="true">
          <path d="M24 10 C15 15, 11 26, 13 36 L24 31 L35 36 C37 26, 33 15, 24 10 Z" fill="currentColor" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case 'quickSlash':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-3/4 h-3/4 text-primary" aria-hidden="true">
          <path d="M12 34 L34 12 M18 36 L36 18 M12 26 L26 12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'dreamNail':
      return (
        <svg viewBox="0 0 48 48" fill="none" className="w-3/4 h-3/4 text-tertiary" aria-hidden="true">
          <path d="M14 36 L34 10 L30 24 L36 22 L14 36 Z" fill="currentColor" fillOpacity="0.7" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="32" cy="14" r="3" fill="currentColor" fillOpacity="0.4" />
        </svg>
      );
  }
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  fallbackKind,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-surface-container text-on-surface ${className}`}
      >
        <FallbackSvg kind={fallbackKind} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
