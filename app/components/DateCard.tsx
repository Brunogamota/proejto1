'use client';

import { SpecialDateWithDays, CATEGORY_COLORS, CATEGORY_ICONS, CATEGORY_LABELS, REPEAT_LABELS } from '../types';

interface DateCardProps {
  date: SpecialDateWithDays;
  onEdit: (date: SpecialDateWithDays) => void;
  onDelete: (id: string) => void;
  isToday?: boolean;
}

function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

function formatNextOccurrence(dateStr: string): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

function getDaysLabel(daysUntil: number): { text: string; color: string; bg: string } {
  if (daysUntil === 0) {
    return { text: 'Hoje! 🎉', color: 'text-emerald-700', bg: 'bg-emerald-100' };
  }
  if (daysUntil === 1) {
    return { text: 'Amanhã', color: 'text-amber-700', bg: 'bg-amber-100' };
  }
  if (daysUntil < 0) {
    return { text: `${Math.abs(daysUntil)}d atrás`, color: 'text-gray-500', bg: 'bg-gray-100' };
  }
  if (daysUntil <= 7) {
    return { text: `${daysUntil} dias`, color: 'text-orange-700', bg: 'bg-orange-100' };
  }
  if (daysUntil <= 30) {
    return { text: `${daysUntil} dias`, color: 'text-blue-700', bg: 'bg-blue-100' };
  }
  return { text: `${daysUntil} dias`, color: 'text-gray-600', bg: 'bg-gray-100' };
}

export default function DateCard({ date, onEdit, onDelete, isToday }: DateCardProps) {
  const colors = CATEGORY_COLORS[date.category];
  const icon = CATEGORY_ICONS[date.category];
  const categoryLabel = CATEGORY_LABELS[date.category];
  const repeatLabel = REPEAT_LABELS[date.repeat];
  const daysLabel = getDaysLabel(date.daysUntil);

  const showNextOccurrence = date.repeat !== 'once' && date.nextOccurrence !== date.date;

  return (
    <div
      className={`group relative rounded-2xl border-2 p-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 animate-slide-up ${
        isToday
          ? 'bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-300 shadow-emerald-100 shadow-md'
          : `${colors.bg} ${colors.border}`
      }`}
    >
      {isToday && (
        <div className="absolute -top-2.5 left-4">
          <span className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-bold px-3 py-0.5 rounded-full shadow-sm">
            🎉 HOJE
          </span>
        </div>
      )}

      <div className="flex items-start gap-3">
        {/* Icon */}
        <div className={`flex-shrink-0 w-11 h-11 rounded-2xl ${isToday ? 'bg-emerald-100' : colors.icon} flex items-center justify-center text-2xl shadow-sm`}>
          {icon}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-semibold text-gray-900 text-base leading-tight truncate pr-2">
              {date.name}
            </h3>

            {/* Days Until Badge */}
            <span className={`flex-shrink-0 text-xs font-bold px-2.5 py-1 rounded-full ${daysLabel.bg} ${daysLabel.color} whitespace-nowrap`}>
              {daysLabel.text}
            </span>
          </div>

          {/* Date info */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2">
            <div className="flex items-center gap-1 text-gray-500 text-xs">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>{formatDate(date.date)}</span>
            </div>

            {showNextOccurrence && (
              <div className="flex items-center gap-1 text-gray-400 text-xs">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span>Próx: {formatNextOccurrence(date.nextOccurrence)}</span>
              </div>
            )}
          </div>

          {/* Tags row */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-xs font-medium px-2 py-0.5 rounded-lg ${isToday ? 'bg-emerald-100 text-emerald-700' : colors.badge}`}>
              {icon} {categoryLabel}
            </span>
            <span className="text-xs font-medium px-2 py-0.5 rounded-lg bg-gray-100 text-gray-600">
              🔄 {repeatLabel}
            </span>
          </div>

          {/* Notes */}
          {date.notes && (
            <p className="mt-2 text-xs text-gray-500 leading-relaxed line-clamp-2 bg-white/60 rounded-lg px-2.5 py-1.5">
              {date.notes}
            </p>
          )}
        </div>
      </div>

      {/* Action buttons - appear on hover */}
      <div className="absolute top-3 right-3 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button
          onClick={() => onEdit(date)}
          className="w-7 h-7 flex items-center justify-center rounded-lg bg-white shadow-sm border border-gray-100 text-gray-500 hover:text-blue-600 hover:border-blue-200 transition-colors"
          title="Editar"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
        <button
          onClick={() => onDelete(date.id)}
          className="w-7 h-7 flex items-center justify-center rounded-lg bg-white shadow-sm border border-gray-100 text-gray-500 hover:text-red-600 hover:border-red-200 transition-colors"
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
