export type Category = 'aniversario' | 'namoro' | 'reuniao' | 'outro';
export type RepeatType = 'yearly' | 'monthly' | 'once';

export interface SpecialDate {
  id: string;
  name: string;
  date: string;
  category: Category;
  notes: string;
  repeat: RepeatType;
  createdAt: string;
}

export interface SpecialDateWithDays extends SpecialDate {
  daysUntil: number;
  nextOccurrence: string;
}

export const CATEGORY_LABELS: Record<Category, string> = {
  aniversario: 'Aniversário',
  namoro: 'Namoro',
  reuniao: 'Reunião',
  outro: 'Outro',
};

export const CATEGORY_DOT: Record<Category, string> = {
  aniversario: 'bg-rose-400',
  namoro:      'bg-red-500',
  reuniao:     'bg-blue-400',
  outro:       'bg-zinc-400',
};

export const REPEAT_LABELS: Record<RepeatType, string> = {
  yearly:  'Todo ano',
  monthly: 'Todo mês',
  once:    'Só uma vez',
};
