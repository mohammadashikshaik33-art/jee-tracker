import { AppData } from '@/types';
import { format, subDays } from 'date-fns';

function d(daysAgo: number) {
  return format(subDays(new Date(), daysAgo), 'yyyy-MM-dd');
}

export const INITIAL_DATA: AppData = {
  settings: {
    name: 'Aspirant',
    targetJEEYear: 2027,
    dailyStudyGoal: 10,
    pomodoroWork: 25,
    pomodoroBreak: 5,
    pomodoroLongBreak: 15,
  },

  timetable: [
    { id: 't1', startTime: '05:30', endTime: '06:00', subject: 'Wake Up & Freshen', type: 'break', color: '#10B981', completed: false },
    { id: 't2', startTime: '06:00', endTime: '08:30', subject: 'Mathematics', type: 'study', color: '#F59E0B', completed: false, notes: 'Calculus - Integration' },
    { id: 't3', startTime: '08:30', endTime: '09:00', subject: 'Breakfast + Walk', type: 'break', color: '#10B981', completed: false },
    { id: 't4', startTime: '09:00', endTime: '11:30', subject: 'Physics', type: 'study', color: '#06B6D4', completed: false, notes: 'Mechanics - Rotational Motion' },
    { id: 't5', startTime: '11:30', endTime: '12:00', subject: 'Short Break', type: 'break', color: '#10B981', completed: false },
    { id: 't6', startTime: '12:00', endTime: '14:00', subject: 'Chemistry', type: 'study', color: '#8B5CF6', completed: false, notes: 'Organic Chemistry' },
    { id: 't7', startTime: '14:00', endTime: '15:00', subject: 'Lunch + Rest', type: 'break', color: '#10B981', completed: false },
    { id: 't8', startTime: '15:00', endTime: '17:30', subject: 'Physics', type: 'revision', color: '#F43F5E', completed: false, notes: 'PYQs - 2015-2020' },
    { id: 't9', startTime: '17:30', endTime: '18:00', subject: 'Exercise', type: 'exercise', color: '#F59E0B', completed: false },
    { id: 't10', startTime: '18:00', endTime: '20:30', subject: 'Mathematics', type: 'revision', color: '#F43F5E', completed: false },
    { id: 't11', startTime: '20:30', endTime: '21:00', subject: 'Dinner', type: 'break', color: '#10B981', completed: false },
    { id: 't12', startTime: '21:00', endTime: '23:00', subject: 'Chemistry', type: 'study', color: '#8B5CF6', completed: false },
    { id: 't13', startTime: '23:00', endTime: '23:30', subject: 'Daily Review & Planning', type: 'revision', color: '#6366F1', completed: false },
    { id: 't14', startTime: '23:30', endTime: '05:30', subject: 'Sleep', type: 'sleep', color: '#6366F1', completed: false },
  ],

  dailyLogs: Array.from({ length: 30 }, (_, i) => ({
    date: d(29 - i),
    studyHours: 6 + Math.random() * 4,
    sleepHours: 6 + Math.random() * 2,
    mood: Math.ceil(Math.random() * 2) + 3,
    energy: Math.ceil(Math.random() * 4) + 6,
    focus: Math.ceil(Math.random() * 4) + 6,
    waterIntake: Math.ceil(Math.random() * 4) + 4,
    exerciseCompleted: Math.random() > 0.35,
    revisionDone: Math.random() > 0.25,
    mockTestScore: Math.random() > 0.5 ? Math.round(45 + Math.random() * 40) : undefined,
    tasksCompleted: Math.ceil(Math.random() * 8) + 4,
    totalTasks: 12,
  })),

  habits: [
    {
      id: 'h1',
      name: 'Wake up by 5:30 AM',
      icon: '🌅',
      color: '#F59E0B',
      completedDates: Array.from({ length: 22 }, (_, i) => d(i)).filter(() => Math.random() > 0.25),
    },
    {
      id: 'h2',
      name: 'No phone during study',
      icon: '📵',
      color: '#6366F1',
      completedDates: Array.from({ length: 22 }, (_, i) => d(i)).filter(() => Math.random() > 0.3),
    },
    {
      id: 'h3',
      name: 'Revision completed',
      icon: '📚',
      color: '#8B5CF6',
      completedDates: Array.from({ length: 22 }, (_, i) => d(i)).filter(() => Math.random() > 0.2),
    },
    {
      id: 'h4',
      name: 'PYQs solved (10+)',
      icon: '📝',
      color: '#06B6D4',
      completedDates: Array.from({ length: 22 }, (_, i) => d(i)).filter(() => Math.random() > 0.4),
    },
    {
      id: 'h5',
      name: 'Workout / Walk done',
      icon: '🏃',
      color: '#10B981',
      completedDates: Array.from({ length: 22 }, (_, i) => d(i)).filter(() => Math.random() > 0.35),
    },
    {
      id: 'h6',
      name: 'Meditation (10 min)',
      icon: '🧘',
      color: '#A78BFA',
      completedDates: Array.from({ length: 22 }, (_, i) => d(i)).filter(() => Math.random() > 0.45),
    },
    {
      id: 'h7',
      name: 'Sleep by 11:30 PM',
      icon: '🌙',
      color: '#6366F1',
      completedDates: Array.from({ length: 22 }, (_, i) => d(i)).filter(() => Math.random() > 0.3),
    },
  ],

  subjects: [
    {
      id: 'physics',
      name: 'Physics',
      color: '#06B6D4',
      emoji: '⚡',
      hoursStudied: 142,
      confidence: 68,
      mockAccuracy: 72,
      revisionFrequency: 4,
      weeklyHours: [3, 3.5, 2.5, 4, 3, 4.5, 3],
      weakChapters: [
        { name: 'Rotational Motion', confidence: 45 },
        { name: 'Electromagnetic Induction', confidence: 52 },
        { name: 'Modern Physics', confidence: 58 },
        { name: 'Fluid Mechanics', confidence: 61 },
      ],
    },
    {
      id: 'chemistry',
      name: 'Chemistry',
      color: '#10B981',
      emoji: '🧪',
      hoursStudied: 128,
      confidence: 74,
      mockAccuracy: 78,
      revisionFrequency: 3,
      weeklyHours: [2.5, 3, 3.5, 3, 2, 3.5, 2.5],
      weakChapters: [
        { name: 'Organic Reactions', confidence: 55 },
        { name: 'Electrochemistry', confidence: 60 },
        { name: 'd & f Block Elements', confidence: 65 },
      ],
    },
    {
      id: 'mathematics',
      name: 'Mathematics',
      color: '#F59E0B',
      emoji: '∑',
      hoursStudied: 168,
      confidence: 82,
      mockAccuracy: 85,
      revisionFrequency: 5,
      weeklyHours: [4, 3.5, 4.5, 3, 4, 5, 4],
      weakChapters: [
        { name: 'Probability', confidence: 62 },
        { name: 'Vector Algebra', confidence: 70 },
        { name: '3D Geometry', confidence: 68 },
      ],
    },
  ],

  studySessions: Array.from({ length: 15 }, (_, i) => ({
    id: `ss${i}`,
    date: d(i),
    startTime: '09:00',
    duration: 90 + Math.ceil(Math.random() * 90),
    subject: ['Physics', 'Chemistry', 'Mathematics'][Math.floor(Math.random() * 3)],
    task: ['PYQ Practice', 'Chapter Study', 'Revision', 'Mock Test'][Math.floor(Math.random() * 4)],
    pomodorosCompleted: Math.ceil(Math.random() * 6) + 1,
    focusRating: Math.ceil(Math.random() * 2) + 3,
  })),
};

export const DAILY_QUOTES = [
  { text: "Success is the sum of small efforts, repeated day in and day out.", author: "Robert Collier" },
  { text: "The difference between ordinary and extraordinary is that little extra.", author: "Jimmy Johnson" },
  { text: "Don't wish it were easier, wish you were better.", author: "Jim Rohn" },
  { text: "Discipline is choosing between what you want now and what you want most.", author: "Augusta F. Kantra" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Hard work beats talent when talent doesn't work hard.", author: "Tim Notke" },
  { text: "One day you'll look back and realize you were blooming all along.", author: "Morgan Harper Nichols" },
  { text: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
  { text: "Small daily improvements are the key to staggering long-term results.", author: "Robin Sharma" },
  { text: "Every expert was once a beginner. Every pro was once an amateur.", author: "Robin Sharma" },
];

export function getTodayQuote(): typeof DAILY_QUOTES[number] {
  const idx = new Date().getDate() % DAILY_QUOTES.length;
  return DAILY_QUOTES[idx];
}
