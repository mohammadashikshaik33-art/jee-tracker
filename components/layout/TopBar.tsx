'use client';
import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { Bell, Sun, Moon } from 'lucide-react';

export function TopBar() {
  const [time, setTime] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    const update = () => {
      setTime(format(new Date(), 'HH:mm:ss'));
      setDate(format(new Date(), 'EEEE, MMMM d, yyyy'));
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const hour = new Date().getHours();
  const isDay = hour >= 6 && hour < 20;

  return (
    <header
      className="sticky top-0 z-20 h-14 flex items-center justify-between px-5 md:px-6"
      style={{
        background: 'rgba(6,11,24,0.85)',
        borderBottom: '1px solid rgba(99,102,241,0.1)',
        backdropFilter: 'blur(16px)',
      }}
    >
      {/* Left: spacer for mobile hamburger */}
      <div className="md:hidden w-10" />

      {/* Date */}
      <p className="hidden md:block text-sm text-ink-secondary font-body">{date}</p>

      {/* Center (mobile) */}
      <p className="md:hidden text-sm font-display font-semibold text-ink-primary">JEE Tracker</p>

      {/* Right */}
      <div className="flex items-center gap-4">
        {/* Live clock */}
        <div className="hidden sm:flex items-center gap-2">
          {isDay
            ? <Sun size={14} className="text-brand-amber" />
            : <Moon size={14} className="text-brand-indigo-light" />
          }
          <span className="font-mono text-sm text-ink-secondary tracking-widest">{time}</span>
        </div>

        {/* Notification bell */}
        <button
          className="relative w-8 h-8 rounded-lg flex items-center justify-center transition-colors hover:bg-bg-elevated text-ink-secondary hover:text-ink-primary"
          aria-label="Notifications"
        >
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-brand-indigo" />
        </button>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-brand-indigo flex items-center justify-center text-xs font-display font-bold text-white glow-indigo">
          A
        </div>
      </div>
    </header>
  );
}
