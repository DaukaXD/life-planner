import React, { useState } from 'react';
import {
  CheckSquare,
  CalendarClock,
  Repeat,
  Target,
  StickyNote,
  Bell,
} from 'lucide-react';
import { BottomSheet } from '../ui/BottomSheet';
import { useAppStore } from '../../stores/useAppStore';

const QUICK_ACTIONS = [
  {
    id: 'task',
    label: 'Задача',
    desc: 'На дату, без времени, без срока или с дедлайном',
    icon: CheckSquare,
    accent: '#38bdf8',
    stageHint: 'Этап 3',
  },
  {
    id: 'event',
    label: 'Событие',
    desc: 'Встреча, день рождения или звонок',
    icon: CalendarClock,
    accent: '#8b5cf6',
    stageHint: 'Этап 3',
  },
  {
    id: 'habit',
    label: 'Привычка',
    desc: 'Регулярное действие по расписанию',
    icon: Repeat,
    accent: '#10b981',
    stageHint: 'Этап 4',
  },
  {
    id: 'goal',
    label: 'Большая цель',
    desc: 'Годовая цель с подцелями и картой',
    icon: Target,
    accent: '#f59e0b',
    stageHint: 'Этап 5',
  },
  {
    id: 'note',
    label: 'Заметка',
    desc: 'Быстрая запись без привязки к дате',
    icon: StickyNote,
    accent: '#ec4899',
    stageHint: 'Этап 6',
  },
  {
    id: 'reminder',
    label: 'Напоминание',
    desc: 'Короткое персональное оповещение',
    icon: Bell,
    accent: '#6366f1',
    stageHint: 'Этап 3',
  },
] as const;

export const QuickAddSheet: React.FC = () => {
  const { quickAddOpen, setQuickAddOpen } = useAppStore();
  const [selectedNotice, setSelectedNotice] = useState<string | null>(null);

  const handleClose = () => {
    setSelectedNotice(null);
    setQuickAddOpen(false);
  };

  return (
    <BottomSheet open={quickAddOpen} onClose={handleClose} title="Быстрое создание">
      <div className="grid grid-cols-2 gap-3">
        {QUICK_ACTIONS.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedNotice(`${item.label} — форма будет подключена на этапе: ${item.stageHint}`)}
              className="glass-card p-3.5 text-left flex flex-col gap-2 hover:border-[var(--glass-border-strong)] active:scale-[0.98] transition-all cursor-pointer"
            >
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: `${item.accent}22`,
                  color: item.accent,
                }}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-semibold text-[var(--text-primary)]">
                  {item.label}
                </div>
                <div className="text-xs text-[var(--text-secondary)] leading-snug mt-0.5">
                  {item.desc}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {selectedNotice && (
        <div className="mt-4 rounded-2xl border border-[var(--glass-border-strong)] bg-[var(--accent-soft)] px-3.5 py-2.5 text-xs text-[var(--text-primary)]">
          {selectedNotice}
        </div>
      )}
    </BottomSheet>
  );
};