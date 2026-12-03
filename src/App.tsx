import { useEffect, useState } from 'react';
import { Bell, Home, WifiOff, X } from 'lucide-react';
import { BottomNav } from './components/BottomNav';
import { HomePage } from './components/HomePage';
import { QuestsPage } from './components/QuestsPage';
import { SettingsPage } from './components/SettingsPage';
import { SpinPage } from './components/SpinPage';
import { useGameState } from './hooks/useGameState';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { useStepTracker } from './hooks/useStepTracker';
import { AppPage } from './types/game';

export default function App() {
  const [activePage, setActivePage] = useState<AppPage>('home');
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  const isOnline = useOnlineStatus();
  const {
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
  } = useGameState();

  const {
    mode,
    setMode,
    isTracking,
    isSimulatingWalk,
    gpsStatus,
    currentPosition,
    routePath,
    toggleTracking,
    toggleSimulation,
    advanceSimulatedRoute,
  } = useStepTracker(recordMovement, state.settings.soundEnabled);

  useEffect(() => {
    const handleQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  const claimableQuestsCount = state.dailyQuests.filter(
    (q) => !q.claimed && q.progressMeters >= q.targetMeters
  ).length;

  return (
    <div className="min-h-dvh bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Google Maps Demo Quota Banner (Case A) */}
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      {/* Top Navigation Row (scrolls naturally so mobile sticky cap stays <= 15%) */}
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3">
          <button
            type="button"
            onClick={() => setActivePage('home')}
            className="min-h-[44px] flex items-center gap-2 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 rounded-lg"
          >
            {activePage !== 'home' && (
              <Home className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} aria-hidden="true" />
            )}
            <span className="font-display text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
              StepSpin!
            </span>
          </button>

          <div className="flex items-center gap-3 text-xs shrink-0">
            {!isOnline && (
              <span className="inline-flex items-center gap-1 font-medium text-amber-600 dark:text-amber-400">
                <WifiOff className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Offline</span>
              </span>
            )}
            <div className="flex items-center gap-2 font-mono-num text-xs text-slate-600 dark:text-slate-300">
              <span>
                <strong className="text-slate-900 dark:text-white">{state.stepCoins.toLocaleString('id-ID')}</strong> SC
              </span>
              <span aria-hidden="true">·</span>
              <span>
                <strong className="text-slate-900 dark:text-white">{state.exCoins.toLocaleString('id-ID')}</strong> ExC
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-4 pt-4 pb-24">
        {/* Pengingat Pagi 06:00 */}
        {morningBannerVisible && (
          <div
            role="status"
            className="mb-4 flex items-center justify-between gap-3 rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 px-4 py-3 text-emerald-950 dark:text-emerald-100 shadow-xs"
          >
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold">
              <Bell className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
              <span>Jangan lupa berjalan ya hari ini</span>
            </div>
            <button
              type="button"
              onClick={dismissMorningBanner}
              className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900"
              aria-label="Tutup pengingat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {activePage === 'home' && (
          <HomePage
            stepsToday={state.stepsToday}
            caloriesToday={state.caloriesToday}
            distanceMetersToday={state.distanceMetersToday}
            mode={mode}
            onChangeMode={setMode}
            isTracking={isTracking}
            isSimulatingWalk={isSimulatingWalk}
            gpsStatus={gpsStatus}
            currentPosition={currentPosition}
            routePath={routePath}
            isOnline={isOnline}
            quotaExceeded={quotaExceeded}
            onToggleTracking={toggleTracking}
            onToggleSimulation={toggleSimulation}
            onQuickSimulate={(meters) => advanceSimulatedRoute(meters, mode)}
          />
        )}

        {activePage === 'quests' && (
          <QuestsPage
            quests={state.dailyQuests}
            stepCoins={state.stepCoins}
            onClaimQuest={claimQuest}
          />
        )}

        {activePage === 'spin' && (
          <SpinPage
            stepCoins={state.stepCoins}
            exCoins={state.exCoins}
            ownedCardIds={state.ownedCardIds}
            dailyExclusiveIds={state.dailyExclusiveIds}
            onSpin={performSpin}
            onRedeemExclusive={redeemExclusiveCard}
          />
        )}

        {activePage === 'settings' && (
          <SettingsPage
            settings={state.settings}
            totalLifetimeSteps={state.totalLifetimeSteps}
            onSelectTheme={setTheme}
            onToggleDarkMode={toggleDarkMode}
            onToggleMorningReminder={toggleMorningReminder}
            onToggleSound={toggleSound}
            onTestNotification={triggerTestNotification}
          />
        )}
      </main>

      {/* 3 Bar Aplikasi di Bawah */}
      <BottomNav
        activePage={activePage}
        onSelectPage={setActivePage}
        claimableQuestsCount={claimableQuestsCount}
      />
    </div>
  );
}
