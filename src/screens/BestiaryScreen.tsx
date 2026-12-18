import React, { useState } from 'react';
import { BESTIARY_ENTRIES, ScreenId } from '../data/companionData';
import { CardCornerTicks } from '../components/OrnateFrame';
import { ScreenHeader } from '../components/ScreenHeader';
import { KnightCompanion } from '../components/KnightCompanion';
import { ResilientImage } from '../components/ResilientImage';

interface BestiaryScreenProps {
  decipheredIds: Record<string, boolean>;
  onToggleDeciphered: (id: string) => void;
  onNavigate: (screen: ScreenId, pinId?: string) => void;
  onInteract: () => void;
}

export const BestiaryScreen: React.FC<BestiaryScreenProps> = ({
  decipheredIds,
  onToggleDeciphered,
  onNavigate,
  onInteract,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-gutter-lg flex-1">
      <ScreenHeader
        title="Bestiary"
        backLabel="Back to Guide"
        onBack={() => onNavigate('guide')}
        rightText="4 / 164"
      />

      <main className="flex flex-col gap-gutter-lg flex-1">
        <p className="font-body text-[15px] leading-[22px] text-on-surface-variant">
          Creatures of Hallownest paired with their sprites and Hunter’s Journal notes.
        </p>

        <div className="relative">
          <CardCornerTicks allFour />
          <ul className="divide-y divide-outline-variant border border-outline-variant rounded-[12px] bg-surface-container-low overflow-hidden">
            {BESTIARY_ENTRIES.map((entry) => {
              const isExpanded = expandedId === entry.id;
              const isDeciphered = Boolean(decipheredIds[entry.id]);

              return (
                <li key={entry.id} className="transition-colors duration-150">
                  <button
                    type="button"
                    onClick={() => {
                      onInteract();
                      setExpandedId(isExpanded ? null : entry.id);
                    }}
                    aria-expanded={isExpanded}
                    className="w-full p-gutter-lg flex items-center gap-gutter-md text-left hover:bg-surface-container transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
                  >
                    <ResilientImage
                      src={entry.image}
                      alt={`${entry.name} sprite`}
                      fallbackKind={entry.fallbackKind}
                      className="w-14 h-14 rounded-[8px] bg-surface-container border border-outline-variant object-cover shrink-0"
                    />
                    <div className="flex flex-col gap-gutter-xs flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <span className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
                          {entry.name}
                        </span>
                        <span className="font-label text-[12px] leading-[16px] tracking-[0.6px] font-medium text-primary tabular-nums shrink-0">
                          {entry.hp}
                        </span>
                      </div>
                      <span className="font-body text-[15px] leading-[22px] text-on-surface-variant text-pretty">
                        {entry.summary}
                      </span>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-gutter-lg pb-gutter-lg pt-gutter-xs flex flex-col gap-gutter-sm bg-surface-container/50 border-t border-outline-variant/60">
                      <div className="flex flex-wrap items-center gap-gutter-sm text-[13px] font-body text-outline">
                        <span>{entry.region}</span>
                        <span aria-hidden="true">·</span>
                        <span>Drops {entry.geoDrop}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">Hunter target: {entry.killsRequired}</span>
                      </div>
                      <p className="font-body text-[15px] leading-[22px] text-on-surface-variant">
                        “{entry.hunterNote}”
                      </p>
                      <div className="flex items-center justify-between pt-gutter-xs">
                        <button
                          type="button"
                          onClick={() => onToggleDeciphered(entry.id)}
                          className="inline-flex items-center gap-gutter-sm px-3 py-2 min-h-[40px] rounded-[8px] border border-outline-variant bg-surface-container text-on-surface hover:border-primary hover:text-primary transition-colors duration-150 font-label text-[12px] tracking-[0.5px] uppercase cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[16px]">
                            {isDeciphered ? 'check_circle' : 'menu_book'}
                          </span>
                          <span>{isDeciphered ? 'Journal Deciphered' : 'Mark Deciphered'}</span>
                        </button>
                      </div>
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
