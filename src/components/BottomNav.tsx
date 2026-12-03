import React from 'react';
import { Award, Settings, Sparkles } from 'lucide-react';
import { AppPage } from '../types/game';

interface BottomNavProps {
  activePage: AppPage;
  onSelectPage: (page: AppPage) => void;
  claimableQuestsCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activePage,
  onSelectPage,
  claimableQuestsCount,
}) => {
  const tabs: {
    id: Exclude<AppPage, 'home'>;
    label: string;
    icon: React.FC<{ className?: string }>;
    badgeCount?: number;
  }[] = [
    {
      id: 'quests',
      label: 'Misi Harian',
      icon: Award,
      badgeCount: claimableQuestsCount,
    },
    {
      id: 'spin',
      label: 'Spin & Dex',
      icon: Sparkles,
    },
    {
      id: 'settings',
      label: 'Pengaturan',
      icon: Settings,
    },
  ];

  return (
    <nav
      aria-label="Navigasi utama aplikasi"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md pb-safe"
    >
      <div className="mx-auto grid max-w-4xl grid-cols-3 h-16 items-center">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activePage === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectPage(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex h-full min-h-[44px] flex-col items-center justify-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset ${
                isActive
                  ? 'font-semibold'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
              style={isActive ? { color: 'var(--accent)' } : undefined}
            >
              <div className="relative flex items-center justify-center">
                <Icon className="h-5 w-5" aria-hidden="true" />
                {tab.badgeCount !== undefined && tab.badgeCount > 0 && (
                  <span className="font-mono-num absolute -top-1.5 -right-2.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-rose-600 px-1 text-[10px] font-bold text-white">
                    {tab.badgeCount}
                  </span>
                )}
              </div>
              <span className="text-[11px] leading-none whitespace-nowrap">{tab.label}</span>
              {isActive && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 h-0.5 w-10 rounded-full"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
