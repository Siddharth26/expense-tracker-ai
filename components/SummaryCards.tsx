'use client';

import { DollarSign, Calendar, TrendingDown, Tag } from 'lucide-react';
import { ExpenseSummary } from '@/lib/types';
import { formatCurrency, CATEGORY_ICONS } from '@/lib/utils';

interface Props {
  summary: ExpenseSummary;
}

export default function SummaryCards({ summary }: Props) {
  const cards = [
    {
      title: 'Total Expenses',
      value: formatCurrency(summary.total),
      subtitle: 'All time',
      icon: DollarSign,
      color: 'text-indigo-600',
      bg: 'bg-indigo-50',
      border: 'border-indigo-100',
    },
    {
      title: 'This Month',
      value: formatCurrency(summary.monthTotal),
      subtitle: 'Current month',
      icon: Calendar,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      border: 'border-emerald-100',
    },
    {
      title: 'Daily Average',
      value: formatCurrency(summary.dailyAverage),
      subtitle: 'Last 30 days',
      icon: TrendingDown,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      border: 'border-amber-100',
    },
    {
      title: 'Top Category',
      value: summary.topCategory
        ? `${CATEGORY_ICONS[summary.topCategory]} ${summary.topCategory}`
        : 'None',
      subtitle: summary.topCategory
        ? formatCurrency(summary.byCategory[summary.topCategory] ?? 0)
        : 'No expenses yet',
      icon: Tag,
      color: 'text-violet-600',
      bg: 'bg-violet-50',
      border: 'border-violet-100',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className={`bg-white rounded-2xl border ${card.border} p-5 shadow-sm hover:shadow-md transition-shadow`}
          >
            <div className="flex items-start justify-between mb-3">
              <p className="text-sm font-medium text-gray-500">{card.title}</p>
              <div className={`w-9 h-9 ${card.bg} rounded-xl flex items-center justify-center`}>
                <Icon className={`w-4 h-4 ${card.color}`} />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-0.5 truncate">{card.value}</p>
            <p className="text-xs text-gray-400">{card.subtitle}</p>
          </div>
        );
      })}
    </div>
  );
}
