import { useCallback, useEffect, useState } from 'react';
import {
  ALL_CARDS,
  EXCLUSIVE_CARD_PRICE,
  getDailyExclusiveCardIds,
  rollGachaCard,
} from '../data/cards';
import { generateDailyQuests, getLocalDateKey } from '../data/quests';
import {
  ACTIVITY_MODE_META,
  ActivityMode,
  AppSettings,
  GameSaveData,
  SpinOutcome,
  ThemeId,
} from '../types/game';
import { playCardRevealSound, playQuestClaimSound, playSpinStartSound } from '../utils/sound';

const STORAGE_KEY = 'stepspin_save_v1';

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'emerald',
  darkMode: false,
  morningReminderEnabled: true,
  soundEnabled: true,
  lastReminderDate: '',
};

function createInitialSave(dateKey: string): GameSaveData {
  return {
    dateKey,
    stepsToday: 0,
    caloriesToday: 0,
    distanceMetersToday: 0,
    totalLifetimeSteps: 0,
    stepCoins: 25, // Starter coins so player can experience Spin right away
    exCoins: 0,
    ownedCardIds: [],
    dailyQuests: generateDailyQuests(dateKey),
    dailyExclusiveIds: getDailyExclusiveCardIds(dateKey),
    settings: DEFAULT_SETTINGS,
  };
}

function loadSaveData(): GameSaveData {
  const todayKey = getLocalDateKey();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialSave(todayKey);
    const parsed = JSON.parse(raw) as Partial<GameSaveData>;
    const settings: AppSettings = {
      ...DEFAULT_SETTINGS,
      ...(parsed.settings || {}),
    };
    if (parsed.dateKey !== todayKey) {
      return {
        dateKey: todayKey,
        stepsToday: 0,
        caloriesToday: 0,
        distanceMetersToday: 0,
        totalLifetimeSteps: parsed.totalLifetimeSteps ?? 0,
        stepCoins: parsed.stepCoins ?? 25,
        exCoins: parsed.exCoins ?? 0,
        ownedCardIds: Array.isArray(parsed.ownedCardIds) ? parsed.ownedCardIds : [],
        dailyQuests: generateDailyQuests(todayKey),
        dailyExclusiveIds: getDailyExclusiveCardIds(todayKey),
        settings,
      };
    }
    return {
      dateKey: todayKey,
      stepsToday: parsed.stepsToday ?? 0,
      caloriesToday: parsed.caloriesToday ?? 0,
      distanceMetersToday: parsed.distanceMetersToday ?? 0,
      totalLifetimeSteps: parsed.totalLifetimeSteps ?? 0,
      stepCoins: parsed.stepCoins ?? 25,
      exCoins: parsed.exCoins ?? 0,
      ownedCardIds: Array.isArray(parsed.ownedCardIds) ? parsed.ownedCardIds : [],
      dailyQuests:
        Array.isArray(parsed.dailyQuests) && parsed.dailyQuests.length > 0
          ? parsed.dailyQuests
          : generateDailyQuests(todayKey),
      dailyExclusiveIds:
        Array.isArray(parsed.dailyExclusiveIds) && parsed.dailyExclusiveIds.length === 3
          ? parsed.dailyExclusiveIds
          : getDailyExclusiveCardIds(todayKey),
      settings,
    };
  } catch {
    return createInitialSave(todayKey);
  }
}

export function useGameState() {
  const [state, setState] = useState<GameSaveData>(loadSaveData);
  const [morningBannerVisible, setMorningBannerVisible] = useState(false);

  // Persist changes locally for offline play
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  // Apply theme & dark mode to root element
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', state.settings.theme);
    if (state.settings.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.settings.theme, state.settings.darkMode]);

  // Check midnight reset (00:00) and 06:00 AM daily reminder every 15 seconds
  useEffect(() => {
    const checkSchedules = () => {
      const now = new Date();
      const todayKey = getLocalDateKey(now);

      setState((prev) => {
        let next = prev;
        if (prev.dateKey !== todayKey) {
          next = {
            ...prev,
            dateKey: todayKey,
            stepsToday: 0,
            caloriesToday: 0,
            distanceMetersToday: 0,
            dailyQuests: generateDailyQuests(todayKey),
            dailyExclusiveIds: getDailyExclusiveCardIds(todayKey),
          };
        }

        if (
          next.settings.morningReminderEnabled &&
          now.getHours() >= 6 &&
          next.settings.lastReminderDate !== todayKey
        ) {
          setMorningBannerVisible(true);
          if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
            try {
              new Notification('StepSpin!', {
                body: 'Jangan lupa berjalan ya hari ini',
                icon: '/pwa-192x192.png',
              });
            } catch {
              // Ignore if Notification constructor blocked in WebView
            }
          }
          return {
            ...next,
            settings: {
              ...next.settings,
              lastReminderDate: todayKey,
            },
          };
        }

        return next;
      });
    };

    checkSchedules();
    const timer = window.setInterval(checkSchedules, 15000);
    return () => window.clearInterval(timer);
  }, []);

  const recordMovement = useCallback((mode: ActivityMode, metersDelta: number, stepsOverride?: number) => {
    if (metersDelta <= 0 && !stepsOverride) return;
    const meta = ACTIVITY_MODE_META[mode];
    const stepsAdded = stepsOverride ?? Math.max(1, Math.round(metersDelta / meta.stepLengthMeters));
    const caloriesAdded = stepsAdded * meta.kcalPerStep;

    setState((prev) => ({
      ...prev,
      stepsToday: prev.stepsToday + stepsAdded,
      caloriesToday: prev.caloriesToday + caloriesAdded,
      distanceMetersToday: prev.distanceMetersToday + metersDelta,
      totalLifetimeSteps: prev.totalLifetimeSteps + stepsAdded,
      dailyQuests: prev.dailyQuests.map((q) => {
        if (q.mode !== mode || q.claimed) return q;
        return {
          ...q,
          progressMeters: Math.min(q.targetMeters, q.progressMeters + metersDelta),
        };
      }),
    }));
  }, []);

  const claimQuest = useCallback((questId: string) => {
    setState((prev) => {
      const target = prev.dailyQuests.find((q) => q.id === questId);
      if (!target || target.claimed || target.progressMeters < target.targetMeters) {
        return prev;
      }
      playQuestClaimSound(prev.settings.soundEnabled);
      return {
        ...prev,
        stepCoins: prev.stepCoins + target.rewardStepCoin,
        dailyQuests: prev.dailyQuests.map((q) =>
          q.id === questId ? { ...q, claimed: true } : q
        ),
      };
    });
  }, []);

  const performSpin = useCallback((count: 1 | 3 | 5): SpinOutcome[] | null => {
    const cost = count * 5;
    if (state.stepCoins < cost) return null;

    playSpinStartSound(state.settings.soundEnabled);

    const outcomes: SpinOutcome[] = [];
    const currentOwned = new Set(state.ownedCardIds);
    let earnedEx = 0;

    for (let i = 0; i < count; i++) {
      const card = rollGachaCard();
      const isDuplicate = currentOwned.has(card.id);
      if (isDuplicate) {
        earnedEx += 1;
        outcomes.push({ card, isNew: false, exCoinEarned: 1 });
      } else {
        currentOwned.add(card.id);
        outcomes.push({ card, isNew: true, exCoinEarned: 0 });
      }
    }

    const hasHighTier = outcomes.some(
      (o) =>
        o.card.tier === 'UltraRare' ||
        o.card.tier === 'SuperRare' ||
        o.card.tier === 'UltraSuperRare'
    );
    window.setTimeout(() => {
      playCardRevealSound(state.settings.soundEnabled, hasHighTier);
    }, 550);

    setState((prev) => {
      if (prev.stepCoins < cost) return prev;
      return {
        ...prev,
        stepCoins: prev.stepCoins - cost,
        exCoins: prev.exCoins + earnedEx,
        ownedCardIds: Array.from(currentOwned),
      };
    });

    return outcomes;
  }, [state.stepCoins, state.ownedCardIds, state.settings.soundEnabled]);

  const redeemExclusiveCard = useCallback((cardId: string): boolean => {
    const card = ALL_CARDS.find((c) => c.id === cardId && c.tier === 'Ekslusif');
    if (!card) return false;
    if (state.ownedCardIds.includes(cardId)) return false;
    if (state.exCoins < EXCLUSIVE_CARD_PRICE) return false;

    playCardRevealSound(state.settings.soundEnabled, true);
    setState((prev) => {
      if (prev.ownedCardIds.includes(cardId) || prev.exCoins < EXCLUSIVE_CARD_PRICE) {
        return prev;
      }
      return {
        ...prev,
        exCoins: prev.exCoins - EXCLUSIVE_CARD_PRICE,
        ownedCardIds: [...prev.ownedCardIds, cardId],
      };
    });
    return true;
  }, [state.ownedCardIds, state.exCoins, state.settings.soundEnabled]);

  const setTheme = useCallback((theme: ThemeId) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, theme },
    }));
  }, []);

  const toggleDarkMode = useCallback(() => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, darkMode: !prev.settings.darkMode },
    }));
  }, []);

  const toggleMorningReminder = useCallback(async () => {
    const nextValue = !state.settings.morningReminderEnabled;
    if (nextValue && typeof Notification !== 'undefined' && Notification.permission === 'default') {
      try {
        await Notification.requestPermission();
      } catch {
        // Ignore permission prompt errors
      }
    }
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, morningReminderEnabled: nextValue },
    }));
  }, [state.settings.morningReminderEnabled]);

  const toggleSound = useCallback(() => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, soundEnabled: !prev.settings.soundEnabled },
    }));
  }, []);

  const triggerTestNotification = useCallback(async () => {
    setMorningBannerVisible(true);
    if (typeof Notification !== 'undefined') {
      if (Notification.permission === 'default') {
        try {
          await Notification.requestPermission();
        } catch {
          // Ignore
        }
      }
      if (Notification.permission === 'granted') {
        try {
          new Notification('StepSpin! · 06:00 Pagi', {
            body: 'Jangan lupa berjalan ya hari ini',
            icon: '/pwa-192x192.png',
          });
        } catch {
          // Fallback to in-app banner already visible
        }
      }
    }
  }, []);

  const dismissMorningBanner = useCallback(() => {
    setMorningBannerVisible(false);
  }, []);

  return {
    state,
    morningBannerVisible,
    dismissMorningBanner,
    recordMovement,
    claimQuest,
    performSpin,
    redeemExclusiveCard,
    setTheme,
    toggleDarkMode,
    toggleMorningReminder,
    toggleSound,
    triggerTestNotification,
  };
}
