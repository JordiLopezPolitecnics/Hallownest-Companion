import React from 'react';
import { HkThemeId, ScreenId } from '../data/companionData';
import { CardCornerTicks, OrnateDivider } from '../components/OrnateFrame';
import { ThemeEmblem } from '../components/ThemeEmblem';
import { HkIconId, HollowIconBadge, HollowKnightIcon } from '../components/HollowKnightIcon';

interface MainMenuScreenProps {
  theme: HkThemeId;
  muted: boolean;
  onToggleMute: () => void;
  onNavigate: (screen: ScreenId) => void;
  completionPercent112: number;
}

const DESTINATIONS: Array<{
  screen: ScreenId;
  icon: HkIconId;
  title: string;
  subtitle: string;
}> = [
  {
    screen: 'guide',
    icon: 'main-guide',
    title: 'Guide',
    subtitle: 'Bestiary, areas, items & quests',
  },
  {
    screen: 'game-map',
    icon: 'main-map',
    title: 'Game Map',
    subtitle: 'Regions, bosses, benches & shops',
  },
  {
    screen: 'progress-tracker',
    icon: 'main-tracker',
    title: 'Progress Tracker',
    subtitle: 'Checklists toward 112% completion',
  },
  {
    screen: 'settings',
    icon: 'main-settings',
    title: 'Settings',
    subtitle: 'Themes: Void, Lifeblood, Grimm & Godhome',
  },
];

export const MainMenuScreen: React.FC<MainMenuScreenProps> = ({
  theme,
  muted,
  onToggleMute,
  onNavigate,
  completionPercent112,
}) => {
  const themeLabel = theme.charAt(0).toUpperCase() + theme.slice(1);

  return (
    <div className="flex flex-col justify-between gap-section flex-1">
      {/* Top Bar with Mute Button */}
      <header className="flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <span className="w-2 h-2 rotate-45 bg-primary inline-block shrink-0" aria-hidden="true" />
          <span className="font-label text-[12px] leading-[16px] font-medium text-outline uppercase tracking-widest whitespace-nowrap">
            Hallownest
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'Unmute ambient audio' : 'Mute ambient audio'}
          aria-pressed={muted}
          className="inline-flex items-center justify-center w-11 h-11 rounded-[8px] text-on-surface-variant transition-transform duration-150 hover:scale-105 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary cursor-pointer shrink-0"
        >
          <HollowKnightIcon name={muted ? 'sound-off' : 'sound-on'} className="w-7 h-7 drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]" />
        </button>
      </header>

      {/* Ornate Hero Emblem & Destination Cards */}
      <main className="flex flex-col gap-gutter-xl">
        <section className="relative flex flex-col items-center text-center gap-gutter-md pt-6 pb-gutter-sm">
          <svg
            className="absolute top-0 left-0 w-8 h-8 text-on-surface-variant opacity-75 pointer-events-none"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
          >
            <path d="M2 26V8C2 4.5 4.5 2 8 2H26" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M6 15C6 9 9 6 15 6" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
            <circle cx="5" cy="5" r="1.2" fill="currentColor" />
          </svg>
          <svg
            className="absolute top-0 right-0 w-8 h-8 text-on-surface-variant opacity-75 pointer-events-none"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
          >
            <path d="M30 26V8C30 4.5 27.5 2 24 2H6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            <path d="M26 15C26 9 23 6 17 6" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
            <circle cx="27" cy="5" r="1.2" fill="currentColor" />
          </svg>

          {/* Double-ringed Charm-Notch Emblem with Overflowing Horns */}
          <ThemeEmblem theme={theme} />

          <div className="flex flex-col items-center gap-gutter-xs">
            <h1 className="font-headline text-[30px] md:text-[36px] leading-[36px] md:leading-[42px] tracking-[0.4px] font-semibold text-on-surface text-balance">
              Hallownest
            </h1>
            <OrnateDivider className="max-w-[256px]" />
            <p className="font-body text-[15px] leading-[22px] text-on-surface-variant text-pretty max-w-xs">
              Guide &amp; completion companion
            </p>
          </div>
        </section>

        <nav aria-label="Main menu" className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {DESTINATIONS.map((dest) => (
            <button
              key={dest.screen}
              type="button"
              onClick={() => onNavigate(dest.screen)}
              className="relative w-full p-gutter-lg rounded-[12px] bg-surface-container-low border border-outline-variant flex items-center justify-between gap-gutter-md text-left transition-colors duration-150 hover:border-primary hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
            >
              <CardCornerTicks />
              <div className="flex items-center gap-gutter-md min-w-0">
                <HollowIconBadge name={dest.icon} size="md" />
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <h2 className="font-title text-[18px] leading-[24px] tracking-[0.1px] font-semibold text-on-surface">
                    {dest.title}
                  </h2>
                  <p className="font-body text-[15px] leading-[22px] text-on-surface-variant">
                    {dest.subtitle}
                  </p>
                </div>
              </div>
              <HollowKnightIcon name="pointer-right" className="w-5 h-5 shrink-0" />
            </button>
          ))}
        </nav>
      </main>

      {/* Ornate Footer Status */}
      <footer className="flex flex-col gap-gutter-sm">
        <OrnateDivider variant="footer" />
        <div className="flex items-center justify-between gap-gutter-md">
          <span className="font-label text-[12px] leading-[16px] tracking-[0.6px] font-medium text-outline uppercase">
            Theme: {themeLabel}
          </span>
          <span className="font-label text-[12px] leading-[16px] tracking-[0.6px] font-medium text-primary tabular-nums">
            Completion {completionPercent112} / 112%
          </span>
        </div>
      </footer>
    </div>
  );
};
