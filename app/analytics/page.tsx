'use client';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend, CartesianGrid,
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
} from 'recharts';
import { format, parseISO } from 'date-fns';
import { useAppData } from '@/hooks/useAppData';
import { getLast30Days, getLast7Days, today, calculateStreak, productivityScore } from '@/lib/utils';

const PALETTE = ['#6366F1', '#10B981', '#F59E0B', '#06B6D4', '#8B5CF6', '#F43F5E'];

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

export default function AnalyticsPage() {
  const { data, hydrated } = useAppData();

  const last7 = getLast7Days();
  const last30 = getLast30Days();

  // Weekly study bar chart
  const weeklyData = last7.map(d => {
    const log = data.dailyLogs.find(l => l.date === d);
    return {
      day: format(parseISO(d), 'EEE'),
      hours: log ? Math.round(log.studyHours * 10) / 10 : 0,
      sleep: log ? Math.round(log.sleepHours * 10) / 10 : 0,
      focus: log ? log.focus : 0,
      isToday: d === today(),
    };
  });

  // Monthly productivity line
  const monthlyData = last30.map(d => {
    const log = data.dailyLogs.find(l => l.date === d);
    const score = log ? productivityScore(log, data.settings.dailyStudyGoal) : 0;
    return {
      date: format(parseISO(d), 'MMM d'),
      score,
      hours: log ? Math.round(log.studyHours * 10) / 10 : 0,
    };
  }).filter((_, i) => i % 2 === 0); // thin out for readability

  // Subject distribution
  const subjectData = data.subjects.map(s => ({
    name: s.name,
    value: s.hoursStudied,
    color: s.color,
  }));

  // Radar for subjects
  const radarData = [
    { metric: 'Hours', physics: 68, chemistry: 58, mathematics: 82 },
    { metric: 'Confidence', physics: data.subjects.find(s => s.id === 'physics')?.confidence ?? 0, chemistry: data.subjects.find(s => s.id === 'chemistry')?.confidence ?? 0, mathematics: data.subjects.find(s => s.id === 'mathematics')?.confidence ?? 0 },
    { metric: 'Accuracy', physics: data.subjects.find(s => s.id === 'physics')?.mockAccuracy ?? 0, chemistry: data.subjects.find(s => s.id === 'chemistry')?.mockAccuracy ?? 0, mathematics: data.subjects.find(s => s.id === 'mathematics')?.mockAccuracy ?? 0 },
    { metric: 'Revision', physics: 60, chemistry: 55, mathematics: 78 },
    { metric: 'PYQs', physics: 55, chemistry: 60, mathematics: 75 },
  ];

  // Mock scores
  const mockScores = data.dailyLogs
    .filter(l => l.mockTestScore !== undefined)
    .slice(-10)
    .map(l => ({ date: format(parseISO(l.date), 'MMM d'), score: l.mockTestScore! }));

  // Habit consistency
  const habitConsistencyData = data.habits.map(h => ({
    name: h.name.slice(0, 16) + '…',
    streak: calculateStreak(h.completedDates),
    pct: Math.round((h.completedDates.filter(d => last30.includes(d)).length / 30) * 100),
    color: h.color,
  }));

  // Sleep vs productivity scatter (simplified as line)
  const sleepVsProductivity = last30.map(d => {
    const log = data.dailyLogs.find(l => l.date === d);
    if (!log) return null;
    return { sleep: log.sleepHours, productivity: productivityScore(log, data.settings.dailyStudyGoal) };
  }).filter(Boolean);

  if (!hydrated) return <div className="text-ink-secondary animate-pulse py-20 text-center font-display">Generating analytics…</div>;

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-display font-bold text-ink-primary">Analytics</h1>
        <p className="text-sm text-ink-secondary mt-0.5">Your performance at a glance</p>
      </motion.div>

      {/* Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Weekly study + sleep */}
        <ChartCard title="Weekly Overview" subtitle="Hours · last 7 days">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyData} barSize={18} barGap={4}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#475569', fontSize: 11 }} />
              <YAxis hide />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(99,102,241,0.05)' }} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, color: '#94A3B8', paddingTop: 8 }} />
              <Bar dataKey="hours" name="Study" fill="#6366F1" radius={[4, 4, 2, 2]} />
              <Bar dataKey="sleep" name="Sleep" fill="rgba(139,92,246,0.4)" radius={[4, 4, 2, 2]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Subject Distribution */}
        <ChartCard title="Subject Distribution" subtitle="Total hours per subject">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={subjectData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={72} innerRadius={40} paddingAngle={4}>
                {subjectData.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#111E33', border: '1px solid rgba(99,102,241,0.2)', borderRadius: 10, fontSize: 12 }}
                formatter={(v: number) => [`${v}h`, 'Hours']}
              />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, color: '#94A3B8' }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Productivity trend */}
      <ChartCard title="Productivity Trend" subtitle="Daily score · last 30 days">
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.07)" />
            <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#475569', fontSize: 10 }} interval={2} />
            <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: '#475569', fontSize: 10 }} width={28} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="score" stroke="#6366F1" strokeWidth={2.5} dot={false} activeDot={{ r: 5, fill: '#818CF8' }} />
            <Line type="monotone" dataKey="hours" stroke="#10B981" strokeWidth={1.5} dot={false} strokeDasharray="4 2" />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Row 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Subject Radar */}
        <ChartCard title="Subject Radar" subtitle="Multi-dimensional comparison">
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(99,102,241,0.15)" />
              <PolarAngleAxis dataKey="metric" tick={{ fill: '#94A3B8', fontSize: 11 }} />
              <Radar name="Physics" dataKey="physics" stroke="#06B6D4" fill="#06B6D4" fillOpacity={0.15} strokeWidth={1.5} />
              <Radar name="Chemistry" dataKey="chemistry" stroke="#10B981" fill="#10B981" fillOpacity={0.15} strokeWidth={1.5} />
              <Radar name="Mathematics" dataKey="mathematics" stroke="#F59E0B" fill="#F59E0B" fillOpacity={0.15} strokeWidth={1.5} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, color: '#94A3B8' }} />
            </RadarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Mock score trend */}
        <ChartCard title="Mock Test Scores" subtitle="Recent performance trend">
          {mockScores.length < 2 ? (
            <div className="h-[200px] flex items-center justify-center text-ink-dim text-sm">No mock data yet</div>
          ) : (
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={mockScores}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.07)" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#475569', fontSize: 10 }} />
                <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: '#475569', fontSize: 10 }} width={28} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="score" name="Score %" stroke="#F59E0B" strokeWidth={2.5}
                  dot={{ fill: '#F59E0B', r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </ChartCard>
      </div>

      {/* Habit consistency bars */}
      <ChartCard title="Habit Consistency" subtitle="% completion in last 30 days">
        <div className="space-y-3 pt-2">
          {habitConsistencyData.map(h => (
            <div key={h.name} className="flex items-center gap-3">
              <p className="text-xs text-ink-secondary w-44 truncate">{h.name}</p>
              <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${h.pct}%` }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full"
                  style={{ background: h.color }}
                />
              </div>
              <p className="text-xs font-semibold text-ink-primary w-10 text-right">{h.pct}%</p>
              <p className="text-[11px] text-brand-amber w-12 text-right">🔥 {h.streak}d</p>
            </div>
          ))}
        </div>
      </ChartCard>

      {/* 30-Day consistency heatmap */}
      <ChartCard title="30-Day Study Heatmap" subtitle="Daily study hours intensity">
        <div className="pt-2">
          <div className="grid gap-1.5" style={{ gridTemplateColumns: 'repeat(10, 1fr)' }}>
            {last30.map(d => {
              const log = data.dailyLogs.find(l => l.date === d);
              const hours = log?.studyHours ?? 0;
              const intensity = Math.min(hours / data.settings.dailyStudyGoal, 1);
              const isT = d === today();
              return (
                <div key={d} title={`${format(parseISO(d), 'MMM d')}: ${hours.toFixed(1)}h`}
                  className="aspect-square rounded-md cursor-default transition-all hover:scale-110"
                  style={{
                    background: hours === 0 ? 'rgba(99,102,241,0.06)' : `rgba(99,102,241,${0.15 + intensity * 0.75})`,
                    outline: isT ? '2px solid #6366F1' : 'none',
                  }}
                />
              );
            })}
          </div>
          <div className="flex items-center gap-2 mt-3 justify-end">
            <span className="text-[10px] text-ink-dim">Less</span>
            {[0.06, 0.25, 0.45, 0.65, 0.85].map(o => (
              <div key={o} className="w-3 h-3 rounded-sm" style={{ background: `rgba(99,102,241,${o})` }} />
            ))}
            <span className="text-[10px] text-ink-dim">More</span>
          </div>
        </div>
      </ChartCard>
    </div>
  );
}

function ChartCard({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="glass rounded-2xl p-5"
    >
      <div className="mb-4">
        <p className="text-sm font-display font-semibold text-ink-primary">{title}</p>
        <p className="text-xs text-ink-dim mt-0.5">{subtitle}</p>
      </div>
      {children}
    </motion.div>
  );
}
