import React, { useEffect } from 'react';
import { ThemeProvider } from './ThemeProvider';
import { NavigationShell } from './NavigationShell';
import { useAppStore } from '../stores/useAppStore';
import { requestPersistentStorage } from '../db/database';
import { DashboardPage } from '../pages/DashboardPage';
import { CalendarPage } from '../pages/CalendarPage';
import { GoalsPage } from '../pages/GoalsPage';
import { HabitsPage } from '../pages/HabitsPage';
import { SettingsPage } from '../pages/SettingsPage';
import { PlaceholderOverlayPage } from '../pages/PlaceholderOverlayPage';

const ActiveContent: React.FC = () => {
  const { activeTab, activeOverlay } = useAppStore();

  if (activeOverlay === 'settings') return <SettingsPage />;
  if (activeOverlay === 'daily-summary') {
    return (
      <PlaceholderOverlayPage
        title="Итоги дня"
        description="Вечерняя сводка задач, привычек, воды, витаминов и заметки о прошедшем дне будет реализована на Этапе 6."
      />
    );
  }
  if (activeOverlay === 'analytics') {
    return (
      <PlaceholderOverlayPage
        title="Статистика"
        description="Аналитика продуктивности, переносов, привычек и динамики целей (без смешивания метрик) будет реализована на Этапе 6."
      />
    );
  }
  if (activeOverlay === 'notes') {
    return (
      <PlaceholderOverlayPage
        title="Быстрые заметки"
        description="Список быстрых заметок без привязки к дате будет реализован на Этапе 6."
      />
    );
  }

  switch (activeTab) {
    case 'day':
      return <DashboardPage />;
    case 'calendar':
      return <CalendarPage />;
    case 'goals':
      return <GoalsPage />;
    case 'habits':
      return <HabitsPage />;
  }
};

export const App: React.FC = () => {
  useEffect(() => {
    void requestPersistentStorage();
  }, []);

  return (
    <ThemeProvider>
      <NavigationShell>
        <ActiveContent />
      </NavigationShell>
    </ThemeProvider>
  );
};