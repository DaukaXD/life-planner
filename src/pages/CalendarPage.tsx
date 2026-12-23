import React, { useState } from 'react';
import { addDays, format, startOfWeek } from 'date-fns';
import { ru } from 'date-fns/locale';
import { CalendarDays } from 'lucide-react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, createDefaultSettings } from '../db/database';
import { SegmentedControl } from '../components/ui/SegmentedControl';
import { GlassCard } from '../components/ui/GlassCard';
import { useAppStore } from '../stores/useAppStore';

type CalendarMode = 'week' | 'month' | 'year';

export const CalendarPage: React.FC = () => {
  const [mode, setMode] = useState<CalendarMode>('week');
  const { selectedDate, setSelectedDate } = useAppStore();
  const settings = useLiveQuery(() => db.appSettings.get('singleton'), []) ?? createDefaultSettings();

  const todayStr = format(new Date(), 'yyyy-MM-dd');
  const baseDate = new Date(`${selectedDate}T00:00:00`);
  const weekStart = startOfWeek(baseDate, { weekStartsOn: settings.firstDayOfWeek });
  const weekDays = Array.from({ length: 7 }, (_, idx) => addDays(weekStart, idx));

  const selectedLabel = format(baseDate, 'EEEE, d MMMM', { locale: ru });

  return (
    <div className="space-y-4">
      <header className="flex items-center justify-between pt-1">
        <h1 className="text-2xl font-bold tracking-tight">Мой календарь</h1>
        <button
          type="button"
          onClick={() => setSelectedDate(todayStr)}
          className="glass-pill rounded-full px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] cursor-pointer"
        >
          Сегодня
        </button>
      </header>

      <SegmentedControl
        value={mode}
        onChange={setMode}
        options={[
          { value: 'week', label: 'Неделя' },
          { value: 'month', label: 'Месяц' },
          { value: 'year', label: 'Год' },
        ]}
      />

      {mode === 'week' && (
        <GlassCard padding="sm" className="grid grid-cols-7 gap-1">
          {weekDays.map((day) => {
            const iso = format(day, 'yyyy-MM-dd');
            const isSelected = iso === selectedDate;
            const isToday = iso === todayStr;
            const weekday = format(day, 'EEEEEE', { locale: ru }).toUpperCase();

            return (
              <button
                key={iso}
                type="button"
                onClick={() => setSelectedDate(iso)}
                className={`flex flex-col items-center justify-center rounded-2xl py-2.5 transition-all cursor-pointer ${
                  isSelected
                    ? 'accent-button text-white'
                    : isToday
                      ? 'border border-[var(--accent)] text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--glass-bg-subtle)]'
                }`}
              >
                <span className="text-[10px] font-medium opacity-80">{weekday}</span>
                <span className="text-sm font-bold mt-1">{format(day, 'd')}</span>
              </button>
            );
          })}
        </GlassCard>
      )}

      <GlassCard className="space-y-2">
        <div className="flex items-center gap-2 text-sm font-semibold capitalize">
          <CalendarDays className="h-4 w-4 text-[var(--accent)]" />
          <span>{selectedLabel}</span>
        </div>
        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
          Режим «{mode === 'week' ? 'Неделя' : mode === 'month' ? 'Месяц' : 'Год'}»:
          хронологическое расписание, блок «Без времени», 4 типа задач и события будут подключены на Этапе 3.
        </p>
      </GlassCard>
    </div>
  );
};