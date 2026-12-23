export type ThemeMode = 'light' | 'dark' | 'system';
export type ColorPalette = 'purple' | 'ocean' | 'sage' | 'sunset';
export type FontScale = 'sm' | 'md' | 'lg';

export type MainTab = 'day' | 'calendar' | 'goals' | 'habits';
export type OverlayScreen = 'none' | 'settings' | 'daily-summary' | 'analytics' | 'notes';

export type Priority = 'low' | 'medium' | 'high';

export type TaskType = 'scheduled' | 'unscheduled' | 'deadline';
export type TaskStatus = 'active' | 'completed' | 'overdue';

export interface SubtaskItem {
  id: string;
  title: string;
  completed: boolean;
}

export interface RecurrenceRule {
  type: 'none' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'custom';
  interval: number;
  daysOfWeek?: number[];
  endDate?: string | null;
}

export interface ReminderConfig {
  enabled: boolean;
  offsetMinutes: number;
  customTime?: string | null;
}

export interface TaskHistoryEntry {
  timestamp: string;
  action: 'created' | 'updated' | 'completed' | 'reopened' | 'postponed' | 'moved_unscheduled';
  details?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: Priority;
  taskType: TaskType;
  plannedDate: string | null;
  plannedTime: string | null;
  startDate: string | null;
  deadlineAt: string | null;
  countsInDailyProgress: boolean;
  status: TaskStatus;
  completedAt: string | null;
  subtasks: SubtaskItem[];
  recurrence: RecurrenceRule | null;
  reminder: ReminderConfig | null;
  goalId: string | null;
  subgoalId: string | null;
  postponeCount: number;
  history: TaskHistoryEntry[];
  createdAt: string;
  updatedAt: string;
}

export type EventType =
  | 'work_meeting'
  | 'personal_meeting'
  | 'birthday'
  | 'call_message'
  | 'reminder'
  | 'other';

export interface EventItem {
  id: string;
  title: string;
  description: string;
  eventType: EventType;
  date: string;
  startTime: string | null;
  endTime: string | null;
  isAllDay: boolean;
  contactName: string | null;
  recurrence: RecurrenceRule | null;
  reminder: ReminderConfig | null;
  createdAt: string;
  updatedAt: string;
}

export type HabitScheduleType =
  | 'daily'
  | 'specific_days'
  | 'single_day'
  | 'times_per_week'
  | 'every_n_days'
  | 'custom';

export interface HabitScheduleConfig {
  daysOfWeek?: number[];
  timesPerWeek?: number;
  intervalDays?: number;
  startDate?: string;
  customDates?: string[];
}

export interface Habit {
  id: string;
  title: string;
  icon: string;
  color: string;
  category: string;
  description: string;
  scheduleType: HabitScheduleType;
  scheduleConfig: HabitScheduleConfig;
  reminderTime: string | null;
  targetCount: number;
  unit: string;
  trackingMode: 'boolean' | 'counter';
  archived: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface HabitLog {
  id: string;
  habitId: string;
  date: string;
  value: number;
  completed: boolean;
  updatedAt: string;
}

export type GoalCategory =
  | 'health'
  | 'finance'
  | 'family'
  | 'career'
  | 'education'
  | 'personal'
  | 'travel'
  | 'other';

export interface Goal {
  id: string;
  title: string;
  description: string;
  category: GoalCategory;
  coverImage: string | null;
  icon: string;
  startDate: string;
  deadline: string;
  priority: Priority;
  progressMode: 'auto' | 'manual';
  manualProgress: number;
  linkedHabitIds: string[];
  archived: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Subgoal {
  id: string;
  goalId: string;
  parentSubgoalId: string | null;
  title: string;
  description: string;
  deadline: string | null;
  progressMode: 'auto' | 'manual';
  manualProgress: number;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface MindMapNodeState {
  id: string;
  goalId: string;
  x: number;
  y: number;
  collapsed: boolean;
}

export interface MindMapEdgeState {
  id: string;
  goalId: string;
  source: string;
  target: string;
}

export interface Vitamin {
  id: string;
  name: string;
  dosesPerDay: number;
  doseTimes: string[];
  scheduleType: 'daily' | 'specific_days' | 'every_n_days';
  daysOfWeek?: number[];
  intervalDays?: number;
  remindersEnabled: boolean;
  archived: boolean;
  createdAt: string;
}

export interface VitaminLog {
  id: string;
  vitaminId: string;
  date: string;
  takenDoses: Array<{ index: number; timestamp: string }>;
  updatedAt: string;
}

export interface WaterLog {
  id: string;
  date: string;
  amountMl: number;
  timestamp: string;
}

export type CustomWidgetTemplate =
  | 'sleep'
  | 'steps'
  | 'workout'
  | 'reading'
  | 'finance'
  | 'notes'
  | 'language'
  | 'calories'
  | 'custom';

export interface CustomWidget {
  id: string;
  template: CustomWidgetTemplate;
  title: string;
  icon: string;
  unit: string;
  targetValue: number;
  inputMode: 'increment' | 'value' | 'boolean' | 'duration';
  stepValue: number;
  color: string;
  createdAt: string;
}

export interface CustomWidgetLog {
  id: string;
  widgetId: string;
  date: string;
  value: number;
  note?: string;
  timestamp: string;
}

export interface NoteItem {
  id: string;
  title: string;
  content: string;
  pinned: boolean;
  color: string;
  createdAt: string;
  updatedAt: string;
}

export interface DailyReview {
  date: string;
  note: string;
  updatedAt: string;
}

export type DashboardWidgetType =
  | 'vitamins'
  | 'water'
  | 'day_progress'
  | 'today_tasks'
  | 'upcoming_events'
  | 'streak'
  | 'habits'
  | 'goals'
  | 'custom';

export type WidgetSize = 'sm' | 'md' | 'lg';

export interface DashboardWidgetConfig {
  id: string;
  type: DashboardWidgetType;
  customWidgetId?: string;
  visible: boolean;
  size: WidgetSize;
  order: number;
}

export interface NotificationSettings {
  tasks: { enabled: boolean; defaultTime: string };
  deadlines: { enabled: boolean; hoursBefore: number };
  events: { enabled: boolean; minutesBefore: number };
  birthdays: { enabled: boolean; time: string };
  vitamins: { enabled: boolean; time: string };
  water: { enabled: boolean; intervalHours: number; startTime: string; endTime: string };
  habits: { enabled: boolean; defaultTime: string };
}

export interface StreakCriteria {
  includeTasks: boolean;
  minTaskCompletionPercent: number;
  includeHabits: boolean;
  includeWater: boolean;
  includeVitamins: boolean;
}

export interface AppSettings {
  id: 'singleton';
  schemaVersion: number;
  profileName: string;
  profileMotto: string;
  themeMode: ThemeMode;
  colorPalette: ColorPalette;
  fontScale: FontScale;
  dailyWaterGoalMl: number;
  waterUnit: 'ml' | 'l' | 'oz';
  dateFormat: 'dd.MM.yyyy' | 'dd MMM yyyy' | 'yyyy-MM-dd';
  timeFormat: '24h' | '12h';
  firstDayOfWeek: 1 | 0;
  dashboardWidgets: DashboardWidgetConfig[];
  streakCriteria: StreakCriteria;
  notifications: NotificationSettings;
  lastRolloverPromptDate: string | null;
  updatedAt: string;
}

export interface BackupPayload {
  schemaVersion: number;
  exportedAt: string;
  app: 'personal-life-planner';
  data: {
    tasks: Task[];
    events: EventItem[];
    habits: Habit[];
    habitLogs: HabitLog[];
    goals: Goal[];
    subgoals: Subgoal[];
    mindMapNodes: MindMapNodeState[];
    mindMapEdges: MindMapEdgeState[];
    vitamins: Vitamin[];
    vitaminLogs: VitaminLog[];
    waterLogs: WaterLog[];
    customWidgets: CustomWidget[];
    customWidgetLogs: CustomWidgetLog[];
    notes: NoteItem[];
    dailyReviews: DailyReview[];
    appSettings: AppSettings[];
  };
}