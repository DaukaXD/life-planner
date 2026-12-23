import React from 'react';
import {
  LayoutGrid,
  CalendarDays,
  Target,
  Repeat,
  Plus,
} from 'lucide-react';
import { useAppStore } from '../stores/useAppStore';
import type { MainTab } from '../types/models';
import { QuickAddSheet } from '../components/common/QuickAddSheet';

const TABS: Array<{ id: MainTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'day', label: 'Мой день', icon: LayoutGrid },
  { id: 'calendar', label: 'Календарь', icon: CalendarDays },
  { id: 'goals', label: 'Мои цели', icon: Target },
  { id: 'habits', label: 'Привычки', icon: Repeat },
];

export const NavigationShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { activeTab, activeOverlay, setActiveTab, setQuickAddOpen } = useAppStore();

  const showBottomBar = activeOverlay === 'none';

  return (
    <div className="relative min-h-[100dvh] w-full flex flex-col">
      <div className="app-ambient-bg" />

      <main
        className="relative z-10 flex-1 w-full max-w-md mx-auto px-4 pt-[calc(1rem+var(--safe-top))] pb-[calc(6.75rem+var(--safe-bottom))]"
      >
        {children}
      </main>

      {showBottomBar && (
        <>
          <div className="fixed right-4 bottom-[calc(5.25rem+var(--safe-bottom))] z-30 md:right-[calc(50%-13rem)]">
            <button
              type="button"
              onClick={() => setQuickAddOpen(true)}
              className="accent-button flex h-13 w-13 items-center justify-center rounded-full border border-white/20 shadow-lg active:scale-95 transition-transform cursor-pointer"
              aria-label="Быстрое добавление"
            >
              <Plus className="h-6 w-6 stroke-[2.5]" />
            </button>
          </div>

          <nav
            className="glass-nav fixed bottom-0 left-0 right-0 z-30 pb-[var(--safe-bottom)]"
            aria-label="Основная навигация"
          >
            <div className="mx-auto flex max-w-md items-center justify-around px-2 pt-2 pb-2">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex min-w-[70px] flex-col items-center justify-center gap-1 rounded-2xl py-1.5 px-2 transition-all duration-200 cursor-pointer ${
                      active
                        ? 'text-[var(--text-primary)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
                    }`}
                    aria-current={active ? 'page' : undefined}
                  >
                    <div
                      className={`flex h-8 w-12 items-center justify-center rounded-full transition-all duration-200 ${
                        active ? 'bg-[var(--accent-soft)] text-[var(--accent)]' : ''
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`text-[11px] leading-none ${
                        active ? 'font-semibold text-[var(--accent)]' : 'font-medium'
                      }`}
                    >
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        </>
      )}

      <QuickAddSheet />
    </div>
  );
};