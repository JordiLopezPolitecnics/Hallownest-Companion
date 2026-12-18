import React, { useState } from 'react';
import { ITEM_ENTRIES, ScreenId } from '../data/companionData';
import { CardCornerTicks } from '../components/OrnateFrame';
import { ScreenHeader } from '../components/ScreenHeader';
import { KnightCompanion } from '../components/KnightCompanion';
import { ResilientImage } from '../components/ResilientImage';

interface ItemsScreenProps {
  hideSpoilers: boolean;
  onNavigate: (screen: ScreenId, pinId?: string) => void;
  onInteract: () => void;
}

export const ItemsScreen: React.FC<ItemsScreenProps> = ({
  hideSpoilers,
  onNavigate,
  onInteract,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  return (
    <div className="flex flex-col gap-gutter-lg flex-1">
      <ScreenHeader
        title="Items"
        backLabel="Back to Guide"
        onBack={() => onNavigate('guide')}
        rightText="4 / 72"
      />

      <main className="flex flex-col gap-gutter-lg flex-1">
        <p className="font-body text-[15px] leading-[22px] text-on-surface-variant">
          Charms, abilities, and relics paired with their icons and effects.
        </p>

        <div className="relative">
          <CardCornerTicks allFour />
          <ul className="divide-y divide-outline-variant border border-outline-variant rounded-[12px] bg-surface-container-low overflow-hidden">
            {ITEM_ENTRIES.map((item) => {
              const isExpanded = expandedId === item.id;
              const spoilerHidden = Boolean(hideSpoilers && item.isLateGameSpoiler && !revealedIds[item.id]);

              return (
                <li key={item.id} className="transition-colors duration-150">
                  <button
                    type="button"
                    onClick={() => {
                      onInteract();
                      setExpandedId(isExpanded ? null : item.id);
                    }}
                    aria-expanded={isExpanded}
                    className="w-full p-gutter-lg flex items-center gap-gutter-md text-left hover:bg-surface-container transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
                  >
                    <ResilientImage
                      src={item.image}
                      alt={`${item.name} icon`}
                      fallbackKind={item.fallbackKind}
                      className="w-14 h-14 rounded-[8px] bg-surface-container border border-outline-variant object-cover shrink-0"
                    />
                    <div className="flex flex-col gap-gutter-xs flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <span className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
                          {item.name}
                        </span>
                        <span className="font-label text-[12px] leading-[16px] tracking-[0.6px] font-medium text-primary uppercase whitespace-nowrap shrink-0">
                          {item.badge}
                        </span>
                      </div>
                      <span className="font-body text-[15px] leading-[22px] text-on-surface-variant text-pretty">
                        {item.summary}
                      </span>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-gutter-lg pb-gutter-lg pt-gutter-xs flex flex-col gap-gutter-xs bg-surface-container/50 border-t border-outline-variant/60">
                      {spoilerHidden ? (
                        <div className="flex items-center justify-between gap-gutter-sm py-1">
                          <span className="font-body text-[15px] text-on-surface-variant">
                            Late-game acquisition lore hidden by companion preferences.
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedIds((prev) => ({ ...prev, [item.id]: true }))
                            }
                            className="font-label text-[12px] text-primary uppercase whitespace-nowrap px-3 py-2 rounded-[8px] border border-outline-variant hover:border-primary cursor-pointer"
                          >
                            Reveal
                          </button>
                        </div>
                      ) : (
                        <>
                          <p className="font-body text-[14px] leading-[20px] text-outline">
                            Found: {item.location}
                          </p>
                          <p className="font-body text-[15px] leading-[22px] text-on-surface-variant">
                            {item.detail}
                          </p>
                        </>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </main>

      <KnightCompanion fallbackScreen="game-map" onNavigate={onNavigate} onInteract={onInteract} />
    </div>
  );
};
