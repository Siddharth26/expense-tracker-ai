'use client';

import { use } from 'react';
import { notFound } from 'next/navigation';
import { Pencil, Loader2 } from 'lucide-react';
import { useExpenses } from '@/context/ExpenseContext';
import ExpenseForm from '@/components/ExpenseForm';

interface Props {
  params: Promise<{ id: string }>;
}

export default function EditExpensePage({ params }: Props) {
  const { id } = use(params);
  const { getExpenseById, isLoading } = useExpenses();

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-6 h-6 text-indigo-500 animate-spin" />
      </div>
    );
  }

  const expense = getExpenseById(id);
  if (!expense) return notFound();

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 bg-amber-100 rounded-xl flex items-center justify-center">
            <Pencil className="w-5 h-5 text-amber-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Edit Expense</h1>
        </div>
        <p className="text-sm text-gray-500 ml-12 truncate">
          Editing: {expense.description}
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <ExpenseForm existing={expense} />
      </div>
    </div>
  );
}
