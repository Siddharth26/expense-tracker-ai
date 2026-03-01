export type Category = 'Food' | 'Transportation' | 'Entertainment' | 'Shopping' | 'Bills' | 'Other';

export const CATEGORIES: Category[] = [
  'Food',
  'Transportation',
  'Entertainment',
  'Shopping',
  'Bills',
  'Other',
];

export interface Expense {
  id: string;
  date: string; // YYYY-MM-DD
  amount: number;
  category: Category;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExpenseFormData {
  date: string;
  amount: string;
  category: Category;
  description: string;
}

export interface ExpenseFilter {
  startDate: string;
  endDate: string;
  category: Category | 'All';
  searchText: string;
}

export interface MonthlyStat {
  month: string;
  label: string;
  amount: number;
}

export interface ExpenseSummary {
  total: number;
  monthTotal: number;
  dailyAverage: number;
  topCategory: Category | null;
  byCategory: Partial<Record<Category, number>>;
  byMonth: MonthlyStat[];
}
