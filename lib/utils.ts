import { format, subMonths, startOfMonth, endOfMonth, isWithinInterval, parseISO } from 'date-fns';
import { Category, Expense, ExpenseFilter, ExpenseSummary, MonthlyStat } from './types';

export const CATEGORY_COLORS: Record<Category, string> = {
  Food: '#F59E0B',
  Transportation: '#3B82F6',
  Entertainment: '#8B5CF6',
  Shopping: '#EC4899',
  Bills: '#EF4444',
  Other: '#6B7280',
};

export const CATEGORY_TAILWIND: Record<Category, string> = {
  Food: 'bg-amber-100 text-amber-800 border-amber-200',
  Transportation: 'bg-blue-100 text-blue-800 border-blue-200',
  Entertainment: 'bg-violet-100 text-violet-800 border-violet-200',
  Shopping: 'bg-pink-100 text-pink-800 border-pink-200',
  Bills: 'bg-red-100 text-red-800 border-red-200',
  Other: 'bg-gray-100 text-gray-700 border-gray-200',
};

export const CATEGORY_ICONS: Record<Category, string> = {
  Food: '🍽️',
  Transportation: '🚗',
  Entertainment: '🎬',
  Shopping: '🛍️',
  Bills: '📄',
  Other: '📦',
};

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  try {
    return format(parseISO(dateStr), 'MMM d, yyyy');
  } catch {
    return dateStr;
  }
}

export function formatDateShort(dateStr: string): string {
  try {
    return format(parseISO(dateStr), 'MMM d');
  } catch {
    return dateStr;
  }
}

export function todayISO(): string {
  return format(new Date(), 'yyyy-MM-dd');
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

export function calculateSummary(expenses: Expense[]): ExpenseSummary {
  const now = new Date();
  const currentMonthStart = startOfMonth(now);
  const currentMonthEnd = endOfMonth(now);

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  const monthExpenses = expenses.filter((e) => {
    try {
      const date = parseISO(e.date);
      return isWithinInterval(date, { start: currentMonthStart, end: currentMonthEnd });
    } catch {
      return false;
    }
  });
  const monthTotal = monthExpenses.reduce((sum, e) => sum + e.amount, 0);

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  const recentExpenses = expenses.filter((e) => {
    try {
      return parseISO(e.date) >= thirtyDaysAgo;
    } catch {
      return false;
    }
  });
  const dailyAverage = recentExpenses.reduce((sum, e) => sum + e.amount, 0) / 30;

  const byCategory: Partial<Record<Category, number>> = {};
  expenses.forEach((e) => {
    byCategory[e.category] = (byCategory[e.category] ?? 0) + e.amount;
  });

  let topCategory: Category | null = null;
  let topAmount = 0;
  Object.entries(byCategory).forEach(([cat, amount]) => {
    if ((amount ?? 0) > topAmount) {
      topAmount = amount ?? 0;
      topCategory = cat as Category;
    }
  });

  const byMonth: MonthlyStat[] = [];
  for (let i = 5; i >= 0; i--) {
    const monthDate = subMonths(now, i);
    const monthKey = format(monthDate, 'yyyy-MM');
    const monthLabel = format(monthDate, 'MMM');
    const monthAmount = expenses
      .filter((e) => e.date.startsWith(monthKey))
      .reduce((sum, e) => sum + e.amount, 0);
    byMonth.push({ month: monthKey, label: monthLabel, amount: monthAmount });
  }

  return { total, monthTotal, dailyAverage, topCategory, byCategory, byMonth };
}

export function filterExpenses(expenses: Expense[], filter: ExpenseFilter): Expense[] {
  return expenses.filter((expense) => {
    if (filter.startDate && expense.date < filter.startDate) return false;
    if (filter.endDate && expense.date > filter.endDate) return false;
    if (filter.category && filter.category !== 'All' && expense.category !== filter.category)
      return false;
    if (filter.searchText) {
      const text = filter.searchText.toLowerCase();
      if (
        !expense.description.toLowerCase().includes(text) &&
        !expense.category.toLowerCase().includes(text)
      )
        return false;
    }
    return true;
  });
}

export function exportToCSV(expenses: Expense[]): void {
  const headers = ['Date', 'Amount', 'Category', 'Description'];
  const rows = expenses.map((e) => [
    e.date,
    e.amount.toFixed(2),
    e.category,
    `"${e.description.replace(/"/g, '""')}"`,
  ]);

  const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `expenses-${format(new Date(), 'yyyy-MM-dd')}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
