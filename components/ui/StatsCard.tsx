'use client';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  label: string;
  value: string | number;
  sub?: string;
  icon: LucideIcon;
  color?: string;
  trend?: number;
  delay?: number;
  accent?: boolean;
}

export function StatsCard({
  label, value, sub, icon: Icon, color = '#6366F1', trend, delay = 0, accent = false
}: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'glass rounded-2xl p-5 relative overflow-hidden group cursor-default',
        accent && 'glow-indigo'
      )}
    >
      {/* Ambient glow behind icon */}
      <div
        className="absolute -top-4 -right-4 w-24 h-24 rounded-full opacity-10 blur-2xl group-hover:opacity-20 transition-opacity"
        style={{ background: color }}
      />

      <div className="flex items-start justify-between mb-4 relative">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: `${color}20`, border: `1px solid ${color}30` }}
        >
          <Icon size={18} style={{ color }} />
        </div>
        {trend !== undefined && (
          <span
            className={cn('text-xs font-semibold px-2 py-0.5 rounded-full', trend >= 0 ? 'text-brand-emerald bg-brand-emerald/10' : 'text-brand-rose bg-brand-rose/10')}
          >
            {trend >= 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>

      <div className="relative">
        <p className="text-2xl font-display font-bold text-ink-primary leading-none">{value}</p>
        {sub && <p className="text-xs text-ink-secondary mt-1">{sub}</p>}
        <p className="text-xs font-medium text-ink-dim mt-2 uppercase tracking-wider">{label}</p>
      </div>
    </motion.div>
  );
}
