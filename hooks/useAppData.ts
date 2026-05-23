'use client';
import { useLocalStorage } from './useLocalStorage';
import { INITIAL_DATA } from '@/lib/mockData';
import { AppData, TimetableBlock, DailyLog, Habit, Subject, StudySession } from '@/types';
import { today } from '@/lib/utils';
import { useCallback } from 'react';

export function useAppData() {
  const { value: data, setValue: setData, hydrated } = useLocalStorage<AppData>(
    'jee-tracker-v1',
    INITIAL_DATA
  );

  // ── Timetable ──
  const addBlock = useCallback((block: Omit<TimetableBlock, 'id'>) => {
    setData(d => ({
      ...d,
      timetable: [...d.timetable, { ...block, id: `t${Date.now()}` }],
    }));
  }, [setData]);

  const updateBlock = useCallback((id: string, patch: Partial<TimetableBlock>) => {
    setData(d => ({
      ...d,
      timetable: d.timetable.map(b => b.id === id ? { ...b, ...patch } : b),
    }));
  }, [setData]);

  const deleteBlock = useCallback((id: string) => {
    setData(d => ({ ...d, timetable: d.timetable.filter(b => b.id !== id) }));
  }, [setData]);

  const toggleBlock = useCallback((id: string) => {
    setData(d => ({
      ...d,
      timetable: d.timetable.map(b => b.id === id ? { ...b, completed: !b.completed } : b),
    }));
  }, [setData]);

  // ── Daily Log ──
  const todayLog = data.dailyLogs.find(l => l.date === today()) ?? null;

  const upsertDailyLog = useCallback((patch: Partial<DailyLog>) => {
    setData(d => {
      const existing = d.dailyLogs.find(l => l.date === today());
      const base: DailyLog = existing ?? {
        date: today(), studyHours: 0, sleepHours: 7, mood: 3, energy: 5,
        focus: 5, waterIntake: 4, exerciseCompleted: false, revisionDone: false,
        tasksCompleted: 0, totalTasks: 10,
      };
      const updated = { ...base, ...patch };
      return {
        ...d,
        dailyLogs: existing
          ? d.dailyLogs.map(l => l.date === today() ? updated : l)
          : [...d.dailyLogs, updated],
      };
    });
  }, [setData]);

  // ── Habits ──
  const toggleHabit = useCallback((habitId: string, date: string = today()) => {
    setData(d => ({
      ...d,
      habits: d.habits.map(h => {
        if (h.id !== habitId) return h;
        const has = h.completedDates.includes(date);
        return {
          ...h,
          completedDates: has
            ? h.completedDates.filter(d2 => d2 !== date)
            : [...h.completedDates, date],
        };
      }),
    }));
  }, [setData]);

  // ── Study Sessions ──
  const addStudySession = useCallback((session: Omit<StudySession, 'id'>) => {
    setData(d => ({
      ...d,
      studySessions: [...d.studySessions, { ...session, id: `ss${Date.now()}` }],
    }));
  }, [setData]);

  // ── Settings ──
  const updateSettings = useCallback((patch: Partial<AppData['settings']>) => {
    setData(d => ({ ...d, settings: { ...d.settings, ...patch } }));
  }, [setData]);

  // ── Subject ──
  const updateSubject = useCallback((id: Subject['id'], patch: Partial<Subject>) => {
    setData(d => ({
      ...d,
      subjects: d.subjects.map(s => s.id === id ? { ...s, ...patch } : s),
    }));
  }, [setData]);

  const resetData = useCallback(() => {
    setData(INITIAL_DATA);
  }, [setData]);

  return {
    data,
    hydrated,
    // timetable
    addBlock, updateBlock, deleteBlock, toggleBlock,
    // daily log
    todayLog, upsertDailyLog,
    // habits
    toggleHabit,
    // sessions
    addStudySession,
    // settings
    updateSettings,
    // subjects
    updateSubject,
    // misc
    resetData,
  };
}
