import React, { useState } from 'react';
import { Footprints, Flame, Play, Pause, Plus, Navigation, Zap } from 'lucide-react';
import { ACTIVITY_MODE_META, ActivityMode, RoutePoint } from '../types/game';
import { GoogleStepMap } from './GoogleStepMap';

interface HomePageProps {
  stepsToday: number;
  caloriesToday: number;
  distanceMetersToday: number;
  mode: ActivityMode;
  onChangeMode: (mode: ActivityMode) => void;
  isTracking: boolean;
  isSimulatingWalk: boolean;
  gpsStatus: 'idle' | 'active' | 'denied' | 'unavailable';
  currentPosition: { lat: number; lng: number };
  routePath: RoutePoint[];
  isOnline: boolean;
  quotaExceeded: boolean;
  onToggleTracking: () => void;
  onToggleSimulation: () => void;
  onQuickSimulate: (meters: number) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  stepsToday,
  caloriesToday,
  distanceMetersToday,
  mode,
  onChangeMode,
  isTracking,
  isSimulatingWalk,
  gpsStatus,
  currentPosition,
  routePath,
  isOnline,
  quotaExceeded,
  onToggleTracking,
  onToggleSimulation,
  onQuickSimulate,
}) => {
  const [logoFailed, setLogoFailed] = useState(false);

  const dailyStepGoal = 6000;
  const dailyCalGoal = 300;
  const stepRatio = Math.min(1, stepsToday / dailyStepGoal);
  const calRatio = Math.min(1, caloriesToday / dailyCalGoal);

  const outerRadius = 46;
  const innerRadius = 35;
  const outerCirc = 2 * Math.PI * outerRadius;
  const innerCirc = 2 * Math.PI * innerRadius;

  const distanceKm = distanceMetersToday / 1000;

  return (
    <div className="space-y-5">
      {/* Logo Banner */}
      <section className="flex flex-col items-center text-center pt-1">
        <div className="flex items-center gap-3">
          {!logoFailed ? (
            <img
              src="/src/assets/images/stepspin_logo_emblem_1795888472746.jpg"
              alt="Logo StepSpin!"
              referrerPolicy="no-referrer"
              onError={() => setLogoFailed(true)}
              className="h-14 w-14 rounded-2xl object-cover shadow-md border border-slate-200 dark:border-slate-700"
            />
          ) : (
            <div
              className="flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-md"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <Footprints className="h-7 w-7" aria-hidden="true" />
            </div>
          )}
          <div className="text-left">
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
              StepSpin!
            </h1>
            <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              Lacak Langkah · Raih StepCoin · Koleksi Kartu
            </p>
          </div>
        </div>
      </section>

      {/* 2 Kotak Utama tepat di bawah Logo */}
      <section aria-label="Ringkasan Aktivitas Harian" className="grid grid-cols-2 gap-3 sm:gap-4">
        {/* Kotak 1: Cincin Aktivitas (Kalori & Jumlah Langkah Kaki) */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 sm:p-4 shadow-xs flex flex-col items-center justify-between">
          <div className="w-full flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span>Cincin Aktivitas</span>
          </div>

          <div className="relative my-2.5 flex h-28 w-28 items-center justify-center">
            <svg viewBox="0 0 112 112" className="h-full w-full -rotate-90" aria-hidden="true">
              {/* Outer track: Langkah */}
              <circle
                cx="56"
                cy="56"
                r={outerRadius}
                fill="none"
                stroke="currentColor"
                strokeWidth="9"
                className="text-slate-100 dark:text-slate-800"
              />
              <circle
                cx="56"
                cy="56"
                r={outerRadius}
                fill="none"
                stroke="var(--accent)"
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={outerCirc}
                strokeDashoffset={outerCirc * (1 - stepRatio)}
                className="transition-all duration-300"
              />
              {/* Inner track: Kalori */}
              <circle
                cx="56"
                cy="56"
                r={innerRadius}
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-slate-100 dark:text-slate-800"
              />
              <circle
                cx="56"
                cy="56"
                r={innerRadius}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={innerCirc}
                strokeDashoffset={innerCirc * (1 - calRatio)}
                className="transition-all duration-300"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="font-mono-num text-lg font-bold text-slate-900 dark:text-white leading-none">
                {stepsToday.toLocaleString('id-ID')}
              </span>
              <span className="mt-0.5 text-[10px] font-medium text-slate-500 dark:text-slate-400">
                Langkah
              </span>
            </div>
          </div>

          <div className="w-full flex items-center justify-between gap-2 border-t border-slate-100 dark:border-slate-800 pt-2.5 text-xs">
            <div className="flex items-center gap-1 text-slate-700 dark:text-slate-200">
              <Flame className="h-3.5 w-3.5 text-amber-500 shrink-0" aria-hidden="true" />
              <span className="font-mono-num font-bold">{caloriesToday.toFixed(1)}</span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">kkal</span>
            </div>
            <span className="font-mono-num text-[11px] text-slate-500 dark:text-slate-400">
              {Math.round(stepRatio * 100)}%
            </span>
          </div>
        </div>

        {/* Kotak 2: Jarak Langkah Ditempuh (Kilometer) */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 sm:p-4 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span>Jarak Tempuh</span>
            <Navigation className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          </div>

          <div className="my-2">
            <div className="flex items-baseline gap-1.5">
              <span
                className="font-mono-num text-3xl sm:text-4xl font-bold tracking-tight leading-none"
                style={{ color: 'var(--accent)' }}
              >
                {distanceKm.toFixed(3)}
              </span>
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">km</span>
            </div>
            <p className="mt-1.5 font-mono-num text-xs text-slate-500 dark:text-slate-400">
              {Math.round(distanceMetersToday).toLocaleString('id-ID')} meter tercatat
            </p>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-2.5 text-xs text-slate-600 dark:text-slate-300 flex items-center justify-between">
            <span>Mode aktif</span>
            <span className="font-semibold text-slate-900 dark:text-white">
              {ACTIVITY_MODE_META[mode].shortLabel}
            </span>
          </div>
        </div>
      </section>

      {/* Kontrol Mode & Pelacakan Langkah */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
            Mode Pelacakan Langkah
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            GPS + Sensor Gerak
          </span>
        </div>

        {/* Mode Segmented Selector */}
        <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
          {(['jalan', 'jogging', 'lari'] as ActivityMode[]).map((m) => {
            const active = mode === m;
            return (
              <button
                key={m}
                type="button"
                onClick={() => onChangeMode(m)}
                className={`min-h-[42px] rounded-lg px-2 py-2 text-xs font-semibold transition-all whitespace-nowrap ${
                  active
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {ACTIVITY_MODE_META[m].shortLabel}
              </button>
            );
          })}
        </div>

        {/* Start / Stop + Auto Simulasi */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onToggleTracking}
            className="min-h-[46px] flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white shadow-xs transition-transform active:scale-[0.98]"
            style={{ backgroundColor: isTracking ? '#dc2626' : 'var(--accent)' }}
          >
            {isTracking ? (
              <>
                <Pause className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Hentikan Pelacakan</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Mulai Lacak Langkah</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleSimulation}
            className={`min-h-[46px] flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
              isSimulatingWalk
                ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200'
                : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <Zap className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{isSimulatingWalk ? 'Simulasi Jalan Aktif' : 'Simulasi Otomatis'}</span>
          </button>
        </div>

        {/* Tombol Langkah Cepat untuk Pengujian di Dalam Ruangan */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mr-auto">
            Uji jarak cepat ({ACTIVITY_MODE_META[mode].shortLabel}):
          </span>
          {[
            { label: '+5m', meters: 5 },
            { label: '+10m', meters: 10 },
            { label: '+50m', meters: 50 },
            { label: '+1 km', meters: 1000 },
          ].map((btn) => (
            <button
              key={btn.meters}
              type="button"
              onClick={() => onQuickSimulate(btn.meters)}
              className="min-h-[36px] inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 px-2.5 py-1 font-mono-num text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-[0.97] transition"
            >
              <Plus className="h-3 w-3" aria-hidden="true" />
              <span>{btn.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Google Maps Live Tracking */}
      <GoogleStepMap
        currentPosition={currentPosition}
        routePath={routePath}
        mode={mode}
        isTracking={isTracking}
        isOnline={isOnline}
        gpsStatus={gpsStatus}
        quotaExceeded={quotaExceeded}
      />
    </div>
  );
};
