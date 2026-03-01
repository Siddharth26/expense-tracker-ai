'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Expense, Category } from '@/lib/types';
import { getExpenses, saveExpenses, isSeeded, markSeeded } from '@/lib/storage';
import { generateId } from '@/lib/utils';
import { SAMPLE_EXPENSES } from '@/lib/sampleData';

interface AddExpenseData {
  date: string;
  amount: number;
  category: Category;
  description: string;
}

interface ExpenseContextType {
  expenses: Expense[];
  isLoading: boolean;
  addExpense: (data: AddExpenseData) => void;
  updateExpense: (id: string, data: AddExpenseData) => void;
  deleteExpense: (id: string) => void;
  getExpenseById: (id: string) => Expense | undefined;
}

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

export function ExpenseProvider({ children }: { children: ReactNode }) {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isSeeded()) {
      saveExpenses(SAMPLE_EXPENSES);
      markSeeded();
      setExpenses(SAMPLE_EXPENSES);
    } else {
      setExpenses(getExpenses());
    }
    setIsLoading(false);
  }, []);

  const addExpense = useCallback((data: AddExpenseData) => {
    const now = new Date().toISOString();
    const newExpense: Expense = {
      ...data,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    };
    setExpenses((prev) => {
      const updated = [newExpense, ...prev];
      saveExpenses(updated);
      return updated;
    });
  }, []);

  const updateExpense = useCallback((id: string, data: AddExpenseData) => {
    setExpenses((prev) => {
      const updated = prev.map((e) =>
        e.id === id ? { ...e, ...data, updatedAt: new Date().toISOString() } : e
      );
      saveExpenses(updated);
      return updated;
    });
  }, []);

  const deleteExpense = useCallback((id: string) => {
    setExpenses((prev) => {
      const updated = prev.filter((e) => e.id !== id);
      saveExpenses(updated);
      return updated;
    });
  }, []);

  const getExpenseById = useCallback(
    (id: string) => expenses.find((e) => e.id === id),
    [expenses]
  );

  return (
    <ExpenseContext.Provider
      value={{ expenses, isLoading, addExpense, updateExpense, deleteExpense, getExpenseById }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpenses() {
  const context = useContext(ExpenseContext);
  if (!context) throw new Error('useExpenses must be used within ExpenseProvider');
  return context;
}
