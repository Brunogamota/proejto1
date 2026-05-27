'use client';

import { useState, useMemo } from 'react';
import { Category, CATEGORY_LABELS, SpecialDateWithDays } from './types';
import { useSpecialDates } from './hooks/useSpecialDates';
import Header from './components/Header';
import DateCard from './components/DateCard';
import AddDateModal from './components/AddDateModal';

const ALL_CATEGORIES: (Category | 'all')[] = ['all', 'aniversario', 'namoro', 'reuniao', 'outro'];

export default function Home() {
  const { dates, addDate, updateDate, deleteDate, isLoaded } = useSpecialDates();
  const [isModalOpen, setIsModalOpen]   = useState(false);
  const [editingDate, setEditingDate]   = useState<SpecialDateWithDays | null>(null);
  const [searchQuery, setSearchQuery]   = useState('');
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');

  const filtered = useMemo(() => {
    return dates.filter((d) => {
      const matchesSearch   = !searchQuery || d.name.toLowerCase().includes(searchQuery.toLowerCase()) || d.notes.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'all' || d.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [dates, searchQuery, activeCategory]);

  const todayDates    = filtered.filter((d) => d.daysUntil === 0);
  const upcomingDates = filtered.filter((d) => d.daysUntil !== 0);

  function handleEdit(date: SpecialDateWithDays) {
    setEditingDate(date);
    setIsModalOpen(true);
  }

  function handleDelete(id: string) {
    if (confirm('Excluir esta data?')) deleteDate(id);
  }

  function handleModalClose() {
    setIsModalOpen(false);
    setEditingDate(null);
  }

  function handleSave(data: Parameters<typeof addDate>[0]) {
    if (editingDate) updateDate(editingDate.id, data);
    else addDate(data);
  }

  return (
    <>
      <Header onAddClick={() => setIsModalOpen(true)} searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <main className="max-w-2xl mx-auto pb-16">
        {/* Category filter */}
        <div className="flex gap-1 px-5 py-3 overflow-x-auto scrollbar-hide border-b border-zinc-100">
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                activeCategory === cat
                  ? 'bg-zinc-900 text-white'
                  : 'text-zinc-500 hover:text-zinc-800 hover:bg-zinc-100'
              }`}
            >
              {cat === 'all' ? 'Todas' : CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>

        {!isLoaded ? (
          <p className="text-center text-sm text-zinc-400 py-16">Carregando...</p>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 px-8">
            <p className="text-sm text-zinc-500 mb-4">
              {searchQuery || activeCategory !== 'all'
                ? 'Nenhuma data encontrada.'
                : 'Nenhuma data cadastrada ainda.'}
            </p>
            {!searchQuery && activeCategory === 'all' && (
              <button
                onClick={() => setIsModalOpen(true)}
                className="text-sm text-zinc-900 underline underline-offset-2 hover:text-zinc-600 transition-colors"
              >
                Adicionar primeira data
              </button>
            )}
          </div>
        ) : (
          <>
            {todayDates.length > 0 && (
              <section>
                <p className="px-5 pt-4 pb-1 text-xs font-medium text-zinc-400 uppercase tracking-wide">Hoje</p>
                {todayDates.map((d) => (
                  <DateCard key={d.id} date={d} onEdit={handleEdit} onDelete={handleDelete} isToday />
                ))}
              </section>
            )}

            {upcomingDates.length > 0 && (
              <section>
                <p className="px-5 pt-4 pb-1 text-xs font-medium text-zinc-400 uppercase tracking-wide">
                  {todayDates.length > 0 ? 'Próximas' : 'Datas'}
                </p>
                {upcomingDates.map((d) => (
                  <DateCard key={d.id} date={d} onEdit={handleEdit} onDelete={handleDelete} />
                ))}
              </section>
            )}
          </>
        )}
      </main>

      <AddDateModal isOpen={isModalOpen} onClose={handleModalClose} onSave={handleSave} editingDate={editingDate} />
    </>
  );
}
