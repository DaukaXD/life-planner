import React, { useEffect, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  ArrowLeft,
  Sun,
  Moon,
  Sparkles,
  RotateCcw,
  Check,
  Database,
  Bell,
  Smartphone,
} from 'lucide-react';
import { db, createDefaultSettings, updateAppSettings } from '../db/database';
import { useAppStore } from '../stores/useAppStore';
import { GlassCard } from '../components/ui/GlassCard';
import { ToggleSwitch } from '../components/ui/ToggleSwitch';
import type { ColorPalette, FontScale, ThemeMode } from '../types/models';

const PALETTES: Array<{ id: ColorPalette; label: string; color: string }> = [
  { id: 'purple', label: 'Purple', color: '#8b5cf6' },
  { id: 'ocean', label: 'Ocean', color: '#0ea5e9' },
  { id: 'sage', label: 'Sage', color: '#10b981' },
  { id: 'sunset', label: 'Sunset', color: '#f97316' },
];

const THEMES: Array<{ id: ThemeMode; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'light', label: 'Светлая', icon: Sun },
  { id: 'dark', label: 'Тёмная', icon: Moon },
  { id: 'system', label: 'Авто', icon: Sparkles },
];

const FONT_SCALES: Array<{ id: FontScale; label: string }> = [
  { id: 'sm', label: 'Компактный' },
  { id: 'md', label: 'Стандарт' },
  { id: 'lg', label: 'Крупный' },
];

export const SettingsPage: React.FC = () => {
  const settings = useLiveQuery(() => db.appSettings.get('singleton'), []) ?? createDefaultSettings();
  const { closeOverlay } = useAppStore();

  const [name, setName] = useState(settings.profileName);
  const [motto, setMotto] = useState(settings.profileMotto);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    setName(settings.profileName);
    setMotto(settings.profileMotto);
  }, [settings.profileName, settings.profileMotto]);

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone);
    setIsStandalone(standalone);
  }, []);

  const saveProfile = () => {
    void updateAppSettings({
      profileName: name.trim() || 'Мой профиль',
      profileMotto: motto.trim() || 'Большие достижения начинаются с маленьких шагов',
    });
  };

  return (
    <div className="space-y-4 pb-8">
      <header className="flex items-center gap-3 pt-1">
        <button
          type="button"
          onClick={closeOverlay}
          className="glass-card flex h-10 w-10 items-center justify-center rounded-full cursor-pointer"
          aria-label="Назад"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-2xl font-bold tracking-tight">Настройки</h1>
      </header>

      <GlassCard className="space-y-3">
        <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Профиль
        </div>
        <div className="space-y-2.5">
          <div>
            <label className="block text-xs text-[var(--text-secondary)] mb-1">Имя</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={saveProfile}
              placeholder="Ваше имя"
              className="w-full rounded-xl glass-pill px-3.5 py-2 text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
            />
          </div>
          <div>
            <label className="block text-xs text-[var(--text-secondary)] mb-1">
              Мотивирующая фраза
            </label>
            <input
              type="text"
              value={motto}
              onChange={(e) => setMotto(e.target.value)}
              onBlur={saveProfile}
              placeholder="Ваш девиз дня"
              className="w-full rounded-xl glass-pill px-3.5 py-2 text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
            />
          </div>
        </div>
      </GlassCard>

      <GlassCard className="space-y-4">
        <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Внешний вид
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {THEMES.map((t) => {
            const Icon = t.icon;
            const active = settings.themeMode === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => void updateAppSettings({ themeMode: t.id })}
                className={`rounded-2xl p-3 flex flex-col items-center gap-2 border transition-all cursor-pointer ${
                  active
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                    : 'border-[var(--glass-border)] bg-[var(--glass-bg-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="text-xs font-medium">{t.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="text-sm font-medium">Цветовая палитра</span>
          <div className="flex items-center gap-2.5">
            {PALETTES.map((p) => {
              const active = settings.colorPalette === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => void updateAppSettings({ colorPalette: p.id })}
                  title={p.label}
                  aria-label={`Палитра ${p.label}`}
                  className={`flex h-8 w-8 items-center justify-center rounded-full transition-transform cursor-pointer ${
                    active ? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-[var(--bg-base)]' : ''
                  }`}
                  style={{ backgroundColor: p.color }}
                >
                  {active && <Check className="h-4 w-4 text-white stroke-[3]" />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2 pt-1">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Размер шрифта (Aa)</span>
            <button
              type="button"
              onClick={() => void updateAppSettings({ fontScale: 'md' })}
              className="flex items-center gap-1 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Сброс
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {FONT_SCALES.map((fs) => {
              const active = settings.fontScale === fs.id;
              return (
                <button
                  key={fs.id}
                  type="button"
                  onClick={() => void updateAppSettings({ fontScale: fs.id })}
                  className={`rounded-xl py-2 text-xs font-medium border transition-all cursor-pointer ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                      : 'border-[var(--glass-border)] text-[var(--text-secondary)]'
                  }`}
                >
                  {fs.label}
                </button>
              );
            })}
          </div>
        </div>
      </GlassCard>

      <GlassCard className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          <Bell className="h-3.5 w-3.5" />
          <span>Уведомления</span>
        </div>

        <div className="flex items-center justify-between py-1">
          <span className="text-sm">Задачи и дедлайны</span>
          <ToggleSwitch
            checked={settings.notifications.tasks.enabled}
            onChange={(enabled) =>
              void updateAppSettings({
                notifications: {
                  ...settings.notifications,
                  tasks: { ...settings.notifications.tasks, enabled },
                },
              })
            }
          />
        </div>
        <div className="flex items-center justify-between py-1">
          <span className="text-sm">Вода и витамины</span>
          <ToggleSwitch
            checked={settings.notifications.water.enabled}
            onChange={(enabled) =>
              void updateAppSettings({
                notifications: {
                  ...settings.notifications,
                  water: { ...settings.notifications.water, enabled },
                  vitamins: { ...settings.notifications.vitamins, enabled },
                },
              })
            }
          />
        </div>
        <div className="flex items-center justify-between py-1">
          <span className="text-sm">Привычки</span>
          <ToggleSwitch
            checked={settings.notifications.habits.enabled}
            onChange={(enabled) =>
              void updateAppSettings({
                notifications: {
                  ...settings.notifications,
                  habits: { ...settings.notifications.habits, enabled },
                },
              })
            }
          />
        </div>
      </GlassCard>

      <GlassCard className="space-y-2.5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          <Smartphone className="h-3.5 w-3.5" />
          <span>Статус iPhone PWA и данных</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--text-secondary)]">Режим запуска</span>
          <span className="font-medium">
            {isStandalone ? 'Установлено (Standalone)' : 'Браузер (добавьте на экран «Домой»)'}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--text-secondary)]">Локальная БД</span>
          <span className="flex items-center gap-1.5 font-medium text-emerald-400">
            <Database className="h-3.5 w-3.5" />
            IndexedDB (v{settings.schemaVersion})
          </span>
        </div>
      </GlassCard>
    </div>
  );
};