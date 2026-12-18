import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  HkThemeId,
  ScreenId,
  TRACKER_ITEMS,
} from './data/companionData';
import { OrnateCornerFlourishes } from './components/OrnateFrame';
import { ThemeBackdrop } from './components/ThemeBackdrop';
import { MainMenuScreen } from './screens/MainMenuScreen';
import { GuideHubScreen } from './screens/GuideHubScreen';
import { BestiaryScreen } from './screens/BestiaryScreen';
import { AreasScreen } from './screens/AreasScreen';
import { ItemsScreen } from './screens/ItemsScreen';
import { QuestsScreen } from './screens/QuestsScreen';
import { GameMapScreen } from './screens/GameMapScreen';
import { ProgressTrackerScreen } from './screens/ProgressTrackerScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { playHollowChime } from './utils/sound';

const VALID_THEMES: HkThemeId[] = ['void', 'lifeblood', 'grimm', 'godhome'];

function readInitialTheme(): HkThemeId {
  try {
    const stored = localStorage.getItem('hk_theme') as HkThemeId | null;
    if (stored && VALID_THEMES.includes(stored)) return stored;
  } catch {
    // ignore storage errors
  }
  return 'void';
}

function readInitialBoolean(key: string, fallback: boolean): boolean {
  try {
    const val = localStorage.getItem(key);
    if (val === 'true') return true;
    if (val === 'false') return false;
  } catch {
    // ignore
  }
  return fallback;
}

function readInitialTracker(): Record<string, boolean> {
  const defaults: Record<string, boolean> = {};
  for (const item of TRACKER_ITEMS) {
    defaults[item.id] = item.defaultChecked;
  }
  try {
    const raw = localStorage.getItem('hk_tracker_state');
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, boolean>;
      return { ...defaults, ...parsed };
    }
  } catch {
    // ignore
  }
  return defaults;
}

function readInitialRecord(key: string): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as Record<string, boolean>;
  } catch {
    // ignore
  }
  return {};
}

export default function App() {
  const [screen, setScreen] = useState<ScreenId>('main-menu');
  const [selectedMapPin, setSelectedMapPin] = useState<string>('hornet-protector');
  const [theme, setTheme] = useState<HkThemeId>(readInitialTheme);
  const [muted, setMuted] = useState<boolean>(() => readInitialBoolean('hk_muted', false));
  const [hideSpoilers, setHideSpoilers] = useState<boolean>(() =>
    readInitialBoolean('hk_hide_spoilers', true)
  );
  const [trackerState, setTrackerState] = useState<Record<string, boolean>>(readInitialTracker);
  const [decipheredBestiary, setDecipheredBestiary] = useState<Record<string, boolean>>(() =>
    readInitialRecord('hk_bestiary_deciphered')
  );
  const [completedQuests, setCompletedQuests] = useState<Record<string, boolean>>(() =>
    readInitialRecord('hk_quests_completed')
  );

  // Sync theme attribute to <html> and persist
  useEffect(() => {
    document.documentElement.setAttribute('data-hk-theme', theme);
    try {
      localStorage.setItem('hk_theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem('hk_muted', String(muted));
    } catch {
      // ignore
    }
  }, [muted]);

  useEffect(() => {
    try {
      localStorage.setItem('hk_hide_spoilers', String(hideSpoilers));
    } catch {
      // ignore
    }
  }, [hideSpoilers]);

  useEffect(() => {
    try {
      localStorage.setItem('hk_tracker_state', JSON.stringify(trackerState));
    } catch {
      // ignore
    }
  }, [trackerState]);

  useEffect(() => {
    try {
      localStorage.setItem('hk_bestiary_deciphered', JSON.stringify(decipheredBestiary));
    } catch {
      // ignore
    }
  }, [decipheredBestiary]);

  useEffect(() => {
    try {
      localStorage.setItem('hk_quests_completed', JSON.stringify(completedQuests));
    } catch {
      // ignore
    }
  }, [completedQuests]);

  const navigate = useCallback(
    (nextScreen: ScreenId, pinId?: string) => {
      playHollowChime('navigate', muted);
      if (pinId) {
        setSelectedMapPin(pinId);
      }
      setScreen(nextScreen);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [muted]
  );

  const handleSelectTheme = useCallback(
    (nextTheme: HkThemeId) => {
      setTheme(nextTheme);
      playHollowChime('theme', muted);
    },
    [muted]
  );

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      if (!next) {
        playHollowChime('toggle', false);
      }
      return next;
    });
  }, []);

  const handleToggleSpoilers = useCallback(() => {
    playHollowChime('toggle', muted);
    setHideSpoilers((prev) => !prev);
  }, [muted]);

  const handleToggleTrackerItem = useCallback(
    (id: string) => {
      playHollowChime('toggle', muted);
      setTrackerState((prev) => ({ ...prev, [id]: !prev[id] }));
    },
    [muted]
  );

  const handleToggleDeciphered = useCallback(
    (id: string) => {
      playHollowChime('toggle', muted);
      setDecipheredBestiary((prev) => ({ ...prev, [id]: !prev[id] }));
    },
    [muted]
  );

  const handleToggleQuest = useCallback(
    (id: string) => {
      playHollowChime('toggle', muted);
      setCompletedQuests((prev) => ({ ...prev, [id]: !prev[id] }));
    },
    [muted]
  );

  const handleInteract = useCallback(() => {
    playHollowChime('select', muted);
  }, [muted]);

  // Base 60% + checked tracker items (4 default checked => 64 / 112%)
  const completionPercent112 = useMemo(() => {
    const doneCount = TRACKER_ITEMS.filter((item) => Boolean(trackerState[item.id])).length;
    return 60 + doneCount;
  }, [trackerState]);

  return (
    <div className="min-h-screen w-full relative">
      <ThemeBackdrop theme={theme} />
      <OrnateCornerFlourishes />

      <div className="relative z-10 min-h-screen max-w-md md:max-w-3xl lg:max-w-5xl mx-auto px-page-margin py-gutter-xl flex flex-col">
        {screen === 'main-menu' && (
          <MainMenuScreen
            theme={theme}
            muted={muted}
            onToggleMute={handleToggleMute}
            onNavigate={(s) => navigate(s)}
            completionPercent112={completionPercent112}
          />
        )}

        {screen === 'guide' && (
          <GuideHubScreen onNavigate={navigate} onInteract={handleInteract} />
        )}

        {screen === 'bestiary' && (
          <BestiaryScreen
            decipheredIds={decipheredBestiary}
            onToggleDeciphered={handleToggleDeciphered}
            onNavigate={navigate}
            onInteract={handleInteract}
          />
        )}

        {screen === 'areas' && (
          <AreasScreen
            hideSpoilers={hideSpoilers}
            onNavigate={navigate}
            onInteract={handleInteract}
          />
        )}

        {screen === 'items' && (
          <ItemsScreen
            hideSpoilers={hideSpoilers}
            onNavigate={navigate}
            onInteract={handleInteract}
          />
        )}

        {screen === 'quests' && (
          <QuestsScreen
            hideSpoilers={hideSpoilers}
            completedQuests={completedQuests}
            onToggleQuest={handleToggleQuest}
            onNavigate={navigate}
            onInteract={handleInteract}
          />
        )}

        {screen === 'game-map' && (
          <GameMapScreen
            initialPinId={selectedMapPin}
            hideSpoilers={hideSpoilers}
            onNavigate={navigate}
            onInteract={handleInteract}
          />
        )}

        {screen === 'progress-tracker' && (
          <ProgressTrackerScreen
            checkedMap={trackerState}
            onToggleItem={handleToggleTrackerItem}
            onNavigate={navigate}
            onInteract={handleInteract}
          />
        )}

        {screen === 'settings' && (
          <SettingsScreen
            theme={theme}
            onSelectTheme={handleSelectTheme}
            hideSpoilers={hideSpoilers}
            onToggleSpoilers={handleToggleSpoilers}
            muted={muted}
            onToggleMute={handleToggleMute}
            onNavigate={(s) => navigate(s)}
          />
        )}
      </div>
    </div>
  );
}
