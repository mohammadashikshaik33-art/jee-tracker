'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen, Flame, Target, Zap, Moon, Droplets,
  TrendingUp, CheckCircle2, Dumbbell, RefreshCcw,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import { format } from 'date-fns';
import { useAppData } from '@/hooks/useAppData';
import { StatsCard } from '@/components/ui/StatsCard';
import { ProgressRing } from '@/components/ui/ProgressRing';
import {
  greetingByTime, today, getLast7Days, productivityScore,
  calculateStreak, scoreColor, moodEmoji,
} from '@/lib/utils';
import { getTodayQuote } from '@/lib/mockData';

const SLIDER_CONFIG = [
  { key: 'studyHours', label: 'Study Hours', min: 0, max: 16, step: 0.5, unit: 'h', icon: '📖' },
  { key: 'sleepHours', label: 'Sleep Hours', min: 0, max: 12, step: 0.5, unit: 'h', icon: '🌙' },
  { key: 'energy', label: 'Energy Level', min: 1, max: 10, step: 1, unit: '/10', icon: '⚡' },
  { key: 'focus', label: 'Focus Score', min: 1, max: 10, step: 1, unit: '/10', icon: '🎯' },
  { key: 'waterIntake', label: 'Water Glasses', min: 0, max: 12, step: 1, unit: 'gl', icon: '💧' },
  { key: 'mood', label: 'Mood', min: 1, max: 5, step: 1, unit: '', icon: '😊' },
];

export default function DashboardPage() {
  const { data, hydrated, todayLog, upsertDailyLog } = useAppData();
  const [quote] = useState(getTodayQuote());

  const [log, setLog] = useState({
    studyHours: 0, sleepHours: 7, energy: 6, focus: 6,
    waterIntake: 4, mood: 3, exerciseCompleted: false, revisionDone: false,
  });

  useEffect(() => {
    if (todayLog) {
      setLog({
        studyHours: todayLog.studyHours,
        sleepHours: todayLog.sleepHours,
        energy: todayLog.energy,
        focus: todayLog.focus,
        waterIntake: todayLog.waterIntake,
        mood: todayLog.mood,
        exerciseCompleted: todayLog.exerciseCompleted,
        revisionDone: todayLog.revisionDone,
      });
    }
  }, [todayLog]);

  const handleSlider = (key: string, val: number) => {
    const next = { ...log, [key]: val };
    setLog(next);
    upsertDailyLog(next);
  };

  const handleToggle = (key: 'exerciseCompleted' | 'revisionDone') => {
    const next = { ...log, [key]: !log[key] };
    setLog(next);
    upsertDailyLog(next);
  };

  const score = productivityScore(log, data.settings.dailyStudyGoal);
  const scoreCol = scoreColor(score);

  // Streak = longest chain in any habit
  const habitStreak = Math.max(0, ...data.habits.map(h => calculateStreak(h.completedDates)));

  // Weekly study chart
  const weekDays = getLast7Days();
  const chartData = weekDays.map(d => {
    const entry = data.dailyLogs.find(l => l.date === d);
    return {
      day: format(new Date(d), 'EEE'),
      hours: entry ? Math.round(entry.studyHours * 10) / 10 : 0,
      isToday: d === today(),
    };
  });

  const totalStudied = data.dailyLogs
    .filter(l => weekDays.includes(l.date))
    .reduce((s, l) => s + l.studyHours, 0);

  const completedBlocks = data.timetable.filter(b => b.completed).length;
  const totalBlocks = data.timetable.length;

  if (!hydrated) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-ink-secondary animate-pulse font-display">Loading your dashboard…</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* ── Greeting ── */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
      >
        <div>
          <h1 className="text-2xl md:text-3xl font-display font-bold text-ink-primary">
            {greetingByTime()},{' '}
            <span className="grad-text">{data.settings.name}</span> 👋
          </h1>
          <p className="text-ink-secondary mt-1 text-sm">
            {format(new Date(), "EEEE, MMMM d, yyyy")} · Day{' '}
            <span className="text-brand-indigo-light font-semibold">
              {Math.ceil((new Date().getTime() - new Date('2025-06-01').getTime()) / 86400000)}
            </span>{' '}
            of your JEE journey
          </p>
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-xl p-4 max-w-sm"
        >
          <p className="text-xs text-ink-secondary italic">"{quote.text}"</p>
          <p className="text-[10px] text-brand-indigo-light mt-1 font-semibold">— {quote.author}</p>
        </motion.div>
      </motion.div>

      {/* ── Stats Grid ── */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <StatsCard label="Study Hours" value={`${log.studyHours}h`} sub={`Goal: ${data.settings.dailyStudyGoal}h`} icon={BookOpen} color="#6366F1" delay={0.05} />
        <StatsCard label="Streak" value={`${habitStreak}d`} sub="consecutive days" icon={Flame} color="#F59E0B" delay={0.1} />
        <StatsCard label="Focus Score" value={`${log.focus}/10`} sub="today" icon={Target} color="#06B6D4" delay={0.15} />
        <StatsCard label="Energy" value={`${log.energy}/10`} sub="today" icon={Zap} color="#10B981" delay={0.2} />
        <StatsCard label="Sleep" value={`${log.sleepHours}h`} sub="last night" icon={Moon} color="#8B5CF6" delay={0.25} />
        <StatsCard label="Water" value={`${log.waterIntake}gl`} sub="today" icon={Droplets} color="#06B6D4" delay={0.3} />
      </div>

      {/* ── Main Row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Productivity ring + timetable progress */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.35 }}
          className="glass rounded-2xl p-6 flex flex-col items-center gap-4"
        >
          <p className="text-sm font-display font-semibold text-ink-secondary uppercase tracking-wider w-full">Today&apos;s Score</p>
          <ProgressRing
            value={score}
            size={140}
            strokeWidth={10}
            color={scoreCol}
            label={`${score}`}
            sublabel="/ 100"
          />
          <div className="w-full space-y-2">
            <ScoreRow label="Study Progress" value={(log.studyHours / data.settings.dailyStudyGoal) * 100} color="#6366F1" />
            <ScoreRow label="Focus" value={(log.focus / 10) * 100} color="#06B6D4" />
            <ScoreRow label="Energy" value={(log.energy / 10) * 100} color="#10B981" />
          </div>
          <div className="flex w-full gap-3">
            <div className="flex-1 rounded-xl p-3 text-center" style={{ background: 'rgba(99,102,241,0.08)' }}>
              <p className="text-lg font-display font-bold text-brand-emerald">{completedBlocks}</p>
              <p className="text-[10px] text-ink-secondary">blocks done</p>
            </div>
            <div className="flex-1 rounded-xl p-3 text-center" style={{ background: 'rgba(99,102,241,0.08)' }}>
              <p className="text-lg font-display font-bold text-ink-secondary">{totalBlocks - completedBlocks}</p>
              <p className="text-[10px] text-ink-secondary">remaining</p>
            </div>
          </div>
        </motion.div>

        {/* Weekly chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass rounded-2xl p-6 lg:col-span-2"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-sm font-display font-semibold text-ink-secondary uppercase tracking-wider">Weekly Study</p>
              <p className="text-2xl font-display font-bold text-ink-primary mt-0.5">{totalStudied.toFixed(1)}h <span className="text-sm text-ink-secondary font-normal">this week</span></p>
            </div>
            <div className="flex items-center gap-1.5 text-brand-emerald text-sm">
              <TrendingUp size={14} />
              <span className="font-semibold">+12%</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={chartData} barSize={28}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#475569', fontSize: 11, fontFamily: 'DM Sans' }} />
              <YAxis hide />
              <Tooltip
                contentStyle={{ background: '#111E33', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 10, color: '#EEF2FF', fontSize: 12 }}
                cursor={{ fill: 'rgba(99,102,241,0.06)' }}
                formatter={(v: number) => [`${v}h`, 'Study']}
              />
              <Bar dataKey="hours" radius={[6, 6, 2, 2]}>
                {chartData.map((entry, i) => (
                  <Cell key={i} fill={entry.isToday ? '#6366F1' : 'rgba(99,102,241,0.3)'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* ── Daily Logger ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
        className="glass rounded-2xl p-6"
      >
        <p className="text-sm font-display font-semibold text-ink-secondary uppercase tracking-wider mb-5">Daily Log — {format(new Date(), 'MMM d')}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SLIDER_CONFIG.map(({ key, label, min, max, step, unit, icon }) => (
            <SliderRow
              key={key}
              label={label}
              icon={icon}
              value={(log as unknown as Record<string, number>)[key]}
              min={min}
              max={max}
              step={step}
              unit={unit === '' ? moodEmoji((log as unknown as Record<string, number>)[key]) : unit}
              onChange={v => handleSlider(key, v)}
            />
          ))}
        </div>

        {/* Toggle rows */}
        <div className="flex flex-wrap gap-3 mt-5 pt-5 border-t" style={{ borderColor: 'rgba(99,102,241,0.1)' }}>
          <ToggleChip
            icon={<Dumbbell size={14} />}
            label="Exercise done"
            checked={log.exerciseCompleted}
            onChange={() => handleToggle('exerciseCompleted')}
            color="#F59E0B"
          />
          <ToggleChip
            icon={<RefreshCcw size={14} />}
            label="Revision done"
            checked={log.revisionDone}
            onChange={() => handleToggle('revisionDone')}
            color="#10B981"
          />
        </div>
      </motion.div>

      {/* ── Today's Timetable Preview ── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass rounded-2xl p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm font-display font-semibold text-ink-secondary uppercase tracking-wider">Today&apos;s Schedule</p>
          <a href="/timetable" className="text-xs text-brand-indigo-light hover:text-brand-indigo transition-colors">View all →</a>
        </div>
        <div className="space-y-2">
          {data.timetable.slice(0, 6).map(block => (
            <div key={block.id} className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'rgba(13,21,39,0.5)' }}>
              <div className="w-2 h-8 rounded-full" style={{ background: block.color }} />
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium ${block.completed ? 'line-through text-ink-dim' : 'text-ink-primary'}`}>{block.subject}</p>
                <p className="text-[11px] text-ink-secondary">{block.startTime} – {block.endTime}</p>
              </div>
              <span className={`badge tag-${block.type}`}>{block.type}</span>
              {block.completed && <CheckCircle2 size={16} className="text-brand-emerald shrink-0" />}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function ScoreRow({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-ink-secondary">{label}</span>
        <span className="text-ink-primary font-semibold">{Math.round(value)}%</span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(value, 100)}%` }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full"
          style={{ background: color }}
        />
      </div>
    </div>
  );
}

function SliderRow({ label, icon, value, min, max, step, unit, onChange }: {
  label: string; icon: string; value: number; min: number; max: number;
  step: number; unit: string; onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-ink-secondary flex items-center gap-1.5">
          <span>{icon}</span> {label}
        </span>
        <span className="text-sm font-display font-bold text-ink-primary">
          {value}{unit}
        </span>
      </div>
      <input
        type="range" className="slider-custom w-full" min={min} max={max} step={step}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        style={{ accentColor: '#6366F1' }}
      />
    </div>
  );
}

function ToggleChip({ icon, label, checked, onChange, color }: {
  icon: React.ReactNode; label: string; checked: boolean; onChange: () => void; color: string;
}) {
  return (
    <button
      onClick={onChange}
      className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all"
      style={{
        background: checked ? `${color}20` : 'rgba(99,102,241,0.06)',
        border: `1px solid ${checked ? `${color}50` : 'rgba(99,102,241,0.15)'}`,
        color: checked ? color : '#94A3B8',
      }}
    >
      {icon}
      {label}
      {checked && <CheckCircle2 size={13} />}
    </button>
  );
}
