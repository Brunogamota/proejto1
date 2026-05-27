'use client';

import { useState, useEffect, useCallback } from 'react';
import { SpecialDate, SpecialDateWithDays, RepeatType } from '../types';

const STORAGE_KEY = 'special-dates';

function calculateDaysUntil(dateStr: string, repeat: RepeatType): { daysUntil: number; nextOccurrence: string } {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [year, month, day] = dateStr.split('-').map(Number);

  if (repeat === 'once') {
    const target = new Date(year, month - 1, day);
    target.setHours(0, 0, 0, 0);
    const diff = Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return {
      daysUntil: diff,
      nextOccurrence: dateStr,
    };
  }

  if (repeat === 'yearly') {
    // Try this year's date
    let candidate = new Date(today.getFullYear(), month - 1, day);
    candidate.setHours(0, 0, 0, 0);

    if (candidate.getTime() < today.getTime()) {
      // Already passed this year, use next year
      candidate = new Date(today.getFullYear() + 1, month - 1, day);
      candidate.setHours(0, 0, 0, 0);
    }

    const diff = Math.round((candidate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    const nextISO = `${candidate.getFullYear()}-${String(candidate.getMonth() + 1).padStart(2, '0')}-${String(candidate.getDate()).padStart(2, '0')}`;
    return {
      daysUntil: diff,
      nextOccurrence: nextISO,
    };
  }

  if (repeat === 'monthly') {
    // Try this month's date
    let candidate = new Date(today.getFullYear(), today.getMonth(), day);
    candidate.setHours(0, 0, 0, 0);

    if (candidate.getTime() < today.getTime()) {
      // Already passed this month, use next month
      candidate = new Date(today.getFullYear(), today.getMonth() + 1, day);
      candidate.setHours(0, 0, 0, 0);
    }

    const diff = Math.round((candidate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    const nextISO = `${candidate.getFullYear()}-${String(candidate.getMonth() + 1).padStart(2, '0')}-${String(candidate.getDate()).padStart(2, '0')}`;
    return {
      daysUntil: diff,
      nextOccurrence: nextISO,
    };
  }

  return { daysUntil: 0, nextOccurrence: dateStr };
}

function enrichDate(date: SpecialDate): SpecialDateWithDays {
  const { daysUntil, nextOccurrence } = calculateDaysUntil(date.date, date.repeat);
  return { ...date, daysUntil, nextOccurrence };
}

function loadFromStorage(): SpecialDate[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as SpecialDate[];
  } catch {
    return [];
  }
}

function saveToStorage(dates: SpecialDate[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dates));
  } catch {
    // ignore storage errors
  }
}

export function useSpecialDates() {
  const [rawDates, setRawDates] = useState<SpecialDate[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setRawDates(loadFromStorage());
    setIsLoaded(true);
  }, []);

  const dates: SpecialDateWithDays[] = rawDates
    .map(enrichDate)
    .sort((a, b) => {
      // Today's events first (daysUntil === 0)
      if (a.daysUntil === 0 && b.daysUntil !== 0) return -1;
      if (b.daysUntil === 0 && a.daysUntil !== 0) return 1;
      // Past one-time events go to the end
      if (a.daysUntil < 0 && b.daysUntil >= 0) return 1;
      if (b.daysUntil < 0 && a.daysUntil >= 0) return -1;
      return a.daysUntil - b.daysUntil;
    });

  const addDate = useCallback((data: Omit<SpecialDate, 'id' | 'createdAt'>) => {
    const newDate: SpecialDate = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setRawDates((prev) => {
      const updated = [...prev, newDate];
      saveToStorage(updated);
      return updated;
    });
  }, []);

  const updateDate = useCallback((id: string, data: Omit<SpecialDate, 'id' | 'createdAt'>) => {
    setRawDates((prev) => {
      const updated = prev.map((d) =>
        d.id === id ? { ...d, ...data } : d
      );
      saveToStorage(updated);
      return updated;
    });
  }, []);

  const deleteDate = useCallback((id: string) => {
    setRawDates((prev) => {
      const updated = prev.filter((d) => d.id !== id);
      saveToStorage(updated);
      return updated;
    });
  }, []);

  return { dates, addDate, updateDate, deleteDate, isLoaded };
}
