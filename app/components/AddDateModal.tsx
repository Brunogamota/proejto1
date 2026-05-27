'use client';

import { useState, useEffect } from 'react';
import { SpecialDate, SpecialDateWithDays, Category, RepeatType, CATEGORY_LABELS, CATEGORY_ICONS, REPEAT_LABELS } from '../types';

interface AddDateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: Omit<SpecialDate, 'id' | 'createdAt'>) => void;
  editingDate?: SpecialDateWithDays | null;
}

const CATEGORIES: Category[] = ['aniversario', 'namoro', 'reuniao', 'outro'];
const REPEAT_TYPES: RepeatType[] = ['yearly', 'monthly', 'once'];

const defaultForm = {
  name: '',
  date: '',
  category: 'aniversario' as Category,
  notes: '',
  repeat: 'yearly' as RepeatType,
};

export default function AddDateModal({ isOpen, onClose, onSave, editingDate }: AddDateModalProps) {
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState<{ name?: string; date?: string }>({});

  useEffect(() => {
    if (editingDate) {
      setForm({
        name: editingDate.name,
        date: editingDate.date,
        category: editingDate.category,
        notes: editingDate.notes,
        repeat: editingDate.repeat,
      });
    } else {
      setForm(defaultForm);
    }
    setErrors({});
  }, [editingDate, isOpen]);

  if (!isOpen) return null;

  function validate() {
    const errs: { name?: string; date?: string } = {};
    if (!form.name.trim()) errs.name = 'Nome é obrigatório';
    if (!form.date) errs.date = 'Data é obrigatória';
    return errs;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onSave({
      name: form.name.trim(),
      date: form.date,
      category: form.category,
      notes: form.notes.trim(),
      repeat: form.repeat,
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl animate-slide-up overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-pink-500 to-purple-600 px-6 py-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-white">
              {editingDate ? '✏️ Editar Data' : '✨ Nova Data Especial'}
            </h2>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Nome *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Ex: Aniversário da Mamãe"
              className={`w-full px-4 py-2.5 rounded-xl border text-sm text-gray-800 placeholder-gray-400 outline-none transition-all ${
                errors.name
                  ? 'border-red-300 ring-2 ring-red-100'
                  : 'border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100'
              }`}
            />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Data *</label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className={`w-full px-4 py-2.5 rounded-xl border text-sm text-gray-800 outline-none transition-all ${
                errors.date
                  ? 'border-red-300 ring-2 ring-red-100'
                  : 'border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100'
              }`}
            />
            {errors.date && <p className="mt-1 text-xs text-red-500">{errors.date}</p>}
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Categoria</label>
            <div className="grid grid-cols-2 gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setForm({ ...form, category: cat })}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border-2 text-sm font-medium transition-all ${
                    form.category === cat
                      ? 'border-purple-400 bg-purple-50 text-purple-700'
                      : 'border-gray-200 bg-gray-50 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  <span className="text-base">{CATEGORY_ICONS[cat]}</span>
                  {CATEGORY_LABELS[cat]}
                </button>
              ))}
            </div>
          </div>

          {/* Repeat */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Recorrência</label>
            <div className="flex gap-2">
              {REPEAT_TYPES.map((rt) => (
                <button
                  key={rt}
                  type="button"
                  onClick={() => setForm({ ...form, repeat: rt })}
                  className={`flex-1 py-2 rounded-xl border-2 text-xs font-medium transition-all ${
                    form.repeat === rt
                      ? 'border-purple-400 bg-purple-50 text-purple-700'
                      : 'border-gray-200 bg-gray-50 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  {REPEAT_LABELS[rt]}
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Notas <span className="text-gray-400 font-normal">(opcional)</span></label>
            <textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Alguma observação especial..."
              rows={2}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm text-gray-800 placeholder-gray-400 outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all resize-none"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-white text-sm font-semibold shadow-lg shadow-purple-200 hover:shadow-purple-300 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              {editingDate ? 'Salvar' : 'Adicionar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
