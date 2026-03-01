'use client';

import { useMemo, useState } from 'react';
import { Download, Loader2, PlusCircle } from 'lucide-react';
import Link from 'next/link';
import { useExpenses } from '@/context/ExpenseContext';
import { filterExpenses, exportToCSV, formatCurrency } from '@/lib/utils';
import { ExpenseFilter } from '@/lib/types';
import FilterBar from '@/components/FilterBar';
import ExpenseList from '@/components/ExpenseList';

const DEFAULT_FILTER: ExpenseFilter = {
  startDate: '',
  endDate: '',
  category: 'All',
  searchText: '',
};

export default function ExpensesPage() {
  const { expenses, isLoading } = useExpenses();
  const [filter, setFilter] = useState<ExpenseFilter>(DEFAULT_FILTER);

  const filtered = useMemo(() => filterExpenses(expenses, filter), [expenses, filter]);
  const totalFiltered = useMemo(
    () => filtered.reduce((sum, e) => sum + e.amount, 0),
    [filtered]
  );

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-6 h-6 text-indigo-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">All Expenses</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {expenses.length} total expense{expenses.length !== 1 ? 's' : ''}
          </p>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => exportToCSV(filtered)}
            disabled={filtered.length === 0}
            className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors shadow-sm disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
          <Link
            href="/add"
            className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white text-sm font-medium rounded-xl hover:bg-indigo-700 transition-colors shadow-sm"
          >
            <PlusCircle className="w-4 h-4" />
            Add
          </Link>
        </div>
      </div>

      {/* Filters */}
      <FilterBar filter={filter} onChange={setFilter} resultCount={filtered.length} />

      {/* Total for filtered */}
      {filtered.length > 0 && (
        <div className="flex items-center justify-between px-1">
          <p className="text-xs text-gray-400">
            Showing {filtered.length} of {expenses.length} expenses
          </p>
          <p className="text-sm font-semibold text-gray-700">
            Total:{' '}
            <span className="text-indigo-600">{formatCurrency(totalFiltered)}</span>
          </p>
        </div>
      )}

      {/* List */}
      <ExpenseList expenses={filtered} />
    </div>
  );
}
