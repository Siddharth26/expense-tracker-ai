'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, PlusCircle, Loader2, Download } from 'lucide-react';
import { useExpenses } from '@/context/ExpenseContext';
import { calculateSummary, formatCurrency, formatDate, CATEGORY_ICONS } from '@/lib/utils';
import SummaryCards from '@/components/SummaryCards';
import SpendingChart from '@/components/SpendingChart';
import CategoryBadge from '@/components/CategoryBadge';
import ExportModal from '@/components/ExportModal';

export default function DashboardPage() {
  const { expenses, isLoading } = useExpenses();
  const [exportOpen, setExportOpen] = useState(false);

  const summary = useMemo(() => calculateSummary(expenses), [expenses]);
  const recentExpenses = expenses.slice(0, 8);

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-6 h-6 text-indigo-500 animate-spin" />
      </div>
    );
  }

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{greeting()}! 👋</h1>
          <p className="text-sm text-gray-500 mt-0.5">Here&apos;s your financial overview</p>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={() => setExportOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-white text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-50 transition-colors shadow-sm border border-gray-200"
          >
            <Download className="w-4 h-4" />
            Export Data
          </button>
          <Link
            href="/add"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-indigo-600 text-white text-sm font-medium rounded-xl hover:bg-indigo-700 transition-colors shadow-sm"
          >
            <PlusCircle className="w-4 h-4" />
            Add Expense
          </Link>
        </div>
      </div>

      {/* Summary Cards */}
      <SummaryCards summary={summary} />

      {/* Charts */}
      {expenses.length > 0 && <SpendingChart summary={summary} />}

      {/* Recent Expenses */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-sm font-semibold text-gray-700">Recent Expenses</h2>
          <Link
            href="/expenses"
            className="flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
          >
            View all
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {recentExpenses.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-gray-400 text-sm mb-4">No expenses yet.</p>
            <Link
              href="/add"
              className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-xl hover:bg-indigo-700 transition-colors"
            >
              <PlusCircle className="w-4 h-4" />
              Add your first expense
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {recentExpenses.map((expense) => (
              <div
                key={expense.id}
                className="flex items-center justify-between px-6 py-3.5 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0 text-base">
                    {CATEGORY_ICONS[expense.category]}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {expense.description}
                    </p>
                    <p className="text-xs text-gray-400">{formatDate(expense.date)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0 ml-4">
                  <div className="hidden sm:block">
                    <CategoryBadge category={expense.category} size="sm" />
                  </div>
                  <span className="text-sm font-bold text-gray-900 tabular-nums">
                    {formatCurrency(expense.amount)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ExportModal
        isOpen={exportOpen}
        expenses={expenses}
        onClose={() => setExportOpen(false)}
      />
    </div>
  );
}
