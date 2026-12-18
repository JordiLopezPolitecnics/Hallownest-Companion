import React, { useState } from 'react';
import { AREA_ENTRIES, ScreenId } from '../data/companionData';
import { CardCornerTicks } from '../components/OrnateFrame';
import { ScreenHeader } from '../components/ScreenHeader';
import { KnightCompanion } from '../components/KnightCompanion';
import { HollowIconBadge, HollowKnightIcon } from '../components/HollowKnightIcon';

interface AreasScreenProps {
  hideSpoilers: boolean;
  onNavigate: (screen: ScreenId, pinId?: string) => void;
  onInteract: () => void;
}

export const AreasScreen: React.FC<AreasScreenProps> = ({
  hideSpoilers,
  onNavigate,
  onInteract,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [revealedSpoilers, setRevealedSpoilers] = useState<Record<string, boolean>>({});

  return (
    <div className="flex flex-col gap-gutter-lg flex-1">
      <ScreenHeader
        title="Areas"
        backLabel="Back to Guide"
        onBack={() => onNavigate('guide')}
        rightText="6 / 15"
      />

      <main className="flex flex-col gap-gutter-lg flex-1">
        <p className="font-body text-[15px] leading-[22px] text-on-surface-variant">
          Regions of Hallownest paired with a symbol representing each area’s theme.
        </p>

        <div className="relative">
          <CardCornerTicks allFour />
          <ul className="divide-y divide-outline-variant border border-outline-variant rounded-[12px] bg-surface-container-low overflow-hidden">
            {AREA_ENTRIES.map((area) => {
              const isExpanded = expandedId === area.id;
              const spoilerHidden = Boolean(hideSpoilers && area.isLateGameSpoiler && !revealedSpoilers[area.id]);

              return (
                <li key={area.id} className="transition-colors duration-150">
                  <button
                    type="button"
                    onClick={() => {
                      onInteract();
                      setExpandedId(isExpanded ? null : area.id);
                    }}
                    aria-expanded={isExpanded}
                    className="w-full p-gutter-lg flex items-center gap-gutter-md text-left hover:bg-surface-container transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
                  >
                    <HollowIconBadge name={area.icon} size="md" />
                    <div className="flex flex-col gap-gutter-xs flex-1 min-w-0">
                      <span className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
                        {area.name}
                      </span>
                      <span className="font-body text-[15px] leading-[22px] text-on-surface-variant">
                        {area.summary}
                      </span>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-gutter-lg pb-gutter-lg pt-gutter-xs flex flex-col gap-gutter-sm bg-surface-container/50 border-t border-outline-variant/60">
                      <p className="font-body text-[14px] leading-[20px] text-outline">
                        Connects to: {area.connections}
                      </p>
                      {spoilerHidden ? (
                        <div className="flex items-center justify-between gap-gutter-sm py-1">
                          <span className="font-body text-[15px] text-on-surface-variant">
                            Late-game region notes hidden by companion preferences.
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedSpoilers((prev) => ({ ...prev, [area.id]: true }))
                            }
                            className="font-label text-[12px] text-primary uppercase whitespace-nowrap px-3 py-2 rounded-[8px] border border-outline-variant hover:border-primary cursor-pointer"
                          >
                            Reveal
                          </button>
                        </div>
                      ) : (
                        <>
                          <p className="font-body text-[15px] leading-[22px] text-on-surface-variant">
                            Landmarks: {area.highlights}
                          </p>
                          {area.spoilerNote && (
                            <p className="font-body text-[14px] leading-[20px] text-outline italic">
                              {area.spoilerNote}
                            </p>
                          )}
                        </>
                      )}

                      {area.mapPinId && (
                        <div className="pt-gutter-xs">
                          <button
                            type="button"
                            onClick={() => onNavigate('game-map', area.mapPinId)}
                            className="inline-flex items-center gap-gutter-xs font-label text-[12px] tracking-[0.5px] text-primary uppercase hover:underline py-1 cursor-pointer"
                          >
                            <span>View on Game Map</span>
                            <HollowKnightIcon name="pointer-right" className="w-4 h-4" />
                          </button>
                        </div>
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
