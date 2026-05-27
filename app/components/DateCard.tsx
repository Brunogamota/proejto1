'use client';

import { SpecialDateWithDays, CATEGORY_DOT, CATEGORY_LABELS, REPEAT_LABELS } from '../types';

interface DateCardProps {
  date: SpecialDateWithDays;
  onEdit: (date: SpecialDateWithDays) => void;
  onDelete: (id: string) => void;
  isToday?: boolean;
}

function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

function daysLabel(n: number): string {
  if (n === 0) return 'hoje';
  if (n === 1) return 'amanhã';
  if (n < 0)  return `${Math.abs(n)}d atrás`;
  return `${n} dias`;
}

export default function DateCard({ date, onEdit, onDelete, isToday }: DateCardProps) {
  const dot   = CATEGORY_DOT[date.category];
  const label = CATEGORY_LABELS[date.category];
  const days  = daysLabel(date.daysUntil);

  return (
    <div className={`group flex items-start gap-4 px-5 py-4 border-b border-zinc-100 hover:bg-zinc-50 transition-colors ${isToday ? 'bg-amber-50 hover:bg-amber-50' : ''}`}>
      <div className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${dot}`} />

      <div className="flex-1 min-w-0">
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-medium text-zinc-900 text-sm truncate">{date.name}</span>
          <span className={`shrink-0 text-xs tabular-nums ${isToday ? 'text-amber-600 font-semibold' : 'text-zinc-400'}`}>
            {days}
          </span>
        </div>

        <div className="mt-0.5 flex items-center gap-2 text-xs text-zinc-400">
          <span>{formatDate(date.date)}</span>
          <span>·</span>
          <span>{label}</span>
          <span>·</span>
          <span>{REPEAT_LABELS[date.repeat]}</span>
        </div>

        {date.notes && (
          <p className="mt-1 text-xs text-zinc-500 line-clamp-2">{date.notes}</p>
        )}
      </div>

      <div className="shrink-0 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => onEdit(date)}
          className="p-1.5 rounded text-zinc-400 hover:text-zinc-700 hover:bg-zinc-200 transition-colors"
          title="Editar"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
        <button
          onClick={() => onDelete(date.id)}
          className="p-1.5 rounded text-zinc-400 hover:text-red-500 hover:bg-red-50 transition-colors"
          title="Excluir"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}
