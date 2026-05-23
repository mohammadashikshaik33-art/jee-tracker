'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, RotateCcw, SkipForward, Coffee, Moon, Zap, BookOpen, CheckCircle2 } from 'lucide-react';
import { format } from 'date-fns';
import { useTimer, TimerMode } from '@/hooks/useTimer';
import { useAppData } from '@/hooks/useAppData';
import { today } from '@/lib/utils';

const SUBJECTS = ['Mathematics', 'Physics', 'Chemistry', 'General Revision', 'PYQ Practice', 'Mock Test'];
const TASKS = ['Chapter Study', 'PYQ Practice', 'Revision', 'Mock Test', 'Formula Revision', 'Problem Solving'];

const MODE_META: Record<TimerMode, { label: string; color: string; bg: string; icon: any }> = {
  work:      { label: 'Focus Time',  color: '#6366F1', bg: 'rgba(99,102,241,0.12)', icon: Zap },
  break:     { label: 'Short Break', color: '#10B981', bg: 'rgba(16,185,129,0.12)', icon: Coffee },
  longBreak: { label: 'Long Break',  color: '#8B5CF6', bg: 'rgba(139,92,246,0.12)', icon: Moon },
};

export default function StudySessionPage() {
  const { data, addStudySession } = useAppData();
  const [subject, setSubject] = useState('Mathematics');
  const [task, setTask] = useState('Chapter Study');
  const [sessionActive, setSessionActive] = useState(false);
  const [totalFocusSeconds, setTotalFocusSeconds] = useState(0);
  const [focusRating, setFocusRating] = useState(7);
  const [savedSessions, setSavedSessions] = useState<string[]>([]);

  const { pomodoroWork, pomodoroBreak, pomodoroLongBreak } = data.settings;

  const timer = useTimer({
    workMinutes: pomodoroWork,
    breakMinutes: pomodoroBreak,
    longBreakMinutes: pomodoroLongBreak,
    onSessionComplete: (mode) => {
      if (mode === 'work') setTotalFocusSeconds(s => s + pomodoroWork * 60);
    },
  });

  const meta = MODE_META[timer.mode];
  const Icon = meta.icon;
  const circumference = 2 * Math.PI * 90;
  const dashOffset = circumference - (timer.progress / 100) * circumference;

  const elapsedMins = Math.round(totalFocusSeconds / 60) +
    (timer.mode === 'work' && timer.isRunning ? Math.floor((pomodoroWork * 60 - timer.secondsLeft) / 60) : 0);

  const handleSaveSession = () => {
    if (timer.pomodoroCount === 0 && totalFocusSeconds === 0) return;
    const durationMins = Math.round((totalFocusSeconds +
      (timer.mode === 'work' ? (pomodoroWork * 60 - timer.secondsLeft) : 0)) / 60);
    addStudySession({
      date: today(), startTime: format(new Date(), 'HH:mm'),
      duration: durationMins, subject, task,
      pomodorosCompleted: timer.pomodoroCount, focusRating,
    });
    setSavedSessions(s => [...s, `${subject} · ${durationMins}m`]);
    timer.reset();
    setSessionActive(false);
    setTotalFocusSeconds(0);
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-ink-primary">Study Session</h1>
        <p className="text-sm text-ink-secondary mt-0.5">Deep work with Pomodoro technique</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Timer centrepiece */}
        <div className="lg:col-span-2 space-y-5">

          {/* Mode badge */}
          <motion.div key={timer.mode} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-center gap-2 rounded-full px-5 py-2.5 mx-auto w-fit"
            style={{ background: meta.bg, border: `1px solid ${meta.color}40` }}>
            <Icon size={15} style={{ color: meta.color }} />
            <span className="text-sm font-semibold" style={{ color: meta.color }}>{meta.label}</span>
          </motion.div>

          {/* Ring */}
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}
            className="flex justify-center">
            <div className="relative w-56 h-56">
              <div className="absolute inset-0 rounded-full blur-3xl opacity-20 transition-colors duration-1000"
                style={{ background: meta.color }} />
              <svg className="w-full h-full -rotate-90" viewBox="0 0 200 200">
                <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(99,102,241,0.1)" strokeWidth="8" />
                <motion.circle cx="100" cy="100" r="90" fill="none" stroke={meta.color} strokeWidth="8"
                  strokeLinecap="round" strokeDasharray={circumference}
                  animate={{ strokeDashoffset: dashOffset }} transition={{ duration: 0.5 }} />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
                <motion.p key={timer.display} initial={{ scale: 0.9, opacity: 0.8 }} animate={{ scale: 1, opacity: 1 }}
                  className="font-mono text-5xl font-bold text-ink-primary tracking-widest">
                  {timer.display}
                </motion.p>
                <p className="text-xs text-ink-secondary font-display">
                  {timer.mode === 'work' ? `Pomodoro #${timer.pomodoroCount + 1}` : 'Rest up'}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4">
            <button onClick={timer.reset}
              className="w-12 h-12 rounded-full flex items-center justify-center border border-bg-border text-ink-secondary hover:text-ink-primary hover:border-brand-indigo/40 transition-all">
              <RotateCcw size={18} />
            </button>
            <button
              onClick={() => {
                if (!sessionActive) { setSessionActive(true); timer.start(); }
                else timer.isRunning ? timer.pause() : timer.start();
              }}
              className="w-20 h-20 rounded-full flex items-center justify-center transition-all active:scale-95"
              style={{ background: `linear-gradient(135deg, ${meta.color}, ${meta.color}bb)`, boxShadow: `0 0 32px ${meta.color}50` }}>
              {timer.isRunning
                ? <Pause size={28} fill="white" className="text-white" />
                : <Play size={28} fill="white" className="text-white ml-1" />}
            </button>
            <button onClick={timer.skip}
              className="w-12 h-12 rounded-full flex items-center justify-center border border-bg-border text-ink-secondary hover:text-ink-primary hover:border-brand-indigo/40 transition-all">
              <SkipForward size={18} />
            </button>
          </div>

          {/* Pomodoro dots */}
          <div className="flex justify-center gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="w-3 h-3 rounded-full transition-all"
                style={{ background: i < (timer.pomodoroCount % 4) ? meta.color : 'rgba(99,102,241,0.15)',
                  boxShadow: i < (timer.pomodoroCount % 4) ? `0 0 8px ${meta.color}` : 'none' }} />
            ))}
          </div>

          {/* Session stats */}
          {sessionActive && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              className="glass rounded-2xl p-4 grid grid-cols-3 gap-3">
              <MiniStat label="Elapsed" value={`${elapsedMins}m`} color="#6366F1" />
              <MiniStat label="Pomodoros" value={timer.pomodoroCount} color="#F59E0B" />
              <MiniStat label="Subject" value={subject.split(' ')[0]} color="#10B981" />
            </motion.div>
          )}

          {/* Save session */}
          {sessionActive && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
              className="glass rounded-2xl p-5 space-y-4">
              <p className="text-sm font-display font-semibold text-ink-secondary uppercase tracking-wider">Session Review</p>
              <div>
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-ink-secondary">Focus quality: {focusRating}/10</span>
                </div>
                <input type="range" min={1} max={10} value={focusRating}
                  onChange={e => setFocusRating(Number(e.target.value))}
                  className="slider-custom w-full" />
              </div>
              <button onClick={handleSaveSession} className="btn-primary w-full justify-center">
                <CheckCircle2 size={16} /> Save Session
              </button>
            </motion.div>
          )}
        </div>

        {/* Right panel */}
        <div className="space-y-4">
          <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}
            className="glass rounded-2xl p-5 space-y-4">
            <p className="text-xs font-display font-semibold text-ink-secondary uppercase tracking-wider">Session Setup</p>
            <div>
              <label className="text-xs text-ink-dim mb-1.5 block">Subject</label>
              <select className="input-base" value={subject} onChange={e => setSubject(e.target.value)}>
                {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-ink-dim mb-1.5 block">Task</label>
              <select className="input-base" value={task} onChange={e => setTask(e.target.value)}>
                {TASKS.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
            className="glass rounded-2xl p-5 space-y-3">
            <p className="text-xs font-display font-semibold text-ink-secondary uppercase tracking-wider">Timer Config</p>
            <ConfigRow label="Focus" value={pomodoroWork} unit="min" color="#6366F1" />
            <ConfigRow label="Short break" value={pomodoroBreak} unit="min" color="#10B981" />
            <ConfigRow label="Long break" value={pomodoroLongBreak} unit="min" color="#8B5CF6" />
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }}
            className="glass rounded-2xl p-5">
            <p className="text-xs font-display font-semibold text-ink-secondary uppercase tracking-wider mb-3">Recent Sessions</p>
            <div className="space-y-2">
              {[...savedSessions].reverse().slice(0, 3).map((s, i) => (
                <div key={i} className="flex items-center gap-2 text-xs p-2 rounded-lg" style={{ background: 'rgba(13,21,39,0.5)' }}>
                  <CheckCircle2 size={13} className="text-brand-emerald shrink-0" />
                  <span className="text-ink-secondary">{s}</span>
                </div>
              ))}
              {data.studySessions.slice(-3).reverse().map(s => (
                <div key={s.id} className="flex items-center gap-2 text-xs p-2 rounded-lg" style={{ background: 'rgba(13,21,39,0.5)' }}>
                  <BookOpen size={13} className="text-brand-indigo-light shrink-0" />
                  <span className="text-ink-secondary truncate">{s.subject} · {s.duration}m · {s.pomodorosCompleted}🍅</span>
                </div>
              ))}
              {savedSessions.length === 0 && data.studySessions.length === 0 && (
                <p className="text-xs text-ink-dim italic">No sessions yet today</p>
              )}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
            className="rounded-2xl p-4 text-center"
            style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.18)' }}>
            <p className="text-3xl mb-2">⚡</p>
            <p className="text-xs text-ink-secondary italic">
              &quot;{timer.mode === 'work'
                ? 'Every second of focus now is a rank higher in JEE.'
                : 'Rest is productive. Your brain consolidates learning.'}&quot;
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function MiniStat({ label, value, color }: { label: string; value: string | number; color: string }) {
  return (
    <div className="text-center">
      <p className="text-lg font-display font-bold" style={{ color }}>{value}</p>
      <p className="text-[10px] text-ink-dim">{label}</p>
    </div>
  );
}

function ConfigRow({ label, value, unit, color }: { label: string; value: number; unit: string; color: string }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-ink-secondary">{label}</span>
      <span className="font-display font-bold px-3 py-1 rounded-lg text-xs"
        style={{ background: `${color}15`, color }}>{value} {unit}</span>
    </div>
  );
}
