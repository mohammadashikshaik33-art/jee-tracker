'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, Clock, CheckCircle2, Circle, GripVertical, X } from 'lucide-react';
import { useAppData } from '@/hooks/useAppData';
import { TimetableBlock, BlockType } from '@/types';
import { formatTime12, blockDurationMinutes, BLOCK_COLORS, cn } from '@/lib/utils';

const BLOCK_TYPES: BlockType[] = ['study', 'class', 'break', 'exercise', 'sleep', 'revision'];
const SUBJECT_PRESETS = ['Mathematics', 'Physics', 'Chemistry', 'Break', 'Exercise', 'Sleep', 'Lunch', 'Revision', 'PYQ Practice', 'Mock Test', 'Custom'];

const EMPTY_FORM = {
  startTime: '09:00', endTime: '10:30',
  subject: '', type: 'study' as BlockType,
  color: '#6366F1', notes: '', completed: false,
};

export default function TimetablePage() {
  const { data, hydrated, addBlock, updateBlock, deleteBlock, toggleBlock } = useAppData();
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ ...EMPTY_FORM });
  const [filter, setFilter] = useState<BlockType | 'all'>('all');

  const openAdd = () => { setForm({ ...EMPTY_FORM }); setEditId(null); setShowModal(true); };
  const openEdit = (b: TimetableBlock) => {
    setForm({ startTime: b.startTime, endTime: b.endTime, subject: b.subject, type: b.type, color: b.color, notes: b.notes ?? '', completed: b.completed });
    setEditId(b.id);
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.subject || !form.startTime || !form.endTime) return;
    if (editId) { updateBlock(editId, form); }
    else { addBlock({ ...form }); }
    setShowModal(false);
  };

  const filtered = filter === 'all'
    ? data.timetable
    : data.timetable.filter(b => b.type === filter);

  const sorted = [...filtered].sort((a, b) => a.startTime.localeCompare(b.startTime));

  const totalStudyMins = data.timetable.filter(b => b.type === 'study' || b.type === 'revision')
    .reduce((s, b) => s + blockDurationMinutes(b.startTime, b.endTime), 0);
  const completedStudyMins = data.timetable.filter(b => (b.type === 'study' || b.type === 'revision') && b.completed)
    .reduce((s, b) => s + blockDurationMinutes(b.startTime, b.endTime), 0);

  if (!hydrated) return <div className="text-ink-secondary animate-pulse py-20 text-center font-display">Loading timetable…</div>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-ink-primary">Daily Timetable</h1>
          <p className="text-sm text-ink-secondary mt-0.5">Plan, track, conquer your day</p>
        </div>
        <button onClick={openAdd} className="btn-primary">
          <Plus size={16} /> Add Block
        </button>
      </motion.div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <SummaryCard label="Total Blocks" value={data.timetable.length} color="#6366F1" />
        <SummaryCard label="Completed" value={data.timetable.filter(b => b.completed).length} color="#10B981" />
        <SummaryCard label="Study Time" value={`${(totalStudyMins / 60).toFixed(1)}h`} color="#06B6D4" />
        <SummaryCard label="Done Study" value={`${(completedStudyMins / 60).toFixed(1)}h`} color="#F59E0B" />
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {(['all', ...BLOCK_TYPES] as const).map(t => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={cn(
              'px-3 py-1.5 rounded-full text-xs font-semibold transition-all capitalize',
              filter === t
                ? 'bg-brand-indigo text-white'
                : 'bg-bg-card text-ink-secondary border border-bg-border hover:border-brand-indigo/30'
            )}
          >
            {t === 'all' ? 'All' : t}
          </button>
        ))}
      </div>

      {/* Blocks list */}
      <div className="space-y-2">
        <AnimatePresence>
          {sorted.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-12 text-center">
              <Clock size={36} className="text-ink-dim mx-auto mb-3" />
              <p className="text-ink-secondary font-display">No blocks yet. Add your first time block!</p>
            </motion.div>
          ) : sorted.map((block, i) => (
            <motion.div
              key={block.id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ delay: i * 0.04, duration: 0.35 }}
              className={cn('glass rounded-xl flex items-center gap-3 p-4 group transition-all', block.completed && 'opacity-60')}
            >
              {/* Drag handle (visual only) */}
              <GripVertical size={16} className="text-ink-dim shrink-0 hidden sm:block" />

              {/* Color indicator */}
              <div className="w-1 h-12 rounded-full shrink-0" style={{ background: block.color }} />

              {/* Checkbox */}
              <button onClick={() => toggleBlock(block.id)} className="shrink-0">
                {block.completed
                  ? <CheckCircle2 size={22} className="text-brand-emerald" />
                  : <Circle size={22} className="text-ink-dim hover:text-brand-indigo transition-colors" />
                }
              </button>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className={cn('font-display font-semibold text-sm', block.completed && 'line-through text-ink-dim')}>{block.subject}</p>
                  <span className={`badge tag-${block.type}`}>{block.type}</span>
                </div>
                <p className="text-xs text-ink-secondary mt-0.5">
                  {formatTime12(block.startTime)} → {formatTime12(block.endTime)}
                  {' '}· {blockDurationMinutes(block.startTime, block.endTime)}m
                </p>
                {block.notes && <p className="text-[11px] text-ink-dim mt-0.5 truncate">{block.notes}</p>}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => openEdit(block)} className="p-2 rounded-lg hover:bg-bg-elevated text-ink-secondary hover:text-ink-primary transition-colors">
                  <Edit2 size={14} />
                </button>
                <button onClick={() => deleteBlock(block.id)} className="p-2 rounded-lg hover:bg-brand-rose/10 text-ink-secondary hover:text-brand-rose transition-colors">
                  <Trash2 size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
              onClick={() => setShowModal(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md"
            >
              <div className="glass rounded-2xl p-6 shadow-2xl mx-4">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-display font-bold text-lg text-ink-primary">
                    {editId ? 'Edit Block' : 'New Time Block'}
                  </h2>
                  <button onClick={() => setShowModal(false)} className="p-2 rounded-lg hover:bg-bg-elevated text-ink-dim">
                    <X size={16} />
                  </button>
                </div>

                <div className="space-y-4">
                  {/* Subject */}
                  <div>
                    <label className="text-xs text-ink-secondary mb-1.5 block">Subject / Activity</label>
                    <input
                      className="input-base"
                      placeholder="e.g. Mathematics – Integration"
                      value={form.subject}
                      onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                      list="subject-presets"
                    />
                    <datalist id="subject-presets">
                      {SUBJECT_PRESETS.map(s => <option key={s} value={s} />)}
                    </datalist>
                  </div>

                  {/* Times */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-ink-secondary mb-1.5 block">Start Time</label>
                      <input type="time" className="input-base" value={form.startTime}
                        onChange={e => setForm(f => ({ ...f, startTime: e.target.value }))} />
                    </div>
                    <div>
                      <label className="text-xs text-ink-secondary mb-1.5 block">End Time</label>
                      <input type="time" className="input-base" value={form.endTime}
                        onChange={e => setForm(f => ({ ...f, endTime: e.target.value }))} />
                    </div>
                  </div>

                  {/* Type */}
                  <div>
                    <label className="text-xs text-ink-secondary mb-1.5 block">Type</label>
                    <div className="flex flex-wrap gap-2">
                      {BLOCK_TYPES.map(t => (
                        <button
                          key={t}
                          onClick={() => setForm(f => ({ ...f, type: t, color: BLOCK_COLORS[t] }))}
                          className={cn('px-3 py-1.5 rounded-full text-xs font-semibold capitalize transition-all',
                            form.type === t ? `tag-${t}` : 'text-ink-dim border border-bg-border hover:border-brand-indigo/30'
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="text-xs text-ink-secondary mb-1.5 block">Notes (optional)</label>
                    <input className="input-base" placeholder="e.g. Focus on PYQs"
                      value={form.notes}
                      onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} />
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <button onClick={() => setShowModal(false)} className="btn-ghost flex-1">Cancel</button>
                  <button onClick={handleSave} className="btn-primary flex-1 justify-center">
                    {editId ? 'Save Changes' : 'Add Block'}
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function SummaryCard({ label, value, color }: { label: string; value: string | number; color: string }) {
  return (
    <div className="glass rounded-xl p-4">
      <p className="text-xl font-display font-bold" style={{ color }}>{value}</p>
      <p className="text-xs text-ink-secondary mt-1">{label}</p>
    </div>
  );
}
