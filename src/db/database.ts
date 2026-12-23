import Dexie, { type Table } from 'dexie';
import type {
  AppSettings,
  CustomWidget,
  CustomWidgetLog,
  DailyReview,
  DashboardWidgetConfig,
  EventItem,
  Goal,
  Habit,
  HabitLog,
  MindMapEdgeState,
  MindMapNodeState,
  NoteItem,
  Subgoal,
  Task,
  Vitamin,
  VitaminLog,
  WaterLog,
} from '../types/models';

export const CURRENT_SCHEMA_VERSION = 1;

export const DEFAULT_DASHBOARD_WIDGETS: DashboardWidgetConfig[] = [
  { id: 'w-vitamins', type: 'vitamins', visible: true, size: 'sm', order: 0 },
  { id: 'w-water', type: 'water', visible: true, size: 'sm', order: 1 },
  { id: 'w-day-progress', type: 'day_progress', visible: true, size: 'lg', order: 2 },
  { id: 'w-today-tasks', type: 'today_tasks', visible: true, size: 'md', order: 3 },
  { id: 'w-upcoming', type: 'upcoming_events', visible: true, size: 'md', order: 4 },
  { id: 'w-streak', type: 'streak', visible: true, size: 'sm', order: 5 },
  { id: 'w-habits', type: 'habits', visible: true, size: 'sm', order: 6 },
  { id: 'w-goals', type: 'goals', visible: true, size: 'lg', order: 7 },
];

export function createDefaultSettings(): AppSettings {
  return {
    id: 'singleton',
    schemaVersion: CURRENT_SCHEMA_VERSION,
    profileName: 'Мой профиль',
    profileMotto: 'Большие достижения начинаются с маленьких шагов',
    themeMode: 'dark',
    colorPalette: 'purple',
    fontScale: 'md',
    dailyWaterGoalMl: 2000,
    waterUnit: 'ml',
    dateFormat: 'dd MMM yyyy',
    timeFormat: '24h',
    firstDayOfWeek: 1,
    dashboardWidgets: DEFAULT_DASHBOARD_WIDGETS,
    streakCriteria: {
      includeTasks: true,
      minTaskCompletionPercent: 50,
      includeHabits: true,
      includeWater: false,
      includeVitamins: false,
    },
    notifications: {
      tasks: { enabled: true, defaultTime: '09:00' },
      deadlines: { enabled: true, hoursBefore: 24 },
      events: { enabled: true, minutesBefore: 30 },
      birthdays: { enabled: true, time: '09:00' },
      vitamins: { enabled: true, time: '09:00' },
      water: { enabled: true, intervalHours: 2, startTime: '09:00', endTime: '21:00' },
      habits: { enabled: true, defaultTime: '20:00' },
    },
    lastRolloverPromptDate: null,
    updatedAt: new Date().toISOString(),
  };
}

class PlannerDatabase extends Dexie {
  tasks!: Table<Task, string>;
  events!: Table<EventItem, string>;
  habits!: Table<Habit, string>;
  habitLogs!: Table<HabitLog, string>;
  goals!: Table<Goal, string>;
  subgoals!: Table<Subgoal, string>;
  mindMapNodes!: Table<MindMapNodeState, string>;
  mindMapEdges!: Table<MindMapEdgeState, string>;
  vitamins!: Table<Vitamin, string>;
  vitaminLogs!: Table<VitaminLog, string>;
  waterLogs!: Table<WaterLog, string>;
  customWidgets!: Table<CustomWidget, string>;
  customWidgetLogs!: Table<CustomWidgetLog, string>;
  notes!: Table<NoteItem, string>;
  dailyReviews!: Table<DailyReview, string>;
  appSettings!: Table<AppSettings, string>;

  constructor() {
    super('PersonalLifePlannerDB');

    this.version(CURRENT_SCHEMA_VERSION).stores({
      tasks: 'id, taskType, plannedDate, status, goalId, subgoalId, deadlineAt, createdAt',
      events: 'id, eventType, date, createdAt',
      habits: 'id, category, archived, createdAt',
      habitLogs: 'id, habitId, date, [habitId+date]',
      goals: 'id, category, archived, deadline, createdAt',
      subgoals: 'id, goalId, parentSubgoalId, order',
      mindMapNodes: 'id, goalId',
      mindMapEdges: 'id, goalId, source, target',
      vitamins: 'id, archived, createdAt',
      vitaminLogs: 'id, vitaminId, date, [vitaminId+date]',
      waterLogs: 'id, date, timestamp',
      customWidgets: 'id, template, createdAt',
      customWidgetLogs: 'id, widgetId, date, [widgetId+date]',
      notes: 'id, pinned, updatedAt',
      dailyReviews: 'date, updatedAt',
      appSettings: 'id',
    });
  }
}

export const db = new PlannerDatabase();

let initializedPromise: Promise<AppSettings> | null = null;

export async function ensureAppInitialized(): Promise<AppSettings> {
  if (!initializedPromise) {
    initializedPromise = (async () => {
      const existing = await db.appSettings.get('singleton');
      if (existing) {
        return existing;
      }
      const defaults = createDefaultSettings();
      await db.appSettings.put(defaults);
      return defaults;
    })();
  }
  return initializedPromise;
}

export async function updateAppSettings(patch: Partial<AppSettings>): Promise<void> {
  const current = (await db.appSettings.get('singleton')) ?? createDefaultSettings();
  await db.appSettings.put({
    ...current,
    ...patch,
    id: 'singleton',
    updatedAt: new Date().toISOString(),
  });
}

export async function requestPersistentStorage(): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.storage?.persist) {
    try {
      return await navigator.storage.persist();
    } catch {
      return false;
    }
  }
  return false;
}