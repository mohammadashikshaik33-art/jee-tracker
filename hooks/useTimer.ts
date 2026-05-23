'use client';
import { useState, useEffect, useCallback, useRef } from 'react';

export type TimerMode = 'work' | 'break' | 'longBreak';

interface UseTimerOptions {
  workMinutes: number;
  breakMinutes: number;
  longBreakMinutes: number;
  onSessionComplete?: (mode: TimerMode) => void;
}

export function useTimer({
  workMinutes,
  breakMinutes,
  longBreakMinutes,
  onSessionComplete,
}: UseTimerOptions) {
  const [mode, setMode] = useState<TimerMode>('work');
  const [secondsLeft, setSecondsLeft] = useState(workMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [pomodoroCount, setPomodoroCount] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const totalSeconds = (() => {
    if (mode === 'work') return workMinutes * 60;
    if (mode === 'break') return breakMinutes * 60;
    return longBreakMinutes * 60;
  })();

  const progress = ((totalSeconds - secondsLeft) / totalSeconds) * 100;

  const clear = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  useEffect(() => {
    if (!isRunning) { clear(); return; }
    intervalRef.current = setInterval(() => {
      setSecondsLeft(s => {
        if (s <= 1) {
          clear();
          setIsRunning(false);
          onSessionComplete?.(mode);
          if (mode === 'work') {
            setPomodoroCount(c => c + 1);
            const newCount = pomodoroCount + 1;
            if (newCount % 4 === 0) {
              setMode('longBreak');
              setSecondsLeft(longBreakMinutes * 60);
            } else {
              setMode('break');
              setSecondsLeft(breakMinutes * 60);
            }
          } else {
            setMode('work');
            setSecondsLeft(workMinutes * 60);
          }
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return clear;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning, mode]);

  const start = useCallback(() => setIsRunning(true), []);
  const pause = useCallback(() => setIsRunning(false), []);
  const reset = useCallback(() => {
    setIsRunning(false);
    setSecondsLeft(workMinutes * 60);
    setMode('work');
  }, [workMinutes]);

  const skip = useCallback(() => {
    setIsRunning(false);
    if (mode === 'work') {
      const newCount = pomodoroCount + 1;
      setPomodoroCount(newCount);
      if (newCount % 4 === 0) { setMode('longBreak'); setSecondsLeft(longBreakMinutes * 60); }
      else { setMode('break'); setSecondsLeft(breakMinutes * 60); }
    } else {
      setMode('work');
      setSecondsLeft(workMinutes * 60);
    }
  }, [mode, pomodoroCount, workMinutes, breakMinutes, longBreakMinutes]);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const display = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return {
    mode, secondsLeft, isRunning, pomodoroCount, progress, display,
    start, pause, reset, skip,
    totalSeconds,
  };
}
