import { PlusCircle } from 'lucide-react';
import ExpenseForm from '@/components/ExpenseForm';

export default function AddExpensePage() {
  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 py-8">
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 bg-indigo-100 rounded-xl flex items-center justify-center">
            <PlusCircle className="w-5 h-5 text-indigo-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Add Expense</h1>
        </div>
        <p className="text-sm text-gray-500 ml-12">Fill in the details for your new expense.</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <ExpenseForm />
      </div>
    </div>
  );
}
