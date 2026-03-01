import { Expense } from './types';

const STORAGE_KEY = 'expense_tracker_data';
const SEEDED_KEY = 'expense_tracker_seeded';

export function getExpenses(): Expense[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Expense[]) : [];
  } catch {
    return [];
  }
}

export function saveExpenses(expenses: Expense[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

export function isSeeded(): boolean {
  if (typeof window === 'undefined') return false;
  return localStorage.getItem(SEEDED_KEY) === 'true';
}

export function markSeeded(): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(SEEDED_KEY, 'true');
}
