'use client';

import { Search, X, Filter } from 'lucide-react';
import { CATEGORIES, Category } from '@/lib/types';
import { ExpenseFilter } from '@/lib/types';

interface Props {
  filter: ExpenseFilter;
  onChange: (filter: ExpenseFilter) => void;
  resultCount: number;
}

export default function FilterBar({ filter, onChange, resultCount }: Props) {
  const set = (key: keyof ExpenseFilter, value: string) =>
    onChange({ ...filter, [key]: value });

  const hasActiveFilters =
    filter.startDate || filter.endDate || filter.category !== 'All' || filter.searchText;

  const reset = () =>
    onChange({ startDate: '', endDate: '', category: 'All', searchText: '' });

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
      {/* Search + count row */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search description or category…"
            value={filter.searchText}
            onChange={(e) => set('searchText', e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent placeholder:text-gray-400 bg-gray-50 text-gray-900"
          />
          {filter.searchText && (
            <button
              onClick={() => set('searchText', '')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400 whitespace-nowrap">
          <Filter className="w-3.5 h-3.5" />
          <span>{resultCount} result{resultCount !== 1 ? 's' : ''}</span>
        </div>
      </div>

      {/* Category + Date row */}
      <div className="flex flex-wrap gap-3">
        {/* Category */}
        <select
          value={filter.category}
          onChange={(e) => set('category', e.target.value)}
          className="flex-1 min-w-[140px] px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-gray-50 text-gray-700 cursor-pointer"
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        {/* Date from */}
        <div className="flex items-center gap-2 flex-1 min-w-[130px]">
          <label className="text-xs text-gray-400 whitespace-nowrap">From</label>
          <input
            type="date"
            value={filter.startDate}
            onChange={(e) => set('startDate', e.target.value)}
            className="flex-1 px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-gray-50 text-gray-700"
          />
        </div>

        {/* Date to */}
        <div className="flex items-center gap-2 flex-1 min-w-[130px]">
          <label className="text-xs text-gray-400 whitespace-nowrap">To</label>
          <input
            type="date"
            value={filter.endDate}
            onChange={(e) => set('endDate', e.target.value)}
            className="flex-1 px-3 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-gray-50 text-gray-700"
          />
        </div>

        {/* Reset */}
        {hasActiveFilters && (
          <button
            onClick={reset}
            className="px-4 py-2.5 text-sm font-medium text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-100 transition-colors flex items-center gap-1.5 whitespace-nowrap"
          >
            <X className="w-3.5 h-3.5" />
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
