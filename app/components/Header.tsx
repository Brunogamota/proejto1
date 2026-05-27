'use client';

interface HeaderProps {
  onAddClick: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export default function Header({ onAddClick, searchQuery, onSearchChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-zinc-100">
      <div className="max-w-2xl mx-auto px-5 py-4 flex items-center justify-between gap-4">
        <h1 className="text-base font-semibold text-zinc-900 shrink-0">Datas especiais</h1>

        <div className="relative flex-1 max-w-xs">
          <input
            type="text"
            placeholder="Buscar..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-3 pr-8 py-1.5 bg-zinc-50 border border-zinc-200 rounded-md text-sm text-zinc-800 placeholder-zinc-400 outline-none focus:border-zinc-400 focus:bg-white transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        <button
          onClick={onAddClick}
          className="shrink-0 flex items-center gap-1.5 bg-zinc-900 text-white px-3 py-1.5 rounded-md text-sm font-medium hover:bg-zinc-700 transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Nova data
        </button>
      </div>
    </header>
  );
}
