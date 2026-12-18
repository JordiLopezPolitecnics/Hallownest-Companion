import React from 'react';
import { HkThemeId, ScreenId, THEME_OPTIONS } from '../data/companionData';
import { OrnateDivider } from '../components/OrnateFrame';
import { ScreenHeader } from '../components/ScreenHeader';
import { HollowIconBadge, HollowKnightIcon } from '../components/HollowKnightIcon';

interface SettingsScreenProps {
  theme: HkThemeId;
  onSelectTheme: (theme: HkThemeId) => void;
  hideSpoilers: boolean;
  onToggleSpoilers: () => void;
  muted: boolean;
  onToggleMute: () => void;
  onNavigate: (screen: ScreenId) => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  theme,
  onSelectTheme,
  hideSpoilers,
  onToggleSpoilers,
  muted,
  onToggleMute,
  onNavigate,
}) => {
  const activeThemeLabel = theme.charAt(0).toUpperCase() + theme.slice(1);

  return (
    <div className="flex flex-col gap-gutter-xl flex-1">
      <ScreenHeader
        title="Settings"
        backLabel="Back to Main Menu"
        onBack={() => onNavigate('main-menu')}
      />

      <main className="flex flex-col gap-gutter-xl flex-1">
        {/* Theme Selector */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-md">
            <h2 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
              App Theme
            </h2>
            <span className="font-label text-[12px] leading-[16px] tracking-[0.6px] font-medium text-primary uppercase">
              {activeThemeLabel}
            </span>
          </div>
          <p className="font-body text-[15px] leading-[22px] text-on-surface-variant">
            Changes the color palette and atmosphere across the entire companion app.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            {THEME_OPTIONS.map((opt) => {
              const active = theme === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSelectTheme(opt.id)}
                  aria-pressed={active}
                  className={`relative w-full p-gutter-lg rounded-[12px] bg-surface-container-low border flex flex-col gap-gutter-md text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-primary cursor-pointer ${
                    active ? 'border-primary' : 'border-outline-variant hover:border-primary'
                  }`}
                >
                  {active && (
                    <>
                      <span
                        className="pointer-events-none absolute top-1.5 left-1.5 w-2.5 h-2.5 border-t-2 border-l-2 border-primary"
                        aria-hidden="true"
                      />
                      <span
                        className="pointer-events-none absolute bottom-1.5 right-1.5 w-2.5 h-2.5 border-b-2 border-r-2 border-primary"
                        aria-hidden="true"
                      />
                    </>
                  )}

                  <div className="flex items-center justify-between gap-gutter-md w-full">
                    <div className="flex items-center gap-gutter-md min-w-0">
                      <HollowIconBadge
                        name={opt.icon}
                        size="md"
                        accentColor={opt.accentHex}
                      />
                      <div className="flex flex-col gap-gutter-xs min-w-0">
                        <h3 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
                          {opt.name}
                        </h3>
                        <p className="font-body text-[15px] leading-[22px] text-on-surface-variant">
                          {opt.subtitle}
                        </p>
                      </div>
                    </div>
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-outline-variant shrink-0"
                      style={{ backgroundColor: opt.accentHex }}
                      aria-hidden="true"
                    />
                  </div>

                  <div
                    className="grid grid-cols-5 gap-gutter-xs w-full"
                    aria-label={`${opt.name} 5-color palette`}
                  >
                    {opt.swatches.map((sw) => (
                      <span
                        key={sw.label}
                        className="h-5 rounded-[6px] border border-outline-variant"
                        style={{ backgroundColor: sw.hex }}
                        title={sw.label}
                      />
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Companion Preferences */}
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-title text-[18px] leading-[24px] font-semibold text-on-surface">
            Preferences
          </h2>
          <fieldset className="p-gutter-lg rounded-[12px] bg-surface-container-low border border-outline-variant flex flex-col gap-gutter-md">
            <legend className="font-label text-[12px] leading-[16px] tracking-[0.6px] font-medium text-primary uppercase px-gutter-xs">
              Companion
            </legend>

            <label className="flex items-center justify-between gap-gutter-md min-h-[40px] cursor-pointer">
              <span className="font-body text-[15px] leading-[22px] text-on-surface">
                Hide late-game lore spoilers
              </span>
              <span className="relative inline-flex items-center justify-center w-5 h-5 shrink-0">
                <input
                  type="checkbox"
                  checked={hideSpoilers}
                  onChange={onToggleSpoilers}
                  className="peer appearance-none w-5 h-5 rounded-[6px] bg-surface-container-lowest border border-outline checked:bg-primary checked:border-primary focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150 cursor-pointer"
                />
                <span className="pointer-events-none absolute text-on-primary opacity-0 peer-checked:opacity-100 transition-opacity duration-150">
                  <HollowKnightIcon name="notch-check" className="w-3.5 h-3.5" />
                </span>
              </span>
            </label>

            <label className="flex items-center justify-between gap-gutter-md min-h-[40px] cursor-pointer">
              <span className="font-body text-[15px] leading-[22px] text-on-surface">
                Mute ambient menu chimes
              </span>
              <span className="relative inline-flex items-center justify-center w-5 h-5 shrink-0">
                <input
                  type="checkbox"
                  checked={muted}
                  onChange={onToggleMute}
                  className="peer appearance-none w-5 h-5 rounded-[6px] bg-surface-container-lowest border border-outline checked:bg-primary checked:border-primary focus-visible:outline-2 focus-visible:outline-primary transition-colors duration-150 cursor-pointer"
                />
                <span className="pointer-events-none absolute text-on-primary opacity-0 peer-checked:opacity-100 transition-opacity duration-150">
                  <HollowKnightIcon name="notch-check" className="w-3.5 h-3.5" />
                </span>
              </span>
            </label>
          </fieldset>
        </section>
      </main>

      <OrnateDivider variant="footer" />
    </div>
  );
};
