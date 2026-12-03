export type ActivityMode = 'jalan' | 'jogging' | 'lari';

export type CardTier =
  | 'Common'
  | 'UnCommon'
  | 'Rare'
  | 'UltraRare'
  | 'SuperRare'
  | 'UltraSuperRare'
  | 'Ekslusif';

export type CardCategory = 'Hewan Lucu' | 'Meme' | 'Mitologi' | 'Fantasy';

export type ThemeId = 'emerald' | 'cobalt' | 'tangerine' | 'violet' | 'rose';

export type AppPage = 'home' | 'quests' | 'spin' | 'settings';

export interface GameCard {
  id: string;
  dexNumber: number;
  name: string;
  tier: CardTier;
  category: CardCategory;
  species: string;
  flavor: string;
  bgFrom: string;
  bgTo: string;
  accentHex: string;
  customImage?: string;
}

export interface DailyQuest {
  id: string;
  mode: ActivityMode;
  title: string;
  description: string;
  targetMeters: number;
  progressMeters: number;
  rewardStepCoin: number;
  claimed: boolean;
}

export interface RoutePoint {
  lat: number;
  lng: number;
  timestamp: number;
}

export interface SpinOutcome {
  card: GameCard;
  isNew: boolean;
  exCoinEarned: number;
}

export interface AppSettings {
  theme: ThemeId;
  darkMode: boolean;
  morningReminderEnabled: boolean;
  soundEnabled: boolean;
  lastReminderDate: string;
}

export interface GameSaveData {
  dateKey: string;
  stepsToday: number;
  caloriesToday: number;
  distanceMetersToday: number;
  totalLifetimeSteps: number;
  stepCoins: number;
  exCoins: number;
  ownedCardIds: string[];
  dailyQuests: DailyQuest[];
  dailyExclusiveIds: string[];
  settings: AppSettings;
}

export const THEME_OPTIONS: { id: ThemeId; label: string; swatch: string }[] = [
  { id: 'emerald', label: 'Zamrud Aktif', swatch: '#059669' },
  { id: 'cobalt', label: 'Biru Samudra', swatch: '#2563eb' },
  { id: 'tangerine', label: 'Oranye Energi', swatch: '#ea580c' },
  { id: 'violet', label: 'Ungu Kosmik', swatch: '#7c3aed' },
  { id: 'rose', label: 'Mawar Neon', swatch: '#e11d48' },
];

export const ACTIVITY_MODE_META: Record<
  ActivityMode,
  {
    label: string;
    shortLabel: string;
    kcalPerStep: number;
    stepLengthMeters: number;
    simMetersPerTick: number;
  }
> = {
  jalan: {
    label: 'Berjalan Kaki',
    shortLabel: 'Jalan Cepat',
    kcalPerStep: 0.042,
    stepLengthMeters: 0.72,
    simMetersPerTick: 1.8,
  },
  jogging: {
    label: 'Jogging',
    shortLabel: 'Jogging',
    kcalPerStep: 0.064,
    stepLengthMeters: 0.95,
    simMetersPerTick: 2.8,
  },
  lari: {
    label: 'Berlari',
    shortLabel: 'Lari',
    kcalPerStep: 0.088,
    stepLengthMeters: 1.22,
    simMetersPerTick: 4.2,
  },
};
