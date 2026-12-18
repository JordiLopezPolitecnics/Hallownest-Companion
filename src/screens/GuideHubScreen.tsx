import React from 'react';
import { ScreenId } from '../data/companionData';
import { CardCornerTicks } from '../components/OrnateFrame';
import { ScreenHeader } from '../components/ScreenHeader';
import { KnightCompanion } from '../components/KnightCompanion';
import { HkIconId, HollowIconBadge } from '../components/HollowKnightIcon';

interface GuideHubScreenProps {
  onNavigate: (screen: ScreenId, pinId?: string) => void;
  onInteract: () => void;
}

const GUIDE_SECTIONS: Array<{
  screen: ScreenId;
  icon: HkIconId;
  title: string;
  subtitle: string;
  count: string;
}> = [
  {
    screen: 'bestiary',
    icon: 'guide-bestiary',
    title: 'Bestiary',
    subtitle: 'Creature sprites & Hunter notes',
    count: '164',
  },
  {
    screen: 'areas',
    icon: 'guide-areas',
    title: 'Areas',
    subtitle: 'Regions with thematic area emblems',
    count: '15',
  },
  {
    screen: 'items',
    icon: 'guide-items',
    title: 'Items',
    subtitle: 'Charms, relics, keys & item icons',
    count: '72',
  },
  {
    screen: 'quests',
    icon: 'guide-quests',
    title: 'Quests',
    subtitle: 'NPC arcs with area theme symbols',
    count: '18',
  },
];

export const GuideHubScreen: React.FC<GuideHubScreenProps> = ({ onNavigate, onInteract }) => {
  return (
    <div className="flex flex-col gap-gutter-xl flex-1">
      <ScreenHeader
        title="Guide"
        backLabel="Back to Main Menu"
        onBack={() => onNavigate('main-menu')}
      />

      <main className="flex flex-col gap-gutter-xl flex-1">
        <p className="font-body text-[15px] leading-[22px] text-on-surface-variant text-pretty">
          Browse the Hunter’s records, regions of Hallownest, relics, and wanderer tasks.
        </p>

        <nav aria-label="Guide sections" className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          {GUIDE_SECTIONS.map((item) => (
            <button
              key={item.screen}
              type="button"
              onClick={() => onNavigate(item.screen)}
              className="relative w-full p-gutter-lg rounded-[12px] bg-surface-container-low border border-outline-variant flex items-center justify-between gap-gutter-md text-left transition-colors duration-150 hover:border-primary hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
            >
              <CardCornerTicks />
              <div className="flex items-center gap-gutter-md min-w-0">
                <HollowIconBadge name={item.icon} size="lg" />
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <h2 className="font-title text-[18px] leading-[24px] tracking-[0.1px] font-semibold text-on-surface">
                    {item.title}
                  </h2>
                  <p className="font-body text-[15px] leading-[22px] text-on-surface-variant">
                    {item.subtitle}
                  </p>
                </div>
              </div>
              <span className="font-label text-[12px] leading-[16px] tracking-[0.6px] font-medium text-primary tabular-nums shrink-0">
                {item.count}
              </span>
            </button>
          ))}
        </nav>
      </main>

      <KnightCompanion fallbackScreen="game-map" onNavigate={onNavigate} onInteract={onInteract} />
    </div>
  );
};
