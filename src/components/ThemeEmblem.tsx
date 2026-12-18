import React from 'react';
import { HkThemeId } from '../data/companionData';

interface ThemeEmblemProps {
  theme: HkThemeId;
}

export const ThemeEmblem: React.FC<ThemeEmblemProps> = ({ theme }) => {
  return (
    <div className="relative w-32 h-32 flex items-center justify-center mt-5 mb-1">
      {/* Flanking diamond ornaments aligned to the circle */}
      <span
        className="absolute -left-7 top-1/2 -translate-y-1/2 w-3 h-3 rotate-45 border border-outline-variant opacity-70 pointer-events-none"
        aria-hidden="true"
      />
      <span
        className="absolute -right-7 top-1/2 -translate-y-1/2 w-3 h-3 rotate-45 border border-outline-variant opacity-70 pointer-events-none"
        aria-hidden="true"
      />

      {/* Double-ringed Charm-Notch Circle */}
      <div
        className="absolute inset-0 rounded-full border border-outline-variant bg-surface-container-lowest ring-1 ring-outline-variant ring-offset-2 ring-offset-surface"
        aria-hidden="true"
      />

      {/* Subtle internal radial glow behind the emblem */}
      <div
        className="absolute inset-1 rounded-full opacity-25 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 55%, var(--hk-primary) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Cartoon In-Game Emblem Layer */}
      {theme === 'void' && <HollowKnightEmblem />}
      {theme === 'lifeblood' && <LifebloodButterflyEmblem />}
      {theme === 'grimm' && <GrimmEmblem />}
      {theme === 'godhome' && <GodseekerEmblem />}
    </div>
  );
};

/* 1. Void: The Hollow Knight — smooth white cartoon mask inside circle, forked horns overflowing top */
const HollowKnightEmblem: React.FC = () => (
  <svg
    viewBox="0 0 180 180"
    className="absolute left-1/2 -translate-x-1/2 -bottom-[10px] z-10 w-[172px] h-[172px] pointer-events-none drop-shadow-[0_6px_12px_rgba(0,0,0,0.7)]"
    role="img"
    aria-label="The Hollow Knight head emblem"
  >
    <defs>
      <linearGradient id="hk-shell" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="76%" stopColor="#F0ECE4" />
        <stop offset="100%" stopColor="#D6CFC4" />
      </linearGradient>
    </defs>

    {/* Full Mask + Tall Sweeping Forked Horns */}
    <path
      d="M 55 83
         C 37 64, 30 35, 36 7
         C 41 24, 48 39, 55 47
         C 56 38, 60 32, 65 29
         C 62 41, 63 54, 71 66
         C 82 62, 98 62, 109 66
         C 117 54, 118 41, 115 29
         C 120 32, 124 38, 125 47
         C 132 39, 139 24, 144 7
         C 150 35, 143 64, 125 83
         C 133 96, 134 114, 127 129
         C 119 144, 104 152, 90 153
         C 76 152, 61 144, 53 129
         C 46 114, 47 96, 55 83 Z"
      fill="url(#hk-shell)"
      stroke="#07080A"
      strokeWidth="3.8"
      strokeLinejoin="round"
    />

    {/* Subtle Cel-Shaded Chin Shadow */}
    <path
      d="M 56 127 C 64 141, 77 148, 90 149 C 103 148, 116 141, 124 127 C 115 138, 103 143, 90 144 C 77 143, 65 138, 56 127 Z"
      fill="#C9C1B6"
      opacity="0.75"
    />

    {/* Signature Brow Crack */}
    <path
      d="M 116 74 L 109 84 L 113 91 L 106 100"
      fill="none"
      stroke="#14110F"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Solid Black Hollow Cartoon Eyes */}
    <ellipse
      cx="71"
      cy="112"
      rx="10.5"
      ry="15"
      transform="rotate(-10 71 112)"
      fill="#060709"
    />
    <ellipse
      cx="109"
      cy="112"
      rx="10.5"
      ry="15"
      transform="rotate(10 109 112)"
      fill="#060709"
    />
  </svg>
);

/* 2. Lifeblood: In-game Cartoon Blue Lifeblood Butterfly (generously sized inside the circle) */
const LifebloodButterflyEmblem: React.FC = () => (
  <svg
    viewBox="0 0 160 160"
    className="relative z-10 w-[116px] h-[116px] pointer-events-none drop-shadow-[0_0_12px_rgba(76,201,240,0.45)]"
    role="img"
    aria-label="Lifeblood blue butterfly emblem"
  >
    <defs>
      <radialGradient id="lb-wing" cx="50%" cy="45%" r="60%">
        <stop offset="0%" stopColor="#E6FAFF" />
        <stop offset="50%" stopColor="#5CD8FF" />
        <stop offset="100%" stopColor="#1D9CE5" />
      </radialGradient>
    </defs>

    {/* Upper Cartoon Wings */}
    <path
      d="M 76 74
         C 52 40, 14 26, 10 56
         C 6 80, 36 94, 74 87 Z"
      fill="url(#lb-wing)"
      stroke="#06121E"
      strokeWidth="3.8"
      strokeLinejoin="round"
    />
    <path
      d="M 84 74
         C 108 40, 146 26, 150 56
         C 154 80, 124 94, 86 87 Z"
      fill="url(#lb-wing)"
      stroke="#06121E"
      strokeWidth="3.8"
      strokeLinejoin="round"
    />

    {/* Lower Cartoon Wings */}
    <path
      d="M 75 86
         C 46 89, 22 108, 31 126
         C 39 141, 66 127, 76 99 Z"
      fill="url(#lb-wing)"
      stroke="#06121E"
      strokeWidth="3.8"
      strokeLinejoin="round"
    />
    <path
      d="M 85 86
         C 114 89, 138 108, 129 126
         C 121 141, 94 127, 84 99 Z"
      fill="url(#lb-wing)"
      stroke="#06121E"
      strokeWidth="3.8"
      strokeLinejoin="round"
    />

    {/* Soft Cartoon Wing Highlights */}
    <ellipse cx="36" cy="58" rx="9" ry="7" transform="rotate(-18 36 58)" fill="#E6FAFF" opacity="0.88" />
    <circle cx="52" cy="70" r="4.2" fill="#E6FAFF" opacity="0.72" />
    <ellipse cx="124" cy="58" rx="9" ry="7" transform="rotate(18 124 58)" fill="#E6FAFF" opacity="0.88" />
    <circle cx="108" cy="70" r="4.2" fill="#E6FAFF" opacity="0.72" />
    <circle cx="46" cy="112" r="6" fill="#D8F3FF" opacity="0.82" />
    <circle cx="114" cy="112" r="6" fill="#D8F3FF" opacity="0.82" />

    {/* Curled Cartoon Antennae */}
    <path
      d="M 75 56 C 68 41, 57 35, 51 39"
      fill="none"
      stroke="#8AE8FF"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M 85 56 C 92 41, 103 35, 109 39"
      fill="none"
      stroke="#8AE8FF"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <circle cx="50" cy="39" r="2.8" fill="#E6FAFF" />
    <circle cx="110" cy="39" r="2.8" fill="#E6FAFF" />

    {/* Rounded Cartoon Bug Body & Head */}
    <ellipse
      cx="80"
      cy="90"
      rx="7.5"
      ry="20"
      fill="#102C44"
      stroke="#06121E"
      strokeWidth="3.4"
    />
    <circle
      cx="80"
      cy="64"
      r="9.5"
      fill="#173F5F"
      stroke="#06121E"
      strokeWidth="3.4"
    />
    <circle cx="76" cy="64" r="2.6" fill="#CCF6FF" />
    <circle cx="84" cy="64" r="2.6" fill="#CCF6FF" />
  </svg>
);

/* 3. Grimm: Troupe Master Grimm — sleek white cartoon mask inside circle, dark twin horns overflowing top */
const GrimmEmblem: React.FC = () => (
  <svg
    viewBox="0 0 180 180"
    className="absolute left-1/2 -translate-x-1/2 -bottom-[10px] z-10 w-[172px] h-[172px] pointer-events-none drop-shadow-[0_6px_14px_rgba(0,0,0,0.75)]"
    role="img"
    aria-label="Troupe Master Grimm head emblem"
  >
    <defs>
      <linearGradient id="grimm-horn" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#381018" />
        <stop offset="60%" stopColor="#1A090D" />
        <stop offset="100%" stopColor="#0E0507" />
      </linearGradient>
    </defs>

    {/* Scarlet Spiked Cloak Collar Inside Lower Circle */}
    <path
      d="M 55 123 L 45 139 L 65 139 L 73 153 L 90 143 L 107 153 L 115 139 L 135 139 L 125 123 Z"
      fill="#6B1420"
      stroke="#0A0406"
      strokeWidth="3.4"
      strokeLinejoin="round"
    />

    {/* Sweeping Twin Curved Horns (Overflowing Top) */}
    <path
      d="M 61 84
         C 42 63, 38 33, 51 8
         C 53 33, 62 54, 78 68
         L 102 68
         C 118 54, 127 33, 129 8
         C 142 33, 138 63, 119 84 Z"
      fill="url(#grimm-horn)"
      stroke="#080305"
      strokeWidth="3.8"
      strokeLinejoin="round"
    />

    {/* Sleek Pale White Tapered Bug Mask */}
    <path
      d="M 61 81
         C 70 67, 81 64, 90 64
         C 99 64, 110 67, 119 81
         C 122 95, 118 117, 108 132
         C 101 142, 94 148, 90 149
         C 86 148, 79 142, 72 132
         C 62 117, 58 95, 61 81 Z"
      fill="#F7F1F2"
      stroke="#080305"
      strokeWidth="3.6"
      strokeLinejoin="round"
    />

    {/* Signature Dark Vertical Eye Stripes */}
    <path
      d="M 74 71 C 73 92, 75 117, 79 138 C 72 127, 67 104, 68 78 Z"
      fill="#1F080D"
    />
    <path
      d="M 106 71 C 107 92, 105 117, 101 138 C 108 127, 113 104, 112 78 Z"
      fill="#1F080D"
    />

    {/* Sharp Glowing Scarlet Cartoon Eyes */}
    <path
      d="M 65 99 C 71 94, 79 97, 83 104 C 77 108, 69 106, 65 99 Z"
      fill="#E63946"
      stroke="#080305"
      strokeWidth="2"
    />
    <path
      d="M 115 99 C 109 94, 101 97, 97 104 C 103 108, 111 106, 115 99 Z"
      fill="#E63946"
      stroke="#080305"
      strokeWidth="2"
    />
    <circle cx="74.5" cy="100.5" r="2" fill="#FFB3BF" />
    <circle cx="105.5" cy="100.5" r="2" fill="#FFB3BF" />
  </svg>
);

/* 4. Godhome: Godseeker — pale oval mask inside circle, gilded crescent crown horns overflowing top & sides */
const GodseekerEmblem: React.FC = () => (
  <svg
    viewBox="0 0 180 180"
    className="absolute left-1/2 -translate-x-1/2 -bottom-[10px] z-10 w-[172px] h-[172px] pointer-events-none drop-shadow-[0_6px_14px_rgba(0,0,0,0.7)]"
    role="img"
    aria-label="Godseeker head emblem"
  >
    <defs>
      <linearGradient id="gs-gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F8E29B" />
        <stop offset="55%" stopColor="#E9C46A" />
        <stop offset="100%" stopColor="#B08936" />
      </linearGradient>
    </defs>

    {/* Grand Gilded Multi-Pronged Crown / Horns (Overflowing Top & Sides) */}
    <path
      d="M 55 110
         C 35 96, 25 66, 29 31
         C 39 52, 48 66, 57 73
         C 51 54, 53 32, 62 13
         C 66 35, 72 51, 80 61
         L 90 10
         L 100 61
         C 108 51, 114 35, 118 13
         C 127 32, 129 54, 123 73
         C 132 66, 141 52, 151 31
         C 155 66, 145 96, 125 110 Z"
      fill="url(#gs-gold)"
      stroke="#0F0D08"
      strokeWidth="3.6"
      strokeLinejoin="round"
    />

    {/* Carved Crown Rim */}
    <path
      d="M 57 86 C 72 73, 108 73, 123 86"
      fill="none"
      stroke="#0F0D08"
      strokeWidth="2.8"
    />

    {/* Golden Neck Collar Inside Lower Circle */}
    <path
      d="M 65 129 C 73 147, 82 153, 90 154 C 98 153, 107 147, 115 129 Z"
      fill="url(#gs-gold)"
      stroke="#0F0D08"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />

    {/* Pale Ivory Oval Cartoon Mask */}
    <path
      d="M 61 90
         C 61 75, 74 69, 90 69
         C 106 69, 119 75, 119 90
         C 119 113, 107 137, 90 139
         C 73 137, 61 113, 61 90 Z"
      fill="#F5F0E3"
      stroke="#0F0D08"
      strokeWidth="3.6"
      strokeLinejoin="round"
    />

    {/* Signature Dark Eye-Visor Band & Glowing Golden Slit Eyes */}
    <path
      d="M 63 97 C 75 94, 105 94, 117 97 C 117 104, 105 107, 90 107 C 75 107, 63 104, 63 97 Z"
      fill="#18140A"
    />
    <ellipse cx="77" cy="100.5" rx="4.8" ry="2.3" fill="#E9C46A" />
    <ellipse cx="103" cy="100.5" rx="4.8" ry="2.3" fill="#E9C46A" />
    {/* Upper Four-Eye Brow Dots */}
    <circle cx="80" cy="84" r="2.2" fill="#18140A" />
    <circle cx="100" cy="84" r="2.2" fill="#18140A" />
    <path
      d="M 90 112 L 90 131"
      stroke="#CEC2A3"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);
