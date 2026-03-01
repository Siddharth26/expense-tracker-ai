import { format, subDays, subMonths } from 'date-fns';
import { Expense, Category } from './types';
import { generateId } from './utils';

function makeExpense(
  daysAgo: number,
  amount: number,
  category: Category,
  description: string
): Expense {
  const date = format(subDays(new Date(), daysAgo), 'yyyy-MM-dd');
  const now = new Date().toISOString();
  return {
    id: generateId(),
    date,
    amount,
    category,
    description,
    createdAt: now,
    updatedAt: now,
  };
}

export const SAMPLE_EXPENSES: Expense[] = [
  // This month
  makeExpense(1, 87.43, 'Food', 'Whole Foods Market — weekly groceries'),
  makeExpense(2, 14.99, 'Entertainment', 'Netflix subscription'),
  makeExpense(3, 42.0, 'Transportation', 'Uber — airport ride'),
  makeExpense(4, 9.99, 'Entertainment', 'Spotify Premium'),
  makeExpense(5, 156.8, 'Shopping', 'Amazon — household items'),
  makeExpense(6, 23.5, 'Food', 'Chipotle — lunch'),
  makeExpense(7, 220.0, 'Bills', 'Electric bill — January'),
  makeExpense(8, 65.0, 'Transportation', 'Gas station fill-up'),
  makeExpense(9, 12.75, 'Food', 'Starbucks — coffee run'),
  makeExpense(10, 89.0, 'Shopping', 'Target — clothing'),
  makeExpense(12, 1200.0, 'Bills', 'Rent — monthly'),
  makeExpense(13, 34.99, 'Entertainment', 'Movie tickets × 2'),
  makeExpense(14, 18.4, 'Food', 'DoorDash — pizza delivery'),
  makeExpense(15, 49.99, 'Bills', 'Internet service'),
  makeExpense(16, 28.0, 'Food', 'Trader Joe\'s — snacks & drinks'),

  // Last month
  makeExpense(32, 91.2, 'Food', 'Costco — bulk groceries'),
  makeExpense(34, 55.0, 'Transportation', 'Lyft — weekend trips'),
  makeExpense(35, 14.99, 'Entertainment', 'Netflix subscription'),
  makeExpense(36, 320.0, 'Shopping', 'Best Buy — wireless headphones'),
  makeExpense(38, 200.0, 'Bills', 'Electric bill — December'),
  makeExpense(40, 1200.0, 'Bills', 'Rent — monthly'),
  makeExpense(42, 22.5, 'Food', 'Thai restaurant — dinner'),
  makeExpense(44, 9.99, 'Entertainment', 'Spotify Premium'),
  makeExpense(45, 48.0, 'Transportation', 'Gas station fill-up'),
  makeExpense(47, 75.0, 'Other', 'Gym membership'),
  makeExpense(50, 15.0, 'Food', 'Bagel & coffee shop'),

  // Two months ago
  makeExpense(62, 105.3, 'Food', 'Whole Foods Market — groceries'),
  makeExpense(64, 14.99, 'Entertainment', 'Netflix subscription'),
  makeExpense(65, 1200.0, 'Bills', 'Rent — monthly'),
  makeExpense(67, 180.0, 'Bills', 'Electric & water bills'),
  makeExpense(68, 60.0, 'Transportation', 'Gas & parking'),
  makeExpense(70, 49.99, 'Bills', 'Internet service'),
  makeExpense(72, 249.99, 'Shopping', 'Nike — running shoes'),
  makeExpense(74, 9.99, 'Entertainment', 'Spotify Premium'),
  makeExpense(76, 35.0, 'Food', 'Sushi restaurant — lunch'),
  makeExpense(78, 75.0, 'Other', 'Gym membership'),
  makeExpense(80, 28.0, 'Other', 'Haircut'),
];
