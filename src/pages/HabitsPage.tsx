import React, { useState } from 'react';
import { Flame, Repeat } from 'lucide-react';
import { GlassCard } from '../components/ui/GlassCard';
import { useAppStore } from '../stores/useAppStore';

const CATEGORIES = ['Все', 'Ежедневные', 'По графику', 'Здоровье'];

export const HabitsPage: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState('Все');
  const { setQuickAddOpen } = useAppStore();

  return (
    <div className="space-y-4">
      <header className="pt-1">
        <h1 className="text-2xl font-bold tracking-tight">Привычки</h1>
      </header>

      <GlassCard className="flex items-center gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-400">
          <Flame className="h-6 w-6" />
        </div>
        <div>
          <div className="text-base font-bold">0 дней подряд</div>
          <div className="text-xs text-[var(--text-secondary)]">
            Твоя лучшая серия — 0 дней
          </div>
        </div>
      </GlassCard>

      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
        {CATEGORIES.map((cat) => {
          const active = selectedCat === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium shrink-0 transition-all cursor-pointer ${
                active
                  ? 'accent-button text-white'
                  : 'glass-pill text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <GlassCard className="text-center py-8 space-y-3">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
          <Repeat className="h-6 w-6" />
        </div>
        <p className="text-sm font-medium">Привычки ещё не добавлены</p>
        <p className="text-xs text-[var(--text-secondary)] max-w-xs mx-auto leading-relaxed">
          На Этапе 4 здесь появятся все 6 типов расписания, календарь привычки, счётчики и статистика.
        </p>
        <button
          type="button"
          onClick={() => setQuickAddOpen(true)}
          className="accent-button rounded-full px-5 py-2.5 text-sm font-semibold cursor-pointer"
        >
          + Добавить привычку
        </button>
      </GlassCard>
    </div>
  );
};