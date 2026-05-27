'use client';

import { useState } from 'react';

interface HeaderProps {
  onAddClick: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export default function Header({ onAddClick, searchQuery, onSearchChange }: HeaderProps) {
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-3xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-200">
              <span className="text-xl">🗓️</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 leading-tight">Datas Especiais</h1>
              <p className="text-xs text-gray-500">Nunca esqueça o que importa</p>
            </div>
          </div>

          <button
            onClick={onAddClick}
            className="flex items-center gap-2 bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-xl font-medium text-sm shadow-lg shadow-purple-200 hover:shadow-purple-300 hover:scale-105 active:scale-95 transition-all duration-200"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Adicionar
          </button>
        </div>

        <div className={`relative transition-all duration-200 ${searchFocused ? 'scale-[1.01]' : ''}`}>
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <svg className={`w-4 h-4 transition-colors duration-200 ${searchFocused ? 'text-purple-500' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Buscar datas..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className={`w-full pl-10 pr-4 py-2.5 bg-gray-50 border rounded-xl text-sm text-gray-700 placeholder-gray-400 outline-none transition-all duration-200 ${
              searchFocused
                ? 'border-purple-300 ring-2 ring-purple-100 bg-white'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
