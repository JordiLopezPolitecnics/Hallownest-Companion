import React from 'react';

export type HkIconId =
  | 'main-guide'
  | 'main-map'
  | 'main-tracker'
  | 'main-settings'
  | 'sound-on'
  | 'sound-off'
  | 'pointer-right'
  | 'pointer-left'
  | 'guide-bestiary'
  | 'guide-areas'
  | 'guide-items'
  | 'guide-quests'
  | 'area-dirtmouth'
  | 'area-crossroads'
  | 'area-greenpath'
  | 'area-fungal'
  | 'area-city'
  | 'area-abyss'
  | 'quest-bretta'
  | 'quest-flower'
  | 'quest-grimm'
  | 'quest-hunter'
  | 'quest-seer'
  | 'quest-done'
  | 'theme-void'
  | 'theme-lifeblood'
  | 'theme-grimm'
  | 'theme-godhome'
  | 'notch-check';

interface HollowKnightIconProps {
  name: HkIconId;
  className?: string;
  accentColor?: string;
}

interface HollowIconBadgeProps {
  name: HkIconId;
  size?: 'sm' | 'md' | 'lg';
  accentColor?: string;
  completed?: boolean;
  className?: string;
}

const INK = '#08090C';
const BONE_LIGHT = '#F5EFE6';
const BONE_MID = '#D8CFC2';
const BONE_SHADOW = '#9E9588';

export const HollowIconBadge: React.FC<HollowIconBadgeProps> = ({
  name,
  size = 'md',
  accentColor,
  className = '',
}) => {
  const frameSize =
    size === 'lg'
      ? 'w-12 h-12'
      : size === 'sm'
      ? 'w-10 h-10'
      : 'w-11 h-11';
  const iconSize =
    size === 'lg'
      ? 'w-11 h-11'
      : size === 'sm'
      ? 'w-9 h-9'
      : 'w-10 h-10';

  return (
    <div
      className={`relative ${frameSize} flex items-center justify-center shrink-0 ${className}`}
      aria-hidden="true"
    >
      <HollowKnightIcon
        name={name}
        accentColor={accentColor}
        className={`${iconSize} drop-shadow-[0_3px_6px_rgba(0,0,0,0.65)]`}
      />
    </div>
  );
};

export const HollowKnightIcon: React.FC<HollowKnightIconProps> = ({
  name,
  className = 'w-6 h-6',
  accentColor,
}) => {
  const accent = accentColor ?? 'var(--hk-primary)';

  switch (name) {
    /* ==================== MAIN SCREEN ==================== */
    case 'main-guide':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          {/* Feathered Quill behind Journal */}
          <path
            d="M27 5 C33 6, 36 10, 32 16 C29 20, 25 22, 22 23 L26 9 Z"
            fill={BONE_MID}
            stroke={INK}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M21 26 L28 11" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
          {/* Hunter's Journal Hardcover */}
          <path
            d="M9 9 C9 7.2, 10.6 6, 12.8 6 H28 V32 H12.8 C10.6 32, 9 33.2, 9 35 V9 Z"
            fill="#2B2420"
            stroke={INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Pages bottom edge */}
          <path
            d="M9.5 31.5 C9.5 29.8, 11 29, 13 29 H28.5 V34 H13 C11 34, 9.5 33.2, 9.5 31.5 Z"
            fill={BONE_LIGHT}
            stroke={INK}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Carved Bone Bug Clasp on Cover */}
          <path
            d="M16 13 C18 11, 21 11, 23 13 C24.5 16, 23.5 21, 19.5 23.5 C15.5 21, 14.5 16, 16 13 Z"
            fill={BONE_LIGHT}
            stroke={INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M16.2 13 C15 10.5, 13.5 9.5, 12.5 10" stroke={BONE_LIGHT} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M22.8 13 C24 10.5, 25.5 9.5, 26.5 10" stroke={BONE_LIGHT} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="17.8" cy="17" r="1.2" fill={accent} />
          <circle cx="21.2" cy="17" r="1.2" fill={accent} />
        </svg>
      );

    case 'main-map':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          {/* Cornifer's Unrolled Parchment Map */}
          <path
            d="M8 10 C8 7.5, 10.5 6.5, 13 8 H31 C33.5 8, 34 10, 32.5 12 V29 C32.5 31.5, 30 32.5, 27.5 31 H10.5 C8 31, 7 29.5, 8 27.5 V10 Z"
            fill={BONE_LIGHT}
            stroke={INK}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          {/* Top Curled Roll */}
          <ellipse cx="10.5" cy="9.5" rx="3" ry="3.2" fill={BONE_MID} stroke={INK} strokeWidth="1.9" />
          {/* Inked Cavern Map Routes */}
          <path
            d="M12 16 H19 V21 H26 M19 16 V13 H25"
            stroke="#594E42"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Red/Accent X Marker */}
          <path d="M12.5 23.5 L16.5 27.5 M16.5 23.5 L12.5 27.5" stroke={accent} strokeWidth="1.9" strokeLinecap="round" />
          {/* Ornate Wayward Compass Overlay in Bottom Right */}
          <circle cx="26.5" cy="24.5" r="7.5" fill="#23201E" stroke={INK} strokeWidth="2" />
          <circle cx="26.5" cy="24.5" r="5.5" stroke={BONE_MID} strokeWidth="1.1" />
          <path d="M26.5 18 L28.4 24.5 L26.5 31 L24.6 24.5 Z" fill={accent} stroke={INK} strokeWidth="1.1" strokeLinejoin="round" />
          <circle cx="26.5" cy="24.5" r="1.4" fill={BONE_LIGHT} />
        </svg>
      );

    case 'main-tracker':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          {/* Outer Completion Ring */}
          <circle cx="20" cy="22" r="14" stroke={accent} strokeWidth="1.6" strokeDasharray="4 2.5" opacity="0.85" />
          {/* The Knight's Iconic Horned Mask */}
          <path
            d="M12 16 C9 12, 8.5 7, 11 4 C12.5 7, 14 9.5, 16 11.5 C18.5 10.8, 21.5 10.8, 24 11.5 C26 9.5, 27.5 7, 29 4 C31.5 7, 31 12, 28 16 C30.5 19, 30.5 25, 28 29 C25.5 32.5, 22.5 34, 20 34 C17.5 34, 14.5 32.5, 12 29 C9.5 25, 9.5 19, 12 16 Z"
            fill={BONE_LIGHT}
            stroke={INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Subtle Cel-Shade Chin */}
          <path
            d="M12.5 28 C15 31.5, 17.5 32.5, 20 32.5 C22.5 32.5, 25 31.5, 27.5 28 C25 30.2, 22.5 31, 20 31 C17.5 31, 15 30.2, 12.5 28 Z"
            fill={BONE_MID}
          />
          {/* Hollow Black Oval Eyes */}
          <ellipse cx="15.5" cy="23.5" rx="2.7" ry="4" transform="rotate(-6 15.5 23.5)" fill={INK} />
          <ellipse cx="24.5" cy="23.5" rx="2.7" ry="4" transform="rotate(6 24.5 23.5)" fill={INK} />
          {/* Tiny Soul Glint */}
          <circle cx="20" cy="14.2" r="1.3" fill={accent} />
        </svg>
      );

    case 'main-settings':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          {/* Pale King Clockwork Cog Gear */}
          <path
            d="M17.8 5 H22.2 L23.2 8.7 C24.5 9.1, 25.8 9.6, 27 10.4 L30.2 8.3 L33.3 11.4 L31.2 14.6 C32 15.8, 32.5 17.1, 32.9 18.4 L36.5 19.4 V23.8 L32.8 24.8 C32.4 26.1, 31.9 27.4, 31.1 28.6 L33.2 31.8 L30.1 34.9 L26.9 32.8 C25.7 33.6, 24.4 34.1, 23.1 34.5 L22.1 38.2 H17.7 L16.7 34.5 C15.4 34.1, 14.1 33.6, 12.9 32.8 L9.7 34.9 L6.6 31.8 L8.7 28.6 C7.9 27.4, 7.4 26.1, 7 24.8 L3.4 23.8 V19.4 L7.1 18.4 C7.5 17.1, 8 15.8, 8.8 14.6 L6.7 11.4 L9.8 8.3 L13 10.4 C14.2 9.6, 15.5 9.1, 16.8 8.7 L17.8 5 Z"
            fill={BONE_MID}
            stroke={INK}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="21.6" r="8.2" fill="#201E1D" stroke={INK} strokeWidth="1.9" />
          {/* Hallownest Diamond Seal Core */}
          <path d="M20 15.2 L25.5 21.6 L20 28 L14.5 21.6 Z" fill={BONE_LIGHT} stroke={INK} strokeWidth="1.5" />
          <circle cx="20" cy="21.6" r="2.2" fill={accent} />
        </svg>
      );

    case 'sound-on':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          {/* Ornate Stag Station Bell */}
          <path
            d="M16 4.5 V7 M10 15 C10 10.5, 12.5 7.5, 16 7.5 C19.5 7.5, 22 10.5, 22 15 L24.5 21.5 H7.5 L10 15 Z"
            fill={BONE_LIGHT}
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="23.8" r="2.3" fill={accent} stroke={INK} strokeWidth="1.5" />
          {/* Sound Chime Ripples */}
          <path d="M25.5 11.5 C27.2 13.5, 27.2 17.5, 25.5 19.5" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M6.5 11.5 C4.8 13.5, 4.8 17.5, 6.5 19.5" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'sound-off':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M16 4.5 V7 M10 15 C10 10.5, 12.5 7.5, 16 7.5 C19.5 7.5, 22 10.5, 22 15 L24.5 21.5 H7.5 L10 15 Z"
            fill={BONE_SHADOW}
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="23.8" r="2" fill={BONE_MID} stroke={INK} strokeWidth="1.4" />
          <path d="M6 26 L26 6" stroke={accent} strokeWidth="2.3" strokeLinecap="round" />
          <path d="M6 26 L26 6" stroke={INK} strokeWidth="0.9" strokeLinecap="round" opacity="0.4" />
        </svg>
      );

    case 'pointer-right':
      return (
        <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
          {/* In-Game Menu Curved Horn/Nail Cursor */}
          <path
            d="M6 6 C11 10.5, 17 12.8, 23 14 C17 15.2, 11 17.5, 6 22 C8.5 18, 9.5 15.5, 9.5 14 C9.5 12.5, 8.5 10, 6 6 Z"
            fill={BONE_LIGHT}
            stroke={INK}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="14" r="1.4" fill={accent} />
        </svg>
      );

    case 'pointer-left':
      return (
        <svg viewBox="0 0 28 28" className={className} fill="none" aria-hidden="true">
          {/* In-Game Menu Curved Horn/Nail Back Cursor */}
          <path
            d="M22 6 C17 10.5, 11 12.8, 5 14 C11 15.2, 17 17.5, 22 22 C19.5 18, 18.5 15.5, 18.5 14 C18.5 12.5, 19.5 10, 22 6 Z"
            fill={BONE_LIGHT}
            stroke={INK}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="14" r="1.4" fill={accent} />
        </svg>
      );

    /* ==================== GUIDE HUB ==================== */
    case 'guide-bestiary':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          {/* Hunter's Journal Six-Eyed Bug Skull */}
          <path
            d="M12 16 C7 12, 6 7, 10 4 C12 8, 14 11, 17 12.5 C19 12, 21 12, 23 12.5 C26 11, 28 8, 30 4 C34 7, 33 12, 28 16 C31 20, 30 27, 25 32 L22 36 L20 32.5 L18 36 L15 32 C10 27, 9 20, 12 16 Z"
            fill={BONE_LIGHT}
            stroke={INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Brow Shadows */}
          <path d="M13 17 L18 20 M27 17 L22 20" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          {/* Six Hunter Eyes */}
          <circle cx="15" cy="21" r="1.8" fill={accent} stroke={INK} strokeWidth="1" />
          <circle cx="14.2" cy="25" r="1.4" fill={INK} />
          <circle cx="16.8" cy="27.2" r="1.1" fill={INK} />
          <circle cx="25" cy="21" r="1.8" fill={accent} stroke={INK} strokeWidth="1" />
          <circle cx="25.8" cy="25" r="1.4" fill={INK} />
          <circle cx="23.2" cy="27.2" r="1.1" fill={INK} />
        </svg>
      );

    case 'guide-areas':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          {/* Stagway Ornate Arch & Lumafly Lamp */}
          <path
            d="M8 34 V19 C8 11, 13.5 6.5, 20 6.5 C26.5 6.5, 32 11, 32 19 V34"
            stroke={BONE_MID}
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          <path
            d="M8 34 V19 C8 11, 13.5 6.5, 20 6.5 C26.5 6.5, 32 11, 32 19 V34"
            stroke={INK}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Crest Peak */}
          <path d="M20 3 L23 7 L20 11 L17 7 Z" fill={BONE_LIGHT} stroke={INK} strokeWidth="1.6" />
          {/* Hanging Lantern */}
          <line x1="20" y1="11" x2="20" y2="17" stroke={INK} strokeWidth="1.8" />
          <path d="M16.5 17 H23.5 L24.5 24 H15.5 Z" fill={accent} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="20" cy="20.5" r="2.1" fill={BONE_LIGHT} />
          {/* Ground Bench / Plinth */}
          <path d="M6 34 H34" stroke={BONE_LIGHT} strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'guide-items':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          {/* Winged Hallownest Charm Relic */}
          <path
            d="M6 16 C9 12, 13 13, 15 16 C12 19, 10 21, 7 20 Z"
            fill={BONE_MID}
            stroke={INK}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M34 16 C31 12, 27 13, 25 16 C28 19, 30 21, 33 20 Z"
            fill={BONE_MID}
            stroke={INK}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          {/* Central Carved Charm Disc */}
          <circle cx="20" cy="20" r="10.5" fill={BONE_LIGHT} stroke={INK} strokeWidth="2.2" />
          <circle cx="20" cy="20" r="7.5" fill="#1F1D20" stroke={INK} strokeWidth="1.4" />
          {/* Glowing Gem Core */}
          <path d="M20 13.5 L25.5 20 L20 26.5 L14.5 20 Z" fill={accent} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="19" cy="18.2" r="1.4" fill={BONE_LIGHT} />
        </svg>
      );

    case 'guide-quests':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          {/* Wanderer's Sealed Scroll */}
          <path
            d="M11 8 H28 C30.5 8, 32 9.8, 32 12 V28 C32 30.2, 30.5 32, 28 32 H11 C8.5 32, 7.5 30, 7.5 28 V12 C7.5 9.8, 9 8, 11 8 Z"
            fill={BONE_LIGHT}
            stroke={INK}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          {/* Parchment lines */}
          <path d="M12.5 14 H26.5 M12.5 18.5 H24 M12.5 23 H19" stroke="#5A5045" strokeWidth="1.6" strokeLinecap="round" />
          {/* Wax Seal & Ribbons */}
          <path d="M24 27 L22 36 L25.5 34 L28 36 L27 27" fill={accent} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="25.5" cy="26.5" r="4.8" fill={accent} stroke={INK} strokeWidth="1.8" />
          <circle cx="25.5" cy="26.5" r="1.8" fill={BONE_LIGHT} />
        </svg>
      );

    /* ==================== AREAS SCREEN ==================== */
    case 'area-dirtmouth':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          {/* Dirtmouth Iron Streetlamp */}
          <path d="M14 35 V14 C14 9, 17 6.5, 21.5 6.5 C25 6.5, 27 8.5, 27 11.5" stroke={BONE_MID} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M14 35 V14 C14 9, 17 6.5, 21.5 6.5 C25 6.5, 27 8.5, 27 11.5" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
          <path d="M10.5 35 H17.5" stroke={BONE_LIGHT} strokeWidth="2.4" strokeLinecap="round" />
          {/* Lantern Cage */}
          <path d="M22.5 12 H31.5 L29.5 22.5 H24.5 Z" fill={accent} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <path d="M21.5 12 L27 9 L32.5 12 Z" fill={BONE_MID} stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
          {/* Glowing Lumafly */}
          <circle cx="27" cy="17" r="2.3" fill={BONE_LIGHT} />
        </svg>
      );

    case 'area-crossroads':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          {/* Forgotten Crossroads Wooden Signpost */}
          <rect x="18" y="8" width="4" height="27" rx="1.2" fill={BONE_SHADOW} stroke={INK} strokeWidth="1.9" />
          {/* Right Arrow Plank */}
          <path d="M11 11 H28 L33 14.5 L28 18 H11 Z" fill={BONE_LIGHT} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          {/* Left Arrow Plank */}
          <path d="M29 20 H12 L7 23.5 L12 27 H29 Z" fill={BONE_MID} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          {/* Carved Crossroads Infection / Nail Mark */}
          <circle cx="20" cy="14.5" r="1.5" fill={accent} />
          <path d="M15 23.5 H23" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'area-greenpath':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          {/* Greenpath Lush Moss & Unn Fronds */}
          <path
            d="M20 33 C11 31, 7 23, 10 14 C14 17, 17 21, 19 26"
            fill="#66B87A"
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M20 33 C29 31, 33 23, 30 14 C26 17, 23 21, 21 26"
            fill="#56A46B"
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M20 34 C15 25, 16 14, 20 6 C24 14, 25 25, 20 34 Z"
            fill="#88D996"
            stroke={INK}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path d="M20 11 V30" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="20" cy="15" r="2.1" fill={BONE_LIGHT} stroke={INK} strokeWidth="1.2" />
        </svg>
      );

    case 'area-fungal':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          {/* Fungal Wastes Spore Mushroom */}
          <path
            d="M16.5 22 C16.5 27, 15.5 31, 14 34 H26 C24.5 31, 23.5 27, 23.5 22 Z"
            fill={BONE_MID}
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 21 C7.5 11.5, 13 7, 20 7 C27 7, 32.5 11.5, 32.5 21 C32.5 23.5, 7.5 23.5, 7.5 21 Z"
            fill={accent}
            stroke={INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Mushroom Spore Spots */}
          <circle cx="14.5" cy="15.5" r="2.3" fill={BONE_LIGHT} />
          <circle cx="24" cy="13.5" r="2.8" fill={BONE_LIGHT} />
          <circle cx="26.5" cy="19" r="1.6" fill={BONE_LIGHT} />
          {/* Floating Spores */}
          <circle cx="9.5" cy="8.5" r="1.4" fill={BONE_LIGHT} />
          <circle cx="31" cy="7.5" r="1.2" fill={BONE_LIGHT} />
        </svg>
      );

    case 'area-city':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          {/* City of Tears Gothic Spire */}
          <path
            d="M13 34 V18 L16.5 12 L20 5 L23.5 12 L27 18 V34 Z"
            fill="#6C89B5"
            stroke={INK}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          {/* Ornate Spire Window */}
          <path d="M18.2 26 V20 C18.2 18.2, 21.8 18.2, 21.8 20 V26 Z" fill={BONE_LIGHT} stroke={INK} strokeWidth="1.5" />
          {/* Falling City Teardrops */}
          <path d="M9.5 11 C11 13.5, 11.5 15.5, 9.5 16.5 C7.5 15.5, 8 13.5, 9.5 11 Z" fill="#9ED1FF" stroke={INK} strokeWidth="1.3" />
          <path d="M30.5 14 C32 16.5, 32.5 18.5, 30.5 19.5 C28.5 18.5, 29 16.5, 30.5 14 Z" fill="#9ED1FF" stroke={INK} strokeWidth="1.3" />
          <path d="M9 24 C10.2 26, 10.6 27.4, 9 28.2 C7.4 27.4, 7.8 26, 9 24 Z" fill="#9ED1FF" stroke={INK} strokeWidth="1.2" />
        </svg>
      );

    case 'area-abyss':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          {/* Swirling Void Tendrils */}
          <path
            d="M8 34 C9 26, 6 20, 9 14 C11 19, 13 24, 15 29 M32 34 C31 26, 34 20, 31 14 C29 19, 27 24, 25 29"
            stroke="#050608"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M8 34 C9 26, 6 20, 9 14 M32 34 C31 26, 34 20, 31 14"
            stroke={BONE_SHADOW}
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.55"
          />
          {/* Cracked Sibling / Vessel Shell */}
          <path
            d="M14 14 C12 10.5, 12 7, 14 5 C15.2 7.5, 16.5 9.5, 18 10.5 C19.3 10.2, 20.7 10.2, 22 10.5 C23.5 9.5, 24.8 7.5, 26 5 C28 7, 28 10.5, 26 14 C27.8 17.5, 27.5 23, 25 26.5 C23.5 28.5, 21.8 29.5, 20 29.5 C18.2 29.5, 16.5 28.5, 15 26.5 C12.5 23, 12.2 17.5, 14 14 Z"
            fill={BONE_LIGHT}
            stroke={INK}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <ellipse cx="16.8" cy="20.5" rx="2.2" ry="3.2" fill={INK} />
          <ellipse cx="23.2" cy="20.5" rx="2.2" ry="3.2" fill={INK} />
          <path d="M23 12 L20.5 15 L22 17" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    /* ==================== QUESTS SCREEN ==================== */
    case 'quest-bretta':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          {/* Bretta's Shy Horned Beetle Mask */}
          <path
            d="M13 13 C11 9.5, 11 6.5, 13.5 5.5 C14.5 7.5, 15.5 9.5, 17 11 H23 C24.5 9.5, 25.5 7.5, 26.5 5.5 C29 6.5, 29 9.5, 27 13 C30 16, 30.5 22, 28 26.5 C25.8 30, 22.8 31.5, 20 31.5 C17.2 31.5, 14.2 30, 12 26.5 C9.5 22, 10 16, 13 13 Z"
            fill={BONE_LIGHT}
            stroke={INK}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <circle cx="15.8" cy="20.5" r="2.2" fill={INK} />
          <circle cx="24.2" cy="20.5" r="2.2" fill={INK} />
          {/* Little Carved Heart Badge */}
          <path
            d="M20 34.5 C17 32, 15.5 30, 16.5 28 C17.4 26.5, 19.2 26.8, 20 28.2 C20.8 26.8, 22.6 26.5, 23.5 28 C24.5 30, 23 32, 20 34.5 Z"
            fill={accent}
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'quest-flower':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          {/* Delicate Flower Slender Curved Stem & Leaves */}
          <path d="M20 20 C20 26, 18.5 30, 17.5 35" stroke="#8BD49C" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M19.5 27 C15.5 26.5, 13.5 24, 14 21.5 C16.8 22, 18.8 24, 19.5 27 Z" fill="#8BD49C" stroke={INK} strokeWidth="1.5" />
          <path d="M19 30 C23 29.5, 25 27.5, 24.5 25 C22 25.5, 20 27.5, 19 30 Z" fill="#8BD49C" stroke={INK} strokeWidth="1.5" />
          {/* 5 Luminous Pale Petals */}
          <path
            d="M20 14 C17 8, 23 8, 20 14 Z"
            fill={BONE_LIGHT}
            stroke={INK}
            strokeWidth="1.8"
          />
          <ellipse cx="20" cy="10.5" rx="3.2" ry="5" fill={BONE_LIGHT} stroke={INK} strokeWidth="1.8" />
          <ellipse cx="14.5" cy="14" rx="3.2" ry="4.8" transform="rotate(-65 14.5 14)" fill={BONE_LIGHT} stroke={INK} strokeWidth="1.8" />
          <ellipse cx="25.5" cy="14" rx="3.2" ry="4.8" transform="rotate(65 25.5 14)" fill={BONE_LIGHT} stroke={INK} strokeWidth="1.8" />
          <ellipse cx="16.2" cy="19.5" rx="3" ry="4.6" transform="rotate(-138 16.2 19.5)" fill={BONE_LIGHT} stroke={INK} strokeWidth="1.8" />
          <ellipse cx="23.8" cy="19.5" rx="3" ry="4.6" transform="rotate(138 23.8 19.5)" fill={BONE_LIGHT} stroke={INK} strokeWidth="1.8" />
          <circle cx="20" cy="15.5" r="2.7" fill={accent} stroke={INK} strokeWidth="1.4" />
        </svg>
      );

    case 'quest-grimm':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          {/* Nightmare Lantern Stand */}
          <path d="M12 34 H28 M20 34 V28" stroke={BONE_MID} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M13 15 H27 L25 28 H15 Z" fill="#2A1015" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <path d="M11 15 L20 9 L29 15 Z" fill={BONE_MID} stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
          {/* Flickering Scarlet Grimm Flame */}
          <path
            d="M20 15.5 C23 18.5, 24 22.5, 20 26 C16 22.5, 17 18.5, 20 15.5 Z"
            fill="#E63946"
            stroke={INK}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M20 19 C21.2 20.8, 21.5 22.8, 20 24.5 C18.5 22.8, 18.8 20.8, 20 19 Z" fill="#FFB3BF" />
        </svg>
      );

    case 'quest-hunter':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          {/* Authentic Hunter's Mark Crest */}
          <path
            d="M9 11 C7 7, 9 4, 13 5 C14.5 7.5, 16 10, 18 11.5 L20 9.5 L22 11.5 C24 10, 25.5 7.5, 27 5 C31 4, 33 7, 31 11 C28.5 14, 28 19, 29 24 C26.5 28, 23 32, 20 35 C17 32, 13.5 28, 11 24 C12 19, 11.5 14, 9 11 Z"
            fill={BONE_LIGHT}
            stroke={INK}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path d="M13.5 15.5 L18 18.5 M26.5 15.5 L22 18.5" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="15.5" cy="20" r="1.7" fill={accent} />
          <circle cx="24.5" cy="20" r="1.7" fill={accent} />
          <circle cx="16.2" cy="24.2" r="1.3" fill={INK} />
          <circle cx="23.8" cy="24.2" r="1.3" fill={INK} />
        </svg>
      );

    case 'quest-seer':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          {/* Dream Essence Ring & Seer Moth */}
          <circle cx="20" cy="20" r="13" stroke={accent} strokeWidth="1.9" strokeDasharray="5 2.5" />
          {/* Dream Moth Wings */}
          <path
            d="M19 19 C13 13, 7 13, 7.5 19 C8 23.5, 13.5 24, 19 21 Z"
            fill={BONE_LIGHT}
            stroke={INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M21 19 C27 13, 33 13, 32.5 19 C32 23.5, 26.5 24, 21 21 Z"
            fill={BONE_LIGHT}
            stroke={INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Moth Body & Crescent Horns */}
          <ellipse cx="20" cy="20.5" rx="2.4" ry="5.5" fill={accent} stroke={INK} strokeWidth="1.7" />
          <path d="M18.5 15.5 C17 12.5, 14.5 11.5, 13.5 12" stroke={BONE_LIGHT} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M21.5 15.5 C23 12.5, 25.5 11.5, 26.5 12" stroke={BONE_LIGHT} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'quest-done':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          {/* Carved Hallownest Seal with Check Flourish */}
          <path
            d="M20 6 L32 20 L20 34 L8 20 Z"
            fill="#1D2A24"
            stroke="var(--hk-success)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M13.5 20.5 L18.2 25.2 L27 15.5"
            stroke={BONE_LIGHT}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    /* ==================== SETTINGS SCREEN ==================== */
    case 'theme-void':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          {/* Swirling Abyss Tendrils */}
          <path d="M7 29 C9 23, 8 18, 11 14 M33 29 C31 23, 32 18, 29 14" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <path
            d="M13.5 16 C11 12.5, 10.5 7.5, 13 4.5 C14.5 7.5, 16 10, 17.8 11.5 C19.2 11, 20.8 11, 22.2 11.5 C24 10, 25.5 7.5, 27 4.5 C29.5 7.5, 29 12.5, 26.5 16 C28.5 19.5, 28 25.5, 25.5 29 C23.5 31.8, 21.8 33, 20 33 C18.2 33, 16.5 31.8, 14.5 29 C12 25.5, 11.5 19.5, 13.5 16 Z"
            fill={BONE_LIGHT}
            stroke={INK}
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <ellipse cx="16.4" cy="22.5" rx="2.3" ry="3.4" fill={INK} />
          <ellipse cx="23.6" cy="22.5" rx="2.3" ry="3.4" fill={INK} />
          <circle cx="16.4" cy="22.5" r="1" fill={accent} />
          <circle cx="23.6" cy="22.5" r="1" fill={accent} />
        </svg>
      );

    case 'theme-lifeblood':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          {/* Hanging Lifeblood Cocoon */}
          <path d="M20 4 V9" stroke={BONE_MID} strokeWidth="2" strokeLinecap="round" />
          <path
            d="M20 8 C26 11, 29 17.5, 27.5 24.5 C26.2 29.5, 23.2 33, 20 34.5 C16.8 33, 13.8 29.5, 12.5 24.5 C11 17.5, 14 11, 20 8 Z"
            fill={accent}
            stroke={INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Veined Cocoon Ribbing */}
          <path d="M16 14 C18 18, 18 24, 17 29 M24 14 C22 18, 22 24, 23 29" stroke="#0C3552" strokeWidth="1.4" strokeLinecap="round" />
          <ellipse cx="17.5" cy="18" rx="1.6" ry="3" fill="#E4FAFF" opacity="0.85" />
          {/* Lifeblood Drops */}
          <circle cx="10.5" cy="29.5" r="1.5" fill={accent} />
          <circle cx="29.5" cy="28" r="1.3" fill={accent} />
        </svg>
      );

    case 'theme-grimm':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          {/* Grimm Troupe Nightmare Heart & Wings */}
          <path
            d="M15 18 C11 14, 7 10, 8.5 5.5 C11 9, 13.5 12, 16.5 13.5 H23.5 C26.5 12, 29 9, 31.5 5.5 C33 10, 29 14, 25 18 Z"
            fill="#320E14"
            stroke={INK}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M20 12 C25 14, 27.5 19.5, 25.5 25.5 C24 30, 21.8 33.5, 20 35.5 C18.2 33.5, 16 30, 14.5 25.5 C12.5 19.5, 15 14, 20 12 Z"
            fill={accent}
            stroke={INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Glowing Heart Core */}
          <ellipse cx="20" cy="22.5" rx="2.6" ry="4.4" fill="#FFD1D8" stroke={INK} strokeWidth="1.2" />
        </svg>
      );

    case 'theme-godhome':
      return (
        <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
          {/* Godhome Godtuner Winged Crescent */}
          <path
            d="M10 20 C8 13, 11 7, 16 5 C14.5 10, 15 14, 17 17 M30 20 C32 13, 29 7, 24 5 C25.5 10, 25 14, 23 17"
            fill={accent}
            stroke={INK}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="20" cy="19" r="5.2" fill={BONE_LIGHT} stroke={INK} strokeWidth="2" />
          <circle cx="20" cy="19" r="2.1" fill={accent} />
          {/* Tuning Handle */}
          <path d="M20 24.5 V35 M16.5 31.5 H23.5" stroke={accent} strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );

    case 'notch-check':
      return (
        <svg viewBox="0 0 20 20" className={className} fill="none" aria-hidden="true">
          <path
            d="M4.5 10.5 L8.3 14.3 L15.5 6.2"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};
