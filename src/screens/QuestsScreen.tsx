import React, { useState } from 'react';
import { QUEST_ENTRIES, ScreenId } from '../data/companionData';
import { CardCornerTicks } from '../components/OrnateFrame';
import { ScreenHeader } from '../components/ScreenHeader';
import { KnightCompanion } from '../components/KnightCompanion';
import { HollowIconBadge, HollowKnightIcon } from '../components/HollowKnightIcon';

interface QuestsScreenProps {
  hideSpoilers: boolean;
  completedQuests: Record<string, boolean>;
  onToggleQuest: (id: string) => void;
  onNavigate: (screen: ScreenId, pinId?: string) => void;
  onInteract: () => void;
}

export const QuestsScreen: React.FC<QuestsScreenProps> = ({
  hideSpoilers,
  completedQuests,
  onToggleQuest,
  onNavigate,
  onInteract,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  return (
    <div className="flex flex-col gap-gutter-lg flex-1">
      <ScreenHeader
        title="Quests"
        backLabel="Back to Guide"
        onBack={() => onNavigate('guide')}
        rightText="5 / 18"
      />

      <main className="flex flex-col gap-gutter-lg flex-1">
        <p className="font-body text-[15px] leading-[22px] text-on-surface-variant">
          Wanderer tasks and NPC arcs paired with their home area’s theme symbol.
        </p>

        <div className="relative">
          <CardCornerTicks allFour />
          <ul className="divide-y divide-outline-variant border border-outline-variant rounded-[12px] bg-surface-container-low overflow-hidden">
            {QUEST_ENTRIES.map((quest) => {
              const isExpanded = expandedId === quest.id;
              const isDone = Boolean(completedQuests[quest.id]);
              const spoilerHidden = Boolean(hideSpoilers && quest.isLateGameSpoiler && !revealedIds[quest.id]);

              return (
                <li key={quest.id} className="transition-colors duration-150">
                  <button
                    type="button"
                    onClick={() => {
                      onInteract();
                      setExpandedId(isExpanded ? null : quest.id);
                    }}
                    aria-expanded={isExpanded}
                    className="w-full p-gutter-lg flex items-center gap-gutter-md text-left hover:bg-surface-container transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
                  >
                    <HollowIconBadge
                      name={isDone ? 'quest-done' : quest.icon}
                      size="md"
                      completed={isDone}
                    />
                    <div className="flex flex-col gap-gutter-xs flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-gutter-sm">
                        <span
                          className={`font-title text-[18px] leading-[24px] font-semibold ${
                            isDone ? 'text-on-surface-variant line-through' : 'text-on-surface'
                          }`}
                        >
                          {quest.title}
                        </span>
                        <span className="font-label text-[12px] leading-[16px] tracking-[0.6px] font-medium text-outline uppercase whitespace-nowrap shrink-0">
                          {quest.region}
                        </span>
                      </div>
                      <span className="font-body text-[15px] leading-[22px] text-on-surface-variant">
                        {quest.summary}
                      </span>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-gutter-lg pb-gutter-lg pt-gutter-xs flex flex-col gap-gutter-sm bg-surface-container/50 border-t border-outline-variant/60">
                      {spoilerHidden ? (
                        <div className="flex items-center justify-between gap-gutter-sm py-1">
                          <span className="font-body text-[15px] text-on-surface-variant">
                            Late-game quest steps hidden by companion preferences.
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedIds((prev) => ({ ...prev, [quest.id]: true }))
                            }
                            className="font-label text-[12px] text-primary uppercase whitespace-nowrap px-3 py-2 rounded-[8px] border border-outline-variant hover:border-primary cursor-pointer"
                          >
                            Reveal
                          </button>
                        </div>
                      ) : (
                        <>
                          <p className="font-body text-[14px] leading-[20px] text-outline">
                            Reward: {quest.reward}
                          </p>
                          <p className="font-body text-[15px] leading-[22px] text-on-surface-variant">
                            {quest.steps}
                          </p>
                        </>
                      )}

                      <div>
                        <button
                          type="button"
                          onClick={() => onToggleQuest(quest.id)}
                          className="inline-flex items-center gap-gutter-sm px-3 py-2 min-h-[40px] rounded-[8px] border border-outline-variant bg-surface-container text-on-surface hover:border-primary hover:text-primary transition-colors duration-150 font-label text-[12px] tracking-[0.5px] uppercase cursor-pointer"
                        >
                          {isDone ? (
                            <HollowKnightIcon name="quest-done" className="w-4 h-4" />
                          ) : (
                            <span
                              className="w-3 h-3 rotate-45 border border-outline inline-block"
                              aria-hidden="true"
                            />
                          )}
                          <span>{isDone ? 'Completed' : 'Mark Complete'}</span>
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
