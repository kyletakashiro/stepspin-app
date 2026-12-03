import React from 'react';
import { Bell, Download, Moon, Palette, Smartphone, Sun, Volume2, VolumeX } from 'lucide-react';
import { AppSettings, THEME_OPTIONS, ThemeId } from '../types/game';
import { PWAInstallButton } from './PWAInstallButton';

interface SettingsPageProps {
  settings: AppSettings;
  totalLifetimeSteps: number;
  onSelectTheme: (theme: ThemeId) => void;
  onToggleDarkMode: () => void;
  onToggleMorningReminder: () => void;
  onToggleSound: () => void;
  onTestNotification: () => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  settings,
  totalLifetimeSteps,
  onSelectTheme,
  onToggleDarkMode,
  onToggleMorningReminder,
  onToggleSound,
  onTestNotification,
}) => {
  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs">
        <h1 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          Pengaturan
        </h1>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Atur pengingat harian, warna tema aplikasi, dan preferensi Android
        </p>
      </section>

      {/* Notifikasi Jam 6 Pagi */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div
              className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white"
              style={{ backgroundColor: 'var(--accent)' }}
            >
              <Bell className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                Notifikasi Harian (06:00 Pagi)
              </h2>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Pesan pengingat: &ldquo;Jangan lupa berjalan ya hari ini&rdquo;
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={settings.morningReminderEnabled}
            onClick={onToggleMorningReminder}
            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
              settings.morningReminderEnabled
                ? ''
                : 'bg-slate-200 dark:bg-slate-700'
            }`}
            style={
              settings.morningReminderEnabled
                ? { backgroundColor: 'var(--accent)' }
                : undefined
            }
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform ${
                settings.morningReminderEnabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <button
          type="button"
          onClick={onTestNotification}
          className="min-h-[42px] w-full rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          Tes Notifikasi &ldquo;Jangan lupa berjalan ya hari ini&rdquo;
        </button>
      </section>

      {/* Ubah Warna Aplikasi & Tampilan */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs space-y-4">
        <div className="flex items-center gap-2.5">
          <Palette className="h-5 w-5 text-slate-700 dark:text-slate-200" aria-hidden="true" />
          <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
            Ubah Warna Aplikasi
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {THEME_OPTIONS.map((t) => {
            const active = settings.theme === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectTheme(t.id)}
                className={`min-h-[44px] flex items-center gap-2.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  active
                    ? 'border-slate-900 dark:border-white bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                <span
                  className="h-4 w-4 rounded-full shrink-0 border border-black/10"
                  style={{ backgroundColor: t.swatch }}
                />
                <span className="truncate">{t.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-3">
          <div className="flex items-center gap-2.5">
            {settings.darkMode ? (
              <Moon className="h-4 w-4 text-slate-300" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4 text-amber-500" aria-hidden="true" />
            )}
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Mode Gelap
            </span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.darkMode}
            onClick={onToggleDarkMode}
            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
              settings.darkMode ? '' : 'bg-slate-200 dark:bg-slate-700'
            }`}
            style={settings.darkMode ? { backgroundColor: 'var(--accent)' } : undefined}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform ${
                settings.darkMode ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-3">
          <div className="flex items-center gap-2.5">
            {settings.soundEnabled ? (
              <Volume2 className="h-4 w-4 text-slate-700 dark:text-slate-200" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 text-slate-400" aria-hidden="true" />
            )}
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Efek Suara Game
            </span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={settings.soundEnabled}
            onClick={onToggleSound}
            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
              settings.soundEnabled ? '' : 'bg-slate-200 dark:bg-slate-700'
            }`}
            style={settings.soundEnabled ? { backgroundColor: 'var(--accent)' } : undefined}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform ${
                settings.soundEnabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </section>

      {/* Pasang Android PWA & Informasi */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs space-y-3">
        <div className="flex items-center gap-2.5">
          <Smartphone className="h-5 w-5 text-slate-700 dark:text-slate-200" aria-hidden="true" />
          <div>
            <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Dukungan Android 10+ &amp; Offline
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Berjalan dengan WiFi, data seluler, maupun tanpa jaringan
            </p>
          </div>
        </div>

        <PWAInstallButton />

        <a
          href="/StepSpin-Android-Project.zip"
          download="StepSpin-Android-Project.zip"
          className="min-h-[44px] w-full flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Unduh Proyek Android Studio (.zip)</span>
        </a>

        <div className="border-t border-slate-100 dark:border-slate-800 pt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>Total Langkah Sepanjang Masa</span>
          <span className="font-mono-num font-bold text-slate-900 dark:text-white">
            {totalLifetimeSteps.toLocaleString('id-ID')} langkah
          </span>
        </div>
      </section>

      {/* Kredit Pembuat Aplikasi */}
      <footer className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 text-center shadow-xs">
        <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
          StepSpin!
        </p>
        <p className="mt-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
          Created by 2PY
        </p>
      </footer>
    </div>
  );
};
