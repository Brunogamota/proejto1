export type Category = 'aniversario' | 'namoro' | 'reuniao' | 'outro';
export type RepeatType = 'yearly' | 'monthly' | 'once';

export interface SpecialDate {
  id: string;
  name: string;
  date: string; // ISO date string YYYY-MM-DD
  category: Category;
  notes: string;
  repeat: RepeatType;
  createdAt: string; // ISO datetime string
}

export interface SpecialDateWithDays extends SpecialDate {
  daysUntil: number;
  nextOccurrence: string; // ISO date string of the next occurrence
}

export const CATEGORY_LABELS: Record<Category, string> = {
  aniversario: 'Aniversário',
  namoro: 'Namoro',
  reuniao: 'Reunião',
  outro: 'Outro',
};

export const CATEGORY_ICONS: Record<Category, string> = {
  aniversario: '🎂',
  namoro: '❤️',
  reuniao: '📅',
  outro: '⭐',
};

export const CATEGORY_COLORS: Record<Category, {
  bg: string;
  border: string;
  badge: string;
  text: string;
  icon: string;
  ring: string;
}> = {
  aniversario: {
    bg: 'bg-pink-50',
    border: 'border-pink-200',
    badge: 'bg-pink-100 text-pink-700',
    text: 'text-pink-700',
    icon: 'bg-pink-100',
    ring: 'ring-pink-300',
  },
  namoro: {
    bg: 'bg-red-50',
    border: 'border-red-200',
    badge: 'bg-red-100 text-red-700',
    text: 'text-red-700',
    icon: 'bg-red-100',
    ring: 'ring-red-300',
  },
  reuniao: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    badge: 'bg-blue-100 text-blue-700',
    text: 'text-blue-700',
    icon: 'bg-blue-100',
    ring: 'ring-blue-300',
  },
  outro: {
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    badge: 'bg-purple-100 text-purple-700',
    text: 'text-purple-700',
    icon: 'bg-purple-100',
    ring: 'ring-purple-300',
  },
};

export const REPEAT_LABELS: Record<RepeatType, string> = {
  yearly: 'Anual',
  monthly: 'Mensal',
  once: 'Uma vez',
};
