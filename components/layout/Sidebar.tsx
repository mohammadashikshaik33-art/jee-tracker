'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Calendar, BarChart3, CheckSquare,
  Atom, Timer, Zap, X, Menu, Target,
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const NAV = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/timetable', label: 'Timetable', icon: Calendar },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/habits', label: 'Habits', icon: CheckSquare },
  { href: '/subjects', label: 'Subjects', icon: Atom },
  { href: '/study-session', label: 'Study Session', icon: Timer },
];

function SidebarContent({ pathname, onClose }: { pathname: string; onClose?: () => void }) {
  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-4 pt-6 pb-5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-brand-indigo flex items-center justify-center glow-indigo">
            <Zap size={16} className="text-white" fill="white" />
          </div>
          <div>
            <p className="font-display font-700 text-sm text-ink-primary leading-none">JEE Tracker</p>
            <p className="text-[10px] text-ink-secondary mt-0.5">2027 Aspirant</p>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="text-ink-dim hover:text-ink-primary p-1">
            <X size={18} />
          </button>
        )}
      </div>

      <div className="mx-4 h-px bg-bg-border mb-4" />

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-0.5">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              className={cn('sidebar-link', active && 'active')}
            >
              <Icon size={17} className={active ? 'text-brand-indigo-light' : ''} />
              <span>{label}</span>
              {active && (
                <motion.div
                  layoutId="nav-indicator"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-indigo"
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* JEE Countdown */}
      <div className="mx-3 mb-4 p-3 rounded-xl" style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.18)' }}>
        <div className="flex items-center gap-2 mb-1">
          <Target size={13} className="text-brand-indigo-light" />
          <span className="text-[11px] font-semibold text-brand-indigo-light font-display">JEE 2027</span>
        </div>
        <JEECountdown />
      </div>

      {/* Version */}
      <p className="text-center text-[10px] text-ink-dim pb-3">v1.0.0 · localStorage</p>
    </div>
  );
}

function JEECountdown() {
  const target = new Date('2027-04-05');
  const now = new Date();
  const days = Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  const months = Math.floor(days / 30);
  return (
    <div>
      <p className="text-2xl font-display font-bold text-ink-primary leading-none">{days}</p>
      <p className="text-[10px] text-ink-secondary mt-0.5">days remaining · ~{months} months</p>
      <div className="mt-2 h-1 rounded-full bg-ink-muted overflow-hidden">
        <div
          className="h-full rounded-full bg-brand-indigo"
          style={{ width: `${Math.min(100, ((730 - days) / 730) * 100)}%` }}
        />
      </div>
    </div>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className="hidden md:flex flex-col w-60 shrink-0 fixed left-0 top-0 h-screen border-r z-30"
        style={{ background: 'rgba(10,16,32,0.95)', borderColor: 'rgba(99,102,241,0.1)', backdropFilter: 'blur(20px)' }}
      >
        <SidebarContent pathname={pathname} />
      </aside>

      {/* Mobile hamburger */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-lg glass"
        onClick={() => setMobileOpen(true)}
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 h-screen w-64 z-50 md:hidden"
              style={{ background: '#0D1527', borderRight: '1px solid rgba(99,102,241,0.12)' }}
            >
              <SidebarContent pathname={pathname} onClose={() => setMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
