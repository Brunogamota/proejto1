'use client';

import { useState, useMemo } from 'react';
import { Category, CATEGORY_ICONS, CATEGORY_LABELS, SpecialDateWithDays } from './types';
import { useSpecialDates } from './hooks/useSpecialDates';
import Header from './components/Header';
import DateCard from './components/DateCard';
import AddDateModal from './components/AddDateModal';

const ALL_CATEGORIES: (Category | 'all')[] = ['all', 'aniversario', 'namoro', 'reuniao', 'outro'];

export default function Home() {
  const { dates, addDate, updateDate, deleteDate, isLoaded } = useSpecialDates();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDate, setEditingDate] = useState<SpecialDateWithDays | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');

  const filtered = useMemo(() => {
    return dates.filter((d) => {
      const matchesSearch =
        !searchQuery ||
        d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.notes.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'all' || d.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [dates, searchQuery, activeCategory]);

  const todayDates = filtered.filter((d) => d.daysUntil === 0);
  const upcomingDates = filtered.filter((d) => d.daysUntil !== 0);

  function handleEdit(date: SpecialDateWithDays) {
    setEditingDate(date);
    setIsModalOpen(true);
  }

  function handleDelete(id: string) {
    if (confirm('Tem certeza que deseja excluir esta data?')) {
      deleteDate(id);
    }
  }

  function handleModalClose() {
    setIsModalOpen(false);
    setEditingDate(null);
  }

  function handleSave(data: Parameters<typeof addDate>[0]) {
    if (editingDate) {
      updateDate(editingDate.id, data);
    } else {
      addDate(data);
    }
  }

  return (
    <>
      <Header
        onAddClick={() => setIsModalOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main className="max-w-3xl mx-auto px-4 pb-20 pt-4">
        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1 mb-5">
          {ALL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md shadow-purple-200'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-300'
              }`}
            >
              {cat === 'all' ? (
                <>📋 Todas</>
              ) : (
                <>{CATEGORY_ICONS[cat]} {CATEGORY_LABELS[cat]}</>
              )}
            </button>
          ))}
        </div>

        {!isLoaded ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <div className="w-8 h-8 border-2 border-purple-300 border-t-purple-600 rounded-full animate-spin mb-3" />
            <p className="text-sm">Carregando...</p>
          </div>
        ) : filtered.length === 0 ? (
          <EmptyState hasSearch={!!searchQuery || activeCategory !== 'all'} onAddClick={() => setIsModalOpen(true)} />
        ) : (
          <div className="space-y-6">
            {/* Today Section */}
            {todayDates.length > 0 && (
              <section>
                <SectionTitle icon="🎉" title="Hoje" count={todayDates.length} />
                <div className="space-y-3">
                  {todayDates.map((d) => (
                    <DateCard key={d.id} date={d} onEdit={handleEdit} onDelete={handleDelete} isToday />
                  ))}
                </div>
              </section>
            )}

            {/* Upcoming Section */}
            {upcomingDates.length > 0 && (
              <section>
                <SectionTitle
                  icon="📅"
                  title={todayDates.length > 0 ? 'Próximas datas' : 'Suas datas'}
                  count={upcomingDates.length}
                />
                <div className="space-y-3">
                  {upcomingDates.map((d) => (
                    <DateCard key={d.id} date={d} onEdit={handleEdit} onDelete={handleDelete} />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>

      <AddDateModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onSave={handleSave}
        editingDate={editingDate}
      />
    </>
  );
}

function SectionTitle({ icon, title, count }: { icon: string; title: string; count: number }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span className="text-lg">{icon}</span>
      <h2 className="text-base font-bold text-gray-800">{title}</h2>
      <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-gray-200 text-gray-600">{count}</span>
    </div>
  );
}

function EmptyState({ hasSearch, onAddClick }: { hasSearch: boolean; onAddClick: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center px-8">
      <div className="text-6xl mb-4">{hasSearch ? '🔍' : '🗓️'}</div>
      <h3 className="text-lg font-bold text-gray-800 mb-2">
        {hasSearch ? 'Nenhuma data encontrada' : 'Nenhuma data especial ainda'}
      </h3>
      <p className="text-sm text-gray-500 mb-6 leading-relaxed">
        {hasSearch
          ? 'Tente buscar por outro nome ou mude a categoria selecionada.'
          : 'Adicione aniversários, datas de namoro, reuniões e muito mais para nunca esquecer o que importa.'}
      </p>
      {!hasSearch && (
        <button
          onClick={onAddClick}
          className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-6 py-3 rounded-2xl font-semibold text-sm shadow-lg shadow-purple-200 hover:scale-105 active:scale-95 transition-all"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Adicionar primeira data
        </button>
      )}
    </div>
  );
}
