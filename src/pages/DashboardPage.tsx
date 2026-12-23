import React from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import {
  User,
  Droplets,
  Pill,
  CheckCircle2,
  Calendar,
  Flame,
  Repeat,
  Target,
  BarChart3,
  MoonStar,
  StickyNote,
} from 'lucide-react';
import { db, createDefaultSettings } from '../db/database';
import { useAppStore } from '../stores/useAppStore';
import { GlassCard } from '../components/ui/GlassCard';
import { CircularRing } from '../components/ui/CircularRing';

function getTimeGreeting(hour: number): { text: string; emoji: string } {
  if (hour >= 5 && hour < 12) return { text: 'Доброе утро!', emoji: '☀️' };
  if (hour >= 12 && hour < 17) return { text: 'Добрый день!', emoji: '🌤️' };
  if (hour >= 17 && hour < 23) return { text: 'Добрый вечер!', emoji: '🌙' };
  return { text: 'Доброй ночи!', emoji: '✨' };
}

export const DashboardPage: React.FC = () => {
  const settings = useLiveQuery(() => db.appSettings.get('singleton'), []) ?? createDefaultSettings();
  const { openOverlay, setActiveTab } = useAppStore();

  const now = new Date();
  const greeting = getTimeGreeting(now.getHours());
  const formattedDate = format(now, 'EEEE, d MMMM', { locale: ru });
  const capitalizedDate = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);

  return (
    <div className="space-y-4">
      <header className="flex items-start justify-between gap-3 pt-1">
        <div className="min-w-0">
          <p className="text-sm font-medium text-[var(--text-secondary)]">
            {greeting.text} {greeting.emoji}
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] mt-0.5">
            {capitalizedDate}
          </h1>
          <p className="text-xs text-[var(--text-secondary)] mt-1 line-clamp-2">
            {settings.profileMotto}
          </p>
        </div>

        <button
          type="button"
          onClick={() => openOverlay('settings')}
          className="glass-card flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--text-primary)] hover:border-[var(--glass-border-strong)] active:scale-95 transition-all cursor-pointer"
          aria-label="Профиль и настройки"
        >
          <User className="h-5 w-5" />
        </button>
      </header>

      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
        <button
          type="button"
          onClick={() => openOverlay('daily-summary')}
          className="glass-pill flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] shrink-0 cursor-pointer"
        >
          <MoonStar className="h-3.5 w-3.5 text-[var(--accent)]" />
          Итоги дня
        </button>
        <button
          type="button"
          onClick={() => openOverlay('analytics')}
          className="glass-pill flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] shrink-0 cursor-pointer"
        >
          <BarChart3 className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
          Статистика
        </button>
        <button
          type="button"
          onClick={() => openOverlay('notes')}
          className="glass-pill flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] shrink-0 cursor-pointer"
        >
          <StickyNote className="h-3.5 w-3.5 text-pink-400" />
          Быстрые заметки
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <GlassCard className="flex flex-col justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/20 text-violet-400">
              <Pill className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-semibold">Витамины</div>
              <div className="text-xs text-[var(--text-secondary)]">0 из 0</div>
            </div>
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className="h-1.5 flex-1 rounded-full bg-[var(--glass-bg-subtle)] overflow-hidden">
              <div className="h-full w-0 rounded-full bg-[var(--accent)]" />
            </div>
            <span className="text-xs font-semibold text-[var(--text-secondary)]">0%</span>
          </div>
        </GlassCard>

        <GlassCard className="flex flex-col justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/20 text-sky-400">
              <Droplets className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-semibold">Вода</div>
              <div className="text-xs text-[var(--text-secondary)]">
                0 / {settings.dailyWaterGoalMl} мл
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between gap-2">
            <div className="h-1.5 flex-1 rounded-full bg-[var(--glass-bg-subtle)] overflow-hidden">
              <div className="h-full w-0 rounded-full bg-sky-400" />
            </div>
            <span className="text-xs font-semibold text-[var(--text-secondary)]">0%</span>
          </div>
        </GlassCard>
      </div>

      <GlassCard className="flex items-center justify-between gap-4">
        <CircularRing percent={0} size={102} strokeWidth={9} sublabel="Прогресс дня" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>0 из 0 задач</span>
          </div>
          <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
            Задачи на день, вода и витамины станут интерактивными на Этапе 2.
          </p>
        </div>
      </GlassCard>

      <div className="grid grid-cols-2 gap-3">
        <GlassCard className="flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold">Задачи</span>
            <span className="text-[11px] text-[var(--text-muted)]">Сегодня</span>
          </div>
          <p className="text-xs text-[var(--text-secondary)]">
            Список задач пока пуст.
          </p>
          <button
            type="button"
            onClick={() => setActiveTab('calendar')}
            className="glass-pill w-full rounded-xl py-1.5 text-xs font-medium text-[var(--text-primary)] cursor-pointer"
          >
            Открыть план
          </button>
        </GlassCard>

        <GlassCard className="flex flex-col justify-between gap-3">
          <div className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-[var(--accent)]" />
            <span className="text-sm font-semibold">Предстоящие</span>
          </div>
          <p className="text-xs text-[var(--text-secondary)]">
            Ближайших событий пока нет.
          </p>
          <span className="text-[11px] text-[var(--text-muted)]">Этап 2–3</span>
        </GlassCard>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <GlassCard className="flex flex-col justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-medium text-amber-400">
            <Flame className="h-4 w-4" />
            <span>Твоя серия</span>
          </div>
          <div className="text-xl font-bold">0 дней</div>
          <div className="text-[11px] text-[var(--text-secondary)]">Личный рекорд: 0</div>
        </GlassCard>

        <GlassCard
          className="flex flex-col justify-between gap-2 cursor-pointer"
          onClick={() => setActiveTab('habits')}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--accent)]">
              <Repeat className="h-4 w-4" />
              <span>Привычки</span>
            </div>
            <span className="text-[11px] text-[var(--text-secondary)]">0 из 0</span>
          </div>
          <p className="text-xs text-[var(--text-secondary)]">Нажмите, чтобы перейти в раздел</p>
        </GlassCard>
      </div>

      <GlassCard
        className="flex items-center justify-between gap-3 cursor-pointer"
        onClick={() => setActiveTab('goals')}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
            <Target className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-semibold">Мои цели</div>
            <div className="text-xs text-[var(--text-secondary)]">
              Список, Mind Map и Дерево целей
            </div>
          </div>
        </div>
        <span className="text-xs text-[var(--accent)] font-medium">Открыть →</span>
      </GlassCard>
    </div>
  );
};