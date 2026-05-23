export type BlockType = 'study' | 'class' | 'break' | 'exercise' | 'sleep' | 'revision';

export interface TimetableBlock {
  id: string;
  startTime: string;
  endTime: string;
  subject: string;
  type: BlockType;
  color: string;
  completed: boolean;
  notes?: string;
}

export interface DailyLog {
  date: string;
  studyHours: number;
  sleepHours: number;
  mood: number;
  energy: number;
  focus: number;
  waterIntake: number;
  exerciseCompleted: boolean;
  revisionDone: boolean;
  mockTestScore?: number;
  tasksCompleted: number;
  totalTasks: number;
}

export interface Habit {
  id: string;
  name: string;
  icon: string;
  color: string;
  completedDates: string[];
}

export interface WeakChapter {
  name: string;
  confidence: number;
}

export interface Subject {
  id: 'physics' | 'chemistry' | 'mathematics';
  name: string;
  color: string;
  emoji: string;
  hoursStudied: number;
  confidence: number;
  mockAccuracy: number;
  weakChapters: WeakChapter[];
  revisionFrequency: number;
  weeklyHours: number[];
}

export interface StudySession {
  id: string;
  date: string;
  startTime: string;
  duration: number;
  subject: string;
  task: string;
  pomodorosCompleted: number;
  focusRating: number;
}

export interface AppSettings {
  name: string;
  targetJEEYear: number;
  dailyStudyGoal: number;
  pomodoroWork: number;
  pomodoroBreak: number;
  pomodoroLongBreak: number;
}

export interface AppData {
  timetable: TimetableBlock[];
  dailyLogs: DailyLog[];
  habits: Habit[];
  subjects: Subject[];
  studySessions: StudySession[];
  settings: AppSettings;
}

export interface NavItem {
  href: string;
  label: string;
  icon: string;
}
