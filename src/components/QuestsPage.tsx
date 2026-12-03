import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, Coins } from 'lucide-react';
import { formatDistanceLabel, getTimeUntilMidnight } from '../data/quests';
import { ACTIVITY_MODE_META, DailyQuest } from '../types/game';

interface QuestsPageProps {
  quests: DailyQuest[];
  stepCoins: number;
  onClaimQuest: (questId: string) => void;
}

export const QuestsPage: React.FC<QuestsPageProps> = ({
  quests,
  stepCoins,
  onClaimQuest,
}) => {
  const [countdown, setCountdown] = useState(getTimeUntilMidnight);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getTimeUntilMidnight());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const completedCount = quests.filter((q) => q.claimed).length;

  return (
    <div className="space-y-4">
      {/* Header Misi Harian */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Misi Harian
            </h1>
            <div className="mt-1 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span>{completedCount}/{quests.length} selesai</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-mono-num">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Reset 00:00 ({countdown})
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 px-3 py-2">
            <Coins className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-[10px] font-medium text-amber-800 dark:text-amber-300 leading-none">
                StepCoin
              </p>
              <p className="font-mono-num text-sm font-bold text-amber-950 dark:text-amber-100 leading-tight">
                {stepCoins.toLocaleString('id-ID')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Daftar Misi Harian */}
      <section className="space-y-3" aria-label="Daftar Misi Harian">
        {quests.map((quest) => {
          const pct = Math.min(100, Math.round((quest.progressMeters / quest.targetMeters) * 100));
          const isReady = quest.progressMeters >= quest.targetMeters && !quest.claimed;
          const modeLabel = ACTIVITY_MODE_META[quest.mode].label;

          return (
            <article
              key={quest.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-base font-bold text-slate-900 dark:text-white truncate">
                    {quest.title}
                  </h2>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <span>{modeLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{quest.description}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-amber-700 dark:text-amber-400">
                      +{quest.rewardStepCoin} StepCoin
                    </span>
                  </div>
                </div>

                {quest.claimed ? (
                  <div className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 shrink-0">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Diklaim</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={!isReady}
                    onClick={() => onClaimQuest(quest.id)}
                    className={`min-h-[42px] rounded-xl px-4 py-2 text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                      isReady
                        ? 'text-white shadow-xs active:scale-[0.97]'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed'
                    }`}
                    style={isReady ? { backgroundColor: 'var(--accent)' } : undefined}
                  >
                    {isReady ? 'Klaim Koin' : 'Belum Selesai'}
                  </button>
                )}
              </div>

              {/* Progress Bar */}
              <div className="mt-3">
                <div className="mb-1 flex items-center justify-between font-mono-num text-xs text-slate-600 dark:text-slate-300">
                  <span>
                    {formatDistanceLabel(quest.progressMeters)} / {formatDistanceLabel(quest.targetMeters)}
                  </span>
                  <span>{pct}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: quest.claimed ? '#10b981' : 'var(--accent)',
                    }}
                  />
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
};
