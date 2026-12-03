import { ActivityMode, DailyQuest } from '../types/game';

interface QuestTemplate {
  mode: ActivityMode;
  targetMeters: number;
  rewardStepCoin: number;
  title: string;
  description: string;
}

// A. Berjalan kaki 5-10 meter mendapat 5-20 koin
const WALK_TEMPLATES: QuestTemplate[] = [
  { mode: 'jalan', targetMeters: 5, rewardStepCoin: 5, title: 'Langkah Awal Santai', description: 'Berjalan kaki sejauh 5 meter' },
  { mode: 'jalan', targetMeters: 6, rewardStepCoin: 8, title: 'Pemanasan Pagi', description: 'Berjalan kaki sejauh 6 meter' },
  { mode: 'jalan', targetMeters: 8, rewardStepCoin: 14, title: 'Jalan Kaki Segar', description: 'Berjalan kaki sejauh 8 meter' },
  { mode: 'jalan', targetMeters: 10, rewardStepCoin: 20, title: 'Jalan Cepat 10M', description: 'Berjalan kaki sejauh 10 meter' },
];

// B. Berlari 5-20 meter mendapat 15-35 koin
const RUN_TEMPLATES: QuestTemplate[] = [
  { mode: 'lari', targetMeters: 5, rewardStepCoin: 15, title: 'Sprint Mini 5M', description: 'Berlari sejauh 5 meter' },
  { mode: 'lari', targetMeters: 10, rewardStepCoin: 22, title: 'Lari Kilat 10M', description: 'Berlari sejauh 10 meter' },
  { mode: 'lari', targetMeters: 15, rewardStepCoin: 28, title: 'Pacu Adrenalin 15M', description: 'Berlari sejauh 15 meter' },
  { mode: 'lari', targetMeters: 20, rewardStepCoin: 35, title: 'Sprint Penuh 20M', description: 'Berlari sejauh 20 meter' },
];

// C. Jogging 5 meter - 50 kilometer mendapat 5-100 koin
const JOG_SHORT_TEMPLATES: QuestTemplate[] = [
  { mode: 'jogging', targetMeters: 5, rewardStepCoin: 5, title: 'Jogging Ringan 5M', description: 'Jogging sejauh 5 meter' },
  { mode: 'jogging', targetMeters: 10, rewardStepCoin: 10, title: 'Jogging Pagi 10M', description: 'Jogging sejauh 10 meter' },
  { mode: 'jogging', targetMeters: 50, rewardStepCoin: 25, title: 'Jogging Taman 50M', description: 'Jogging sejauh 50 meter' },
  { mode: 'jogging', targetMeters: 100, rewardStepCoin: 40, title: 'Jogging Lintasan 100M', description: 'Jogging sejauh 100 meter' },
];

const JOG_LONG_TEMPLATES: QuestTemplate[] = [
  { mode: 'jogging', targetMeters: 1000, rewardStepCoin: 55, title: 'Jogging 1 Kilometer', description: 'Jogging sejauh 1 kilometer' },
  { mode: 'jogging', targetMeters: 5000, rewardStepCoin: 70, title: 'Jogging 5 Kilometer', description: 'Jogging sejauh 5 kilometer' },
  { mode: 'jogging', targetMeters: 10000, rewardStepCoin: 85, title: 'Jogging 10 Kilometer', description: 'Jogging sejauh 10 kilometer' },
  { mode: 'jogging', targetMeters: 50000, rewardStepCoin: 100, title: 'Maraton Ultra 50 KM', description: 'Jogging sejauh 50 kilometer' },
];

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function generateDailyQuests(dateKey: string): DailyQuest[] {
  const walk1 = WALK_TEMPLATES[0];
  const walk2 = pickRandom(WALK_TEMPLATES.slice(1));
  const run1 = pickRandom(RUN_TEMPLATES.slice(0, 2));
  const run2 = pickRandom(RUN_TEMPLATES.slice(2));
  const jogShort = pickRandom(JOG_SHORT_TEMPLATES);
  const jogLong = pickRandom(JOG_LONG_TEMPLATES);

  const selected = [walk1, walk2, run1, run2, jogShort, jogLong];
  return selected.map((tpl, idx) => ({
    id: `${dateKey}-q-${idx + 1}`,
    mode: tpl.mode,
    title: tpl.title,
    description: tpl.description,
    targetMeters: tpl.targetMeters,
    progressMeters: 0,
    rewardStepCoin: tpl.rewardStepCoin,
    claimed: false,
  }));
}

export function formatDistanceLabel(meters: number): string {
  if (meters >= 1000) {
    const km = meters / 1000;
    return `${Number.isInteger(km) ? km : km.toFixed(2)} km`;
  }
  return `${Math.round(meters)} m`;
}

export function getTimeUntilMidnight(): string {
  const now = new Date();
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const diff = Math.max(0, midnight.getTime() - now.getTime());
  const hrs = Math.floor(diff / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
