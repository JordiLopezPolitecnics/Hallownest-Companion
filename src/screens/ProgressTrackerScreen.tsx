import React, { useState } from 'react';
import { ScreenId, TRACKER_ITEMS, TrackerCategory } from '../data/companionData';
import { ScreenHeader } from '../components/ScreenHeader';
import { KnightCompanion } from '../components/KnightCompanion';

interface ProgressTrackerScreenProps {
  checkedMap: Record<string, boolean>;
  onToggleItem: (id: string) => void;
  onNavigate: (screen: ScreenId, pinId?: string) => void;
  onInteract: () => void;
}

const TABS: Array<{ id: TrackerCategory; label: string; legend: string }> = [
  { id: 'charms', label: 'Charms', legend: 'Key Charms' },
  { id: 'upgrades', label: 'Upgrades', legend: 'Masks & Nail' },
  { id: 'bosses', label: 'Bosses', legend: 'Major Bosses' },
];

export const ProgressTrackerScreen: React.FC<ProgressTrackerScreenProps> = ({
  checkedMap,
  onToggleItem,
  onNavigate,
  onInteract,
}) => {
  const [activeTab, setActiveTab] = useState<TrackerCategory>('charms');

  const total = TRACKER_ITEMS.length;
  const done = TRACKER_ITEMS.filter((item) => Boolean(checkedMap[item.id])).length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  const activeTabMeta = TABS.find((t) => t.id === activeTab) || TABS[0];
  const visibleItems = TRACKER_ITEMS.filter((item) => item.category === activeTab);

  return (
    <div className="flex flex-col gap-gutter-lg flex-1">
      <ScreenHeader
        title="Progress Tracker"
        backLabel="Back to Main Menu"
        onBack={() => onNavigate('main-menu')}
        rightText={`${done} / ${total}`}
        rightAccent
      />

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg flex-1 items-start">
        {/* Left Column: Summary Card */}
        <section className="lg:col-span-5 relative p-gutter-lg rounded-[12px] bg-surface-container border border-outline-variant flex flex-col gap-gutter-sm">
          <span
            className="pointer-events-none absolute top-1.5 left-1.5 w-2.5 h-2.5 border-t border-l border-primary opacity-80"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-1.5 right-1.5 w-2.5 h-2.5 border-b border-r border-primary opacity-80"
            aria-hidden="true"
          />
          <div className="flex items-baseline justify-between">
            <span className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
              Completion
            </span>
            <span className="font-headline text-[28px] leading-[34px] font-semibold text-primary tabular-nums">
              {pct}%
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-surface-container-lowest border border-outline-variant overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-200"
              style={{ width: `${pct}%` }}
            />
          </div>
          <p className="font-body text-[15px] leading-[22px] text-on-surface-variant">
            Check off collectibles as you claim them across Hallownest.
          </p>
        </section>

        {/* Right Column: Category Tabs & Checklist Panels */}
        <div className="lg:col-span-7 w-full flex flex-col gap-gutter-lg">
          <div
            role="tablist"
            aria-label="Collectible categories"
            className="flex items-center gap-gutter-sm border-b border-outline-variant"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    onInteract();
                    setActiveTab(tab.id);
                  }}
                  className={`px-gutter-md py-gutter-sm min-h-[44px] border-b-2 font-label text-[13px] leading-[18px] tracking-[0.5px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-primary text-primary'
                      : 'border-transparent text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div role="tabpanel">
            <fieldset className="p-gutter-lg rounded-[12px] bg-surface-container-low border border-outline-variant flex flex-col gap-gutter-md">
              <legend className="font-label text-[12px] leading-[16px] tracking-[0.6px] font-medium text-primary uppercase px-gutter-xs">
                {activeTabMeta.legend}
              </legend>

              {visibleItems.map((item) => {
                const checked = Boolean(checkedMap[item.id]);
                return (
                  <label
                    key={item.id}
                    className="flex items-center justify-between gap-gutter-md min-h-[40px] cursor-pointer group"
                  >
                    <span className="flex items-center gap-gutter-md min-w-0">
                      <span className="relative inline-flex items-center justify-center w-5 h-5 shrink-0">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => onToggleItem(item.id)}
                          className="peer appearance-none w-5 h-5 rounded-[6px] bg-surface-container-lowest border border-outline checked:bg-primary checked:border-primary focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150 cursor-pointer"
                        />
                        <span
                          className="material-symbols-outlined pointer-events-none absolute text-[15px] text-on-primary opacity-0 peer-checked:opacity-100 transition-opacity duration-150"
                          aria-hidden="true"
                        >
                          check
                        </span>
                      </span>
                      <span className="font-body text-[15px] leading-[22px] text-on-surface group-hover:text-primary transition-colors duration-150">
                        {item.name}
                      </span>
                    </span>
                    <span className="font-label text-[12px] leading-[16px] tracking-[0.6px] font-medium text-outline whitespace-nowrap shrink-0">
                      {item.location}
                    </span>
                  </label>
                );
              })}
            </fieldset>
          </div>
        </div>
      </main>

      <KnightCompanion fallbackScreen="game-map" onNavigate={onNavigate} onInteract={onInteract} />
    </div>
  );
};
