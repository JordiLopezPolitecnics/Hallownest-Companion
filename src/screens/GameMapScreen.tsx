import React, { useEffect, useState } from 'react';
import { MAP_PINS, MapPin, MapPinCategory, ScreenId } from '../data/companionData';
import { CardCornerTicks } from '../components/OrnateFrame';
import { ScreenHeader } from '../components/ScreenHeader';
import { KnightCompanion } from '../components/KnightCompanion';

interface GameMapScreenProps {
  initialPinId?: string;
  hideSpoilers: boolean;
  onNavigate: (screen: ScreenId, pinId?: string) => void;
  onInteract: () => void;
}

type FilterValue = 'all' | MapPinCategory;

const FILTERS: Array<{ value: FilterValue; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'location', label: 'Locations' },
  { value: 'boss', label: 'Bosses' },
  { value: 'shop', label: 'Shops' },
];

export const GameMapScreen: React.FC<GameMapScreenProps> = ({
  initialPinId,
  hideSpoilers,
  onNavigate,
  onInteract,
}) => {
  const [filter, setFilter] = useState<FilterValue>('all');
  const [selectedPinId, setSelectedPinId] = useState<string>(
    initialPinId || 'hornet-protector'
  );
  const [revealedPinIds, setRevealedPinIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (initialPinId && MAP_PINS.some((p) => p.id === initialPinId)) {
      setSelectedPinId(initialPinId);
      setFilter('all');
    }
  }, [initialPinId]);

  const visiblePins = MAP_PINS.filter(
    (pin) => filter === 'all' || pin.type === filter
  );

  const selectedPin: MapPin =
    visiblePins.find((p) => p.id === selectedPinId) ||
    MAP_PINS.find((p) => p.id === selectedPinId) ||
    visiblePins[0] ||
    MAP_PINS[0];

  const isSelectedSpoilerHidden = Boolean(
    hideSpoilers && selectedPin.isLateGameSpoiler && !revealedPinIds[selectedPin.id]
  );

  const getPinFill = (type: MapPinCategory) => {
    if (type === 'location') return 'var(--hk-primary)';
    if (type === 'boss') return 'var(--hk-error)';
    return 'var(--hk-tertiary)';
  };

  return (
    <div className="flex flex-col gap-gutter-lg flex-1">
      <ScreenHeader
        title="Game Map"
        backLabel="Back to Main Menu"
        onBack={() => onNavigate('main-menu')}
        rightText={`${visiblePins.length} ${visiblePins.length === 1 ? 'Pin' : 'Pins'}`}
      />

      {/* Marker Category Filter Tabs */}
      <div className="w-full">
        <div
          role="tablist"
          aria-label="Map marker filters"
          className="flex items-center gap-gutter-sm border-b border-outline-variant overflow-x-auto"
        >
          {FILTERS.map((f) => {
            const active = filter === f.value;
            return (
              <button
                key={f.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  onInteract();
                  setFilter(f.value);
                  const nextVisible = MAP_PINS.filter(
                    (p) => f.value === 'all' || p.type === f.value
                  );
                  if (nextVisible.length > 0 && !nextVisible.some((p) => p.id === selectedPinId)) {
                    setSelectedPinId(nextVisible[0].id);
                  }
                }}
                className={`px-gutter-md py-gutter-sm min-h-[44px] border-b-2 font-label text-[13px] leading-[18px] tracking-[0.5px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'border-primary text-primary'
                    : 'border-transparent text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Interactive Map Stage + Detail Column */}
      <main className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg flex-1 items-start">
        {/* Map Stage */}
        <div className="lg:col-span-7 relative w-full rounded-[12px] bg-surface-container-lowest border border-outline-variant overflow-hidden p-gutter-md">
          <CardCornerTicks allFour />

          <svg viewBox="0 0 340 300" className="w-full h-auto block" role="img" aria-label="Interactive map of Hallownest">
            {/* Minimalist Region Silhouettes */}
            <g stroke="var(--hk-outline-variant)" strokeWidth="1.2" fill="var(--hk-surface-low)">
              <rect x="115" y="18" width="110" height="32" rx="6" />
              <rect x="105" y="64" width="130" height="46" rx="6" />
              <rect x="20" y="68" width="72" height="58" rx="6" />
              <rect x="70" y="126" width="90" height="56" rx="6" />
              <rect x="176" y="122" width="115" height="62" rx="6" />
              <rect x="18" y="196" width="96" height="54" rx="6" />
              <rect x="132" y="200" width="92" height="44" rx="6" />
              <rect x="240" y="196" width="82" height="54" rx="6" />
            </g>

            {/* Subtle Transit Lines */}
            <g stroke="var(--hk-outline)" strokeWidth="1" strokeDasharray="3 3" opacity="0.5">
              <line x1="170" y1="50" x2="170" y2="64" />
              <line x1="105" y1="92" x2="92" y2="92" />
              <line x1="140" y1="110" x2="140" y2="126" />
              <line x1="160" y1="152" x2="176" y2="152" />
              <line x1="114" y1="222" x2="132" y2="222" />
              <line x1="224" y1="222" x2="240" y2="222" />
            </g>

            {/* Region Labels */}
            <g fill="var(--hk-outline)" fontFamily="Cinzel, serif" fontSize="7.5" fontWeight="600">
              <text x="170" y="37" textAnchor="middle">DIRTMOUTH</text>
              <text x="170" y="90" textAnchor="middle">CROSSROADS</text>
              <text x="56" y="100" textAnchor="middle">GREENPATH</text>
              <text x="115" y="158" textAnchor="middle">FUNGAL</text>
              <text x="233" y="156" textAnchor="middle">CITY OF TEARS</text>
              <text x="66" y="226" textAnchor="middle">DEEPNEST</text>
              <text x="178" y="225" textAnchor="middle">BASIN</text>
              <text x="281" y="226" textAnchor="middle">EDGE</text>
            </g>

            {/* Interactive Markers */}
            <g>
              {visiblePins.map((pin) => {
                const isSelected = selectedPin.id === pin.id;
                const pinFill = getPinFill(pin.type);
                return (
                  <g
                    key={pin.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`${pin.title} in ${pin.region}`}
                    aria-pressed={isSelected}
                    onClick={() => {
                      onInteract();
                      setSelectedPinId(pin.id);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onInteract();
                        setSelectedPinId(pin.id);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    <circle cx={pin.cx} cy={pin.cy} r="13" fill="transparent" />
                    {isSelected && (
                      <circle
                        cx={pin.cx}
                        cy={pin.cy}
                        r="10"
                        fill="none"
                        stroke={pinFill}
                        strokeWidth="1.5"
                        strokeOpacity="0.85"
                      />
                    )}
                    <circle
                      cx={pin.cx}
                      cy={pin.cy}
                      r="6"
                      fill={pinFill}
                      stroke="var(--hk-surface)"
                      strokeWidth="1.5"
                    />
                  </g>
                );
              })}
            </g>
          </svg>

          {/* Minimal Legend */}
          <div className="flex items-center justify-between pt-gutter-md mt-gutter-sm border-t border-outline-variant">
            <div className="flex items-center gap-gutter-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-primary inline-block" aria-hidden="true" />
              <span className="font-label text-[12px] leading-[16px] tracking-[0.6px] font-medium text-on-surface-variant">
                Location
              </span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-error inline-block" aria-hidden="true" />
              <span className="font-label text-[12px] leading-[16px] tracking-[0.6px] font-medium text-on-surface-variant">
                Boss
              </span>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-tertiary inline-block" aria-hidden="true" />
              <span className="font-label text-[12px] leading-[16px] tracking-[0.6px] font-medium text-on-surface-variant">
                Shop
              </span>
            </div>
          </div>
        </div>

        {/* Selected Marker Detail Card + Companion */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg w-full h-full">
          <article className="p-gutter-lg rounded-[12px] bg-surface-container border border-outline-variant flex flex-col gap-gutter-sm">
            <header className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
                {selectedPin.title}
              </h2>
              <span className="font-label text-[12px] leading-[16px] tracking-[0.6px] font-medium text-primary uppercase whitespace-nowrap shrink-0">
                {selectedPin.region}
              </span>
            </header>

            {isSelectedSpoilerHidden ? (
              <div className="flex items-center justify-between gap-gutter-sm">
                <p className="font-body text-[15px] leading-[22px] text-on-surface-variant">
                  Late-game marker note hidden.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setRevealedPinIds((prev) => ({ ...prev, [selectedPin.id]: true }))
                  }
                  className="font-label text-[12px] text-primary uppercase px-3 py-1.5 rounded-[8px] border border-outline-variant hover:border-primary cursor-pointer"
                >
                  Reveal
                </button>
              </div>
            ) : (
              <p className="font-body text-[15px] leading-[22px] text-on-surface-variant">
                {selectedPin.note}
              </p>
            )}
          </article>

          <KnightCompanion fallbackScreen="guide" onNavigate={onNavigate} onInteract={onInteract} />
        </div>
      </main>
    </div>
  );
};
