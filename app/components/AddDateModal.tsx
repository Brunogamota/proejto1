'use client';

import { useState, useEffect } from 'react';
import { SpecialDate, SpecialDateWithDays, Category, RepeatType, CATEGORY_LABELS, REPEAT_LABELS } from '../types';

interface AddDateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: Omit<SpecialDate, 'id' | 'createdAt'>) => void;
  editingDate?: SpecialDateWithDays | null;
}

const CATEGORIES: Category[]   = ['aniversario', 'namoro', 'reuniao', 'outro'];
const REPEAT_TYPES: RepeatType[] = ['yearly', 'monthly', 'once'];

const defaultForm = {
  name:     '',
  date:     '',
  category: 'aniversario' as Category,
  notes:    '',
  repeat:   'yearly' as RepeatType,
};

export default function AddDateModal({ isOpen, onClose, onSave, editingDate }: AddDateModalProps) {
  const [form, setForm]     = useState(defaultForm);
  const [errors, setErrors] = useState<{ name?: string; date?: string }>({});

  useEffect(() => {
    if (editingDate) {
      setForm({
        name:     editingDate.name,
        date:     editingDate.date,
        category: editingDate.category,
        notes:    editingDate.notes,
        repeat:   editingDate.repeat,
      });
    } else {
      setForm(defaultForm);
    }
    setErrors({});
  }, [editingDate, isOpen]);

  if (!isOpen) return null;

  function validate() {
    const errs: { name?: string; date?: string } = {};
    if (!form.name.trim()) errs.name = 'Informe um nome';
    if (!form.date)        errs.date = 'Informe a data';
    return errs;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    onSave({ name: form.name.trim(), date: form.date, category: form.category, notes: form.notes.trim(), repeat: form.repeat });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />

      <div className="relative w-full sm:max-w-sm bg-white rounded-t-xl sm:rounded-xl shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-100">
          <h2 className="text-sm font-semibold text-zinc-900">
            {editingDate ? 'Editar data' : 'Nova data'}
          </h2>
          <button onClick={onClose} className="p-1 rounded text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 transition-colors">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-5 py-4 space-y-4">
          <div>
            <label className="block text-xs font-medium text-zinc-600 mb-1">Nome</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Ex: Aniversário da minha mãe"
              className={`w-full px-3 py-2 border rounded-md text-sm text-zinc-800 placeholder-zinc-400 outline-none transition-colors ${errors.name ? 'border-red-300 focus:border-red-400' : 'border-zinc-200 focus:border-zinc-400'}`}
            />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-600 mb-1">Data</label>
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className={`w-full px-3 py-2 border rounded-md text-sm text-zinc-800 outline-none transition-colors ${errors.date ? 'border-red-300 focus:border-red-400' : 'border-zinc-200 focus:border-zinc-400'}`}
            />
            {errors.date && <p className="mt-1 text-xs text-red-500">{errors.date}</p>}
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-600 mb-1.5">Categoria</label>
            <div className="grid grid-cols-2 gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setForm({ ...form, category: cat })}
                  className={`py-2 px-3 border rounded-md text-sm text-left transition-colors ${form.category === cat ? 'border-zinc-900 bg-zinc-900 text-white' : 'border-zinc-200 text-zinc-700 hover:border-zinc-300'}`}
                >
                  {CATEGORY_LABELS[cat]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-600 mb-1.5">Recorrência</label>
            <div className="flex gap-2">
              {REPEAT_TYPES.map((rt) => (
                <button
                  key={rt}
                  type="button"
                  onClick={() => setForm({ ...form, repeat: rt })}
                  className={`flex-1 py-2 border rounded-md text-xs transition-colors ${form.repeat === rt ? 'border-zinc-900 bg-zinc-900 text-white' : 'border-zinc-200 text-zinc-700 hover:border-zinc-300'}`}
                >
                  {REPEAT_LABELS[rt]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-600 mb-1">
              Notas <span className="font-normal text-zinc-400">(opcional)</span>
            </label>
            <textarea
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Alguma observação..."
              rows={2}
              className="w-full px-3 py-2 border border-zinc-200 rounded-md text-sm text-zinc-800 placeholder-zinc-400 outline-none focus:border-zinc-400 transition-colors resize-none"
            />
          </div>

          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 border border-zinc-200 rounded-md text-sm text-zinc-600 hover:bg-zinc-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 bg-zinc-900 text-white rounded-md text-sm font-medium hover:bg-zinc-700 transition-colors"
            >
              {editingDate ? 'Salvar' : 'Adicionar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
