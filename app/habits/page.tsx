'use client';
import { motion } from 'framer-motion';
import { Flame, CheckCircle2, Circle, Award } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import { useAppData } from '@/hooks/useAppData';
import { calculateStreak, getLast30Days, today } from '@/lib/utils';

export default function HabitsPage() {
  const { data, hydrated, toggleHabit } = useAppData();
  const last30 = getLast30Days();
  const todayStr = today();

  const totalHabits = data.habits.length;
  const doneToday = data.habits.filter(h => h.completedDates.includes(todayStr)).length;
  const overallStreak = data.habits.reduce((max, h) => Math.max(max, calculateStreak(h.completedDates)), 0);

  if (!hydrated) return <div className="text-ink-secondary animate-pulse py-20 text-center font-display">Loading habits…</div>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-ink-primary">Habit Tracker</h1>
        <p className="text-sm text-ink-secondary mt-0.5">Small actions. Massive results.</p>
      </motion.div>

      {/* Overview */}
      <div className="grid grid-cols-3 gap-3">
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.05 }}
          className="glass rounded-xl p-4 text-center">
          <p className="text-2xl font-display font-bold text-brand-emerald">{doneToday}/{totalHabits}</p>
          <p className="text-xs text-ink-secondary mt-1">Today</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}
          className="glass rounded-xl p-4 text-center">
          <p className="text-2xl font-display font-bold text-brand-amber flex items-center justify-center gap-1">
            <Flame size={20} /> {overallStreak}
          </p>
          <p className="text-xs text-ink-secondary mt-1">Best Streak</p>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 }}
          className="glass rounded-xl p-4 text-center">
          <p className="text-2xl font-display font-bold text-brand-indigo-light">
            {Math.round((doneToday / totalHabits) * 100)}%
          </p>
          <p className="text-xs text-ink-secondary mt-1">Completion</p>
        </motion.div>
      </div>

      {/* Today's habits */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="glass rounded-2xl p-5">
        <p className="text-sm font-display font-semibold text-ink-secondary uppercase tracking-wider mb-4">
          Today · {format(new Date(), 'MMMM d')}
        </p>

        {/* Overall progress bar */}
        <div className="mb-5">
          <div className="flex justify-between text-xs text-ink-secondary mb-1.5">
            <span>{doneToday} of {totalHabits} habits done</span>
            <span>{Math.round((doneToday / totalHabits) * 100)}%</span>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(doneToday / totalHabits) * 100}%` }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full"
              style={{ background: 'linear-gradient(90deg, #6366F1, #10B981)' }}
            />
          </div>
        </div>

        <div className="space-y-3">
          {data.habits.map((habit, i) => {
            const done = habit.completedDates.includes(todayStr);
            const streak = calculateStreak(habit.completedDates);
            return (
              <motion.div
                key={habit.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + i * 0.05 }}
                className="flex items-center gap-4 p-3 rounded-xl transition-all cursor-pointer group"
                style={{ background: done ? `${habit.color}10` : 'rgba(13,21,39,0.4)', border: `1px solid ${done ? `${habit.color}30` : 'rgba(99,102,241,0.1)'}` }}
                onClick={() => toggleHabit(habit.id)}
              >
                {/* Emoji */}
                <span className="text-xl select-none">{habit.icon}</span>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-ink-primary">{habit.name}</p>
                  <div className="flex items-center gap-3 mt-0.5">
                    {streak > 0 && (
                      <span className="text-[11px] text-brand-amber flex items-center gap-1">
                        <Flame size={10} /> {streak}d streak
                      </span>
                    )}
                    <span className="text-[11px] text-ink-dim">
                      {habit.completedDates.filter(d => last30.includes(d)).length}/30 this month
                    </span>
                  </div>
                </div>

                {/* Toggle */}
                <div className="transition-transform group-hover:scale-110">
                  {done
                    ? <CheckCircle2 size={24} style={{ color: habit.color }} />
                    : <Circle size={24} className="text-ink-dim group-hover:text-ink-secondary transition-colors" />
                  }
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* 30-day heatmaps */}
      <div className="space-y-4">
        <p className="text-sm font-display font-semibold text-ink-secondary uppercase tracking-wider">30-Day History</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {data.habits.map((habit, i) => (
            <motion.div
              key={habit.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.07 }}
              className="glass rounded-xl p-4"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-base">{habit.icon}</span>
                <p className="text-xs font-semibold text-ink-primary truncate">{habit.name}</p>
                <span className="ml-auto text-[10px] text-brand-amber flex items-center gap-0.5">
                  <Flame size={9} /> {calculateStreak(habit.completedDates)}
                </span>
              </div>
              <div className="grid gap-1" style={{ gridTemplateColumns: 'repeat(10, 1fr)' }}>
                {last30.map(d => {
                  const done = habit.completedDates.includes(d);
                  const isT = d === todayStr;
                  return (
                    <div
                      key={d}
                      title={format(parseISO(d), 'MMM d')}
                      className="aspect-square rounded cursor-pointer transition-transform hover:scale-125"
                      style={{
                        background: done ? habit.color : 'rgba(255,255,255,0.04)',
                        opacity: done ? 1 : 0.5,
                        outline: isT ? `1.5px solid ${habit.color}` : 'none',
                      }}
                      onClick={() => toggleHabit(habit.id, d)}
                    />
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Achievement badges */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass rounded-2xl p-5"
      >
        <p className="text-sm font-display font-semibold text-ink-secondary uppercase tracking-wider mb-4">Achievements</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {ACHIEVEMENTS.filter(a => a.unlocked(data.habits, overallStreak)).map(a => (
            <div key={a.id} className="rounded-xl p-3 text-center" style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)' }}>
              <div className="text-2xl mb-1">{a.icon}</div>
              <p className="text-xs font-display font-bold text-brand-amber">{a.name}</p>
              <p className="text-[10px] text-ink-dim mt-0.5">{a.desc}</p>
            </div>
          ))}
          {ACHIEVEMENTS.filter(a => !a.unlocked(data.habits, overallStreak)).slice(0, 4 - ACHIEVEMENTS.filter(a => a.unlocked(data.habits, overallStreak)).length).map(a => (
            <div key={a.id} className="rounded-xl p-3 text-center opacity-30 grayscale" style={{ background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.1)' }}>
              <div className="text-2xl mb-1">{a.icon}</div>
              <p className="text-xs font-display font-bold text-ink-dim">{a.name}</p>
              <p className="text-[10px] text-ink-dim mt-0.5">{a.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

const ACHIEVEMENTS = [
  { id: 'a1', icon: '🔥', name: '7-Day Streak', desc: 'Any habit 7 days straight', unlocked: (_: any, streak: number) => streak >= 7 },
  { id: 'a2', icon: '💪', name: 'Iron Will', desc: '14-day streak achieved', unlocked: (_: any, streak: number) => streak >= 14 },
  { id: 'a3', icon: '🏆', name: 'Champion', desc: '21-day streak achieved', unlocked: (_: any, streak: number) => streak >= 21 },
  { id: 'a4', icon: '⚡', name: 'First Win', desc: 'Complete all habits in a day', unlocked: (habits: any[]) => {
    const todayStr = today();
    return habits.every(h => h.completedDates.includes(todayStr));
  }},
];
