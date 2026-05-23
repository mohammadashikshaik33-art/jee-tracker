import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { format, parseISO, differenceInDays } from 'date-fns';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function today(): string {
  return format(new Date(), 'yyyy-MM-dd');
}

export function formatDate(date: string): string {
  return format(parseISO(date), 'MMM d, yyyy');
}

export function timeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

export function minutesToHours(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

export function blockDurationMinutes(start: string, end: string): number {
  return timeToMinutes(end) - timeToMinutes(start);
}

export function blockDurationHours(start: string, end: string): number {
  return blockDurationMinutes(start, end) / 60;
}

export function formatTime12(time: string): string {
  const [h, m] = time.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 || 12;
  return `${hour}:${String(m).padStart(2, '0')} ${period}`;
}

export function greetingByTime(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  if (hour < 21) return 'Good evening';
  return 'Burning midnight oil';
}

export function calculateStreak(completedDates: string[]): number {
  if (!completedDates.length) return 0;
  const sorted = [...completedDates].sort().reverse();
  const todayStr = today();
  let streak = 0;
  let check = todayStr;
  for (const date of sorted) {
    if (date === check) {
      streak++;
      const d = parseISO(check);
      d.setDate(d.getDate() - 1);
      check = format(d, 'yyyy-MM-dd');
    } else break;
  }
  return streak;
}

export function productivityScore(log: {
  studyHours: number;
  sleepHours: number;
  focus: number;
  energy: number;
  exerciseCompleted: boolean;
  revisionDone: boolean;
  waterIntake: number;
} | null, goalHours: number): number {
  if (!log) return 0;
  let score = 0;
  score += Math.min((log.studyHours / goalHours) * 40, 40);
  score += (log.focus / 10) * 20;
  score += (log.energy / 10) * 15;
  if (log.exerciseCompleted) score += 10;
  if (log.revisionDone) score += 10;
  score += Math.min(log.waterIntake, 8) * 0.625;
  return Math.round(score);
}

export function getLast7Days(): string[] {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return format(d, 'yyyy-MM-dd');
  });
}

export function getLast30Days(): string[] {
  return Array.from({ length: 30 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (29 - i));
    return format(d, 'yyyy-MM-dd');
  });
}

export function scoreColor(score: number): string {
  if (score >= 80) return '#10B981';
  if (score >= 60) return '#6366F1';
  if (score >= 40) return '#F59E0B';
  return '#F43F5E';
}

export function moodEmoji(mood: number): string {
  const emojis = ['', '😩', '😕', '😐', '🙂', '😄'];
  return emojis[mood] ?? '😐';
}

export const BLOCK_COLORS: Record<string, string> = {
  study: '#6366F1',
  class: '#06B6D4',
  break: '#10B981',
  exercise: '#F59E0B',
  sleep: '#8B5CF6',
  revision: '#F43F5E',
};

export const SUBJECT_COLORS: Record<string, string> = {
  physics: '#06B6D4',
  chemistry: '#10B981',
  mathematics: '#F59E0B',
};
