'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { DollarSign, Calendar, Tag, FileText, Save, X } from 'lucide-react';
import { CATEGORIES, Category, Expense } from '@/lib/types';
import { todayISO, CATEGORY_ICONS } from '@/lib/utils';
import { useExpenses } from '@/context/ExpenseContext';
import { useToast } from './Toast';

interface Props {
  existing?: Expense;
}

interface FormErrors {
  date?: string;
  amount?: string;
  description?: string;
}

export default function ExpenseForm({ existing }: Props) {
  const router = useRouter();
  const { addExpense, updateExpense } = useExpenses();
  const { showToast } = useToast();

  const [date, setDate] = useState(existing?.date ?? todayISO());
  const [amount, setAmount] = useState(existing ? String(existing.amount) : '');
  const [category, setCategory] = useState<Category>(existing?.category ?? 'Food');
  const [description, setDescription] = useState(existing?.description ?? '');
  const [errors, setErrors] = useState<FormErrors>({});
  const [saving, setSaving] = useState(false);

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!date) errs.date = 'Date is required';
    const parsed = parseFloat(amount);
    if (!amount || isNaN(parsed) || parsed <= 0) errs.amount = 'Enter a valid amount greater than 0';
    if (!description.trim()) errs.description = 'Description is required';
    else if (description.trim().length < 2) errs.description = 'Description must be at least 2 characters';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);
    // Simulate brief async op for visual feedback
    await new Promise((r) => setTimeout(r, 200));

    const data = {
      date,
      amount: parseFloat(parseFloat(amount).toFixed(2)),
      category,
      description: description.trim(),
    };

    if (existing) {
      updateExpense(existing.id, data);
      showToast('Expense updated successfully');
    } else {
      addExpense(data);
      showToast('Expense added successfully');
    }
    router.push('/expenses');
  };

  const inputBase =
    'w-full px-4 py-3 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-gray-50 text-gray-900 placeholder:text-gray-400 transition-colors';
  const inputError = 'border-red-300 bg-red-50';
  const inputNormal = 'border-gray-200';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Date */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1.5">
          <Calendar className="w-4 h-4 text-gray-400" />
          Date
        </label>
        <input
          type="date"
          value={date}
          max={todayISO()}
          onChange={(e) => {
            setDate(e.target.value);
            if (errors.date) setErrors((p) => ({ ...p, date: undefined }));
          }}
          className={`${inputBase} ${errors.date ? inputError : inputNormal}`}
        />
        {errors.date && <p className="mt-1 text-xs text-red-600">{errors.date}</p>}
      </div>

      {/* Amount */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1.5">
          <DollarSign className="w-4 h-4 text-gray-400" />
          Amount
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium pointer-events-none">
            $
          </span>
          <input
            type="number"
            step="0.01"
            min="0.01"
            placeholder="0.00"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              if (errors.amount) setErrors((p) => ({ ...p, amount: undefined }));
            }}
            className={`${inputBase} pl-8 ${errors.amount ? inputError : inputNormal}`}
          />
        </div>
        {errors.amount && <p className="mt-1 text-xs text-red-600">{errors.amount}</p>}
      </div>

      {/* Category */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1.5">
          <Tag className="w-4 h-4 text-gray-400" />
          Category
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                category === cat
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700 shadow-sm'
                  : 'border-gray-200 bg-gray-50 text-gray-600 hover:border-gray-300 hover:bg-gray-100'
              }`}
            >
              <span>{CATEGORY_ICONS[cat]}</span>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1.5">
          <FileText className="w-4 h-4 text-gray-400" />
          Description
        </label>
        <input
          type="text"
          placeholder="e.g. Grocery shopping at Whole Foods"
          value={description}
          maxLength={120}
          onChange={(e) => {
            setDescription(e.target.value);
            if (errors.description) setErrors((p) => ({ ...p, description: undefined }));
          }}
          className={`${inputBase} ${errors.description ? inputError : inputNormal}`}
        />
        <div className="flex items-center justify-between mt-1">
          {errors.description ? (
            <p className="text-xs text-red-600">{errors.description}</p>
          ) : (
            <span />
          )}
          <p className="text-xs text-gray-400 ml-auto">{description.length}/120</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
        >
          <X className="w-4 h-4" />
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 transition-colors shadow-sm disabled:opacity-70"
        >
          <Save className="w-4 h-4" />
          {saving ? 'Saving…' : existing ? 'Save Changes' : 'Add Expense'}
        </button>
      </div>
    </form>
  );
}
