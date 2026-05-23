'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import { Plus, Trash2, BookOpen, Target, TrendingUp, Clock } from 'lucide-react';
import { useAppData } from '@/hooks/useAppData';
import { Subject } from '@/types';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { cn } from '@/lib/utils';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass rounded-xl p-3 text-xs border border-brand-indigo/20">
      <p className="text-ink-secondary mb-1">{label}</p>
      {payload.map((p: any, i: number) => (
        <p key={i} style={{ color: p.color }} className="font-semibold">{p.name}: {p.value}</p>
      ))}
    </div>
  );
};

export default function SubjectsPage() {
  const { data, hydrated, updateSubject } = useAppData();
  const [activeId, setActiveId] = useState<Subject['id']>('physics');
  const [newChapter, setNewChapter] = useState('');

  const subject = data.subjects.find(s => s.id === activeId)!;

  const weeklyChartData = subject.weeklyHours.map((h, i) => ({
    day: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i],
    hours: h,
  }));

  const handleConfidenceChange = (chapterName: string, val: number) => {
    updateSubject(activeId, {
      weakChapters: subject.weakChapters.map(c =>
        c.name === chapterName ? { ...c, confidence: val } : c
      ),
    });
  };

  const handleDeleteChapter = (name: string) => {
    updateSubject(activeId, {
      weakChapters: subject.weakChapters.filter(c => c.name !== name),
    });
  };

  const handleAddChapter = () => {
    if (!newChapter.trim()) return;
    updateSubject(activeId, {
      weakChapters: [...subject.weakChapters, { name: newChapter.trim(), confidence: 40 }],
    });
    setNewChapter('');
  };

  const handleFieldEdit = (field: keyof Subject, val: number) => {
    updateSubject(activeId, { [field]: val } as any);
  };

  if (!hydrated) return (
    <div className="text-ink-secondary animate-pulse py-20 text-center font-display">Loading subjects…</div>
  );

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-ink-primary">Subject Tracker</h1>
        <p className="text-sm text-ink-secondary mt-0.5">Track, analyse, and improve each subject</p>
      </motion.div>

      {/* Subject tab selector */}
      <div className="grid grid-cols-3 gap-3">
        {data.subjects.map((s, i) => (
          <motion.button
            key={s.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            onClick={() => setActiveId(s.id)}
            className={cn('rounded-2xl p-4 text-left transition-all border')}
            style={{
              background: activeId === s.id ? `${s.color}15` : 'rgba(17,30,51,0.75)',
              borderColor: activeId === s.id ? s.color : 'rgba(99,102,241,0.12)',
              backdropFilter: 'blur(16px)',
              boxShadow: activeId === s.id ? `0 0 24px ${s.color}25` : undefined,
            }}
          >
            <div className="text-2xl mb-2">{s.emoji}</div>
            <p className="font-display font-bold text-sm text-ink-primary">{s.name}</p>
            <p className="text-xs text-ink-secondary mt-0.5">{s.hoursStudied}h studied</p>
            <div className="mt-2 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
              <div className="h-full rounded-full transition-all" style={{ width: `${s.confidence}%`, background: s.color }} />
            </div>
          </motion.button>
        ))}
      </div>

      {/* Subject detail */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeId}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35 }}
          className="space-y-5"
        >
          {/* Stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <StatBox icon={<Clock size={15} />} label="Hours Studied" value={`${subject.hoursStudied}h`} color={subject.color} />
            <StatBox icon={<Target size={15} />} label="Confidence" value={`${subject.confidence}%`} color={subject.color} />
            <StatBox icon={<TrendingUp size={15} />} label="Mock Accuracy" value={`${subject.mockAccuracy}%`} color={subject.color} />
            <StatBox icon={<BookOpen size={15} />} label="Revision/wk" value={`${subject.revisionFrequency}×`} color={subject.color} />
          </div>

          {/* Main row: rings + chart */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Progress rings + sliders */}
            <div className="glass rounded-2xl p-5 flex flex-col items-center gap-4">
              <p className="text-xs font-display font-semibold text-ink-secondary uppercase tracking-wider w-full">Overview</p>
              <div className="flex items-center justify-around w-full flex-wrap gap-4">
                <ProgressRing value={subject.confidence} size={96} strokeWidth={7} color={subject.color}
                  label={`${subject.confidence}%`} sublabel="Conf." />
                <ProgressRing value={subject.mockAccuracy} size={96} strokeWidth={7} color="#10B981"
                  label={`${subject.mockAccuracy}%`} sublabel="Acc." />
              </div>
              <div className="w-full space-y-3 pt-2 border-t" style={{ borderColor: 'rgba(99,102,241,0.1)' }}>
                <EditSlider label="Confidence %" value={subject.confidence} min={0} max={100}
                  color={subject.color} onChange={v => handleFieldEdit('confidence', v)} />
                <EditSlider label="Mock Accuracy %" value={subject.mockAccuracy} min={0} max={100}
                  color="#10B981" onChange={v => handleFieldEdit('mockAccuracy', v)} />
                <EditSlider label="Revision/week" value={subject.revisionFrequency} min={0} max={14}
                  color="#F59E0B" onChange={v => handleFieldEdit('revisionFrequency', v)} />
              </div>
            </div>

            {/* Weekly hours bar chart */}
            <div className="glass rounded-2xl p-5 lg:col-span-2">
              <p className="text-xs font-display font-semibold text-ink-secondary uppercase tracking-wider mb-4">Weekly Hours</p>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={weeklyChartData} barSize={28}>
                  <XAxis dataKey="day" axisLine={false} tickLine={false}
                    tick={{ fill: '#475569', fontSize: 11, fontFamily: 'DM Sans' }} />
                  <YAxis hide />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(99,102,241,0.04)' }} />
                  <Bar dataKey="hours" name="Hours" radius={[6,6,2,2]}>
                    {weeklyChartData.map((_, i) => (
                      <Cell key={i} fill={`${subject.color}${i === 6 ? 'FF' : '88'}`} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div className="flex gap-5 mt-3 pt-3 border-t" style={{ borderColor: 'rgba(99,102,241,0.1)' }}>
                <div>
                  <p className="text-lg font-display font-bold" style={{ color: subject.color }}>
                    {subject.weeklyHours.reduce((s,h) => s+h, 0).toFixed(1)}h
                  </p>
                  <p className="text-[11px] text-ink-dim">This week</p>
                </div>
                <div>
                  <p className="text-lg font-display font-bold text-ink-primary">{subject.hoursStudied}h</p>
                  <p className="text-[11px] text-ink-dim">Total studied</p>
                </div>
              </div>
            </div>
          </div>

          {/* Weak chapters */}
          <div className="glass rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs font-display font-semibold text-ink-secondary uppercase tracking-wider">Weak Chapters</p>
              <span className="text-xs text-ink-dim">{subject.weakChapters.length} tracked</span>
            </div>

            <div className="space-y-4">
              {subject.weakChapters.map((chapter, i) => {
                const col = chapter.confidence < 50 ? '#F43F5E' : chapter.confidence < 70 ? '#F59E0B' : '#10B981';
                return (
                  <motion.div key={chapter.name} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }} className="group">
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ background: col }} />
                        <span className="text-sm text-ink-primary">{chapter.name}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-semibold" style={{ color: col }}>{chapter.confidence}%</span>
                        <button onClick={() => handleDeleteChapter(chapter.name)}
                          className="opacity-0 group-hover:opacity-100 p-1 rounded text-ink-dim hover:text-brand-rose transition-all">
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
                        <motion.div initial={{ width: 0 }} animate={{ width: `${chapter.confidence}%` }}
                          transition={{ duration: 0.8, delay: i * 0.08 }}
                          className="h-full rounded-full" style={{ background: col }} />
                      </div>
                      <input type="range" min={0} max={100} value={chapter.confidence}
                        onChange={e => handleConfidenceChange(chapter.name, Number(e.target.value))}
                        className="slider-custom w-24 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="flex gap-2 mt-5 pt-4 border-t" style={{ borderColor: 'rgba(99,102,241,0.1)' }}>
              <input className="input-base flex-1" placeholder="Add weak chapter…"
                value={newChapter} onChange={e => setNewChapter(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleAddChapter()} />
              <button onClick={handleAddChapter} className="btn-primary px-4"><Plus size={16} /></button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function StatBox({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color: string }) {
  return (
    <div className="glass rounded-xl p-4">
      <div className="flex items-center gap-1.5 mb-2" style={{ color }}>
        {icon}
        <span className="text-[10px] font-semibold uppercase tracking-wider">{label}</span>
      </div>
      <p className="text-xl font-display font-bold text-ink-primary">{value}</p>
    </div>
  );
}

function EditSlider({ label, value, min, max, color, onChange }: {
  label: string; value: number; min: number; max: number; color: string; onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-ink-dim">{label}</span>
        <span className="font-semibold" style={{ color }}>{value}</span>
      </div>
      <input type="range" min={min} max={max} value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="slider-custom w-full" style={{ accentColor: color }} />
    </div>
  );
}
