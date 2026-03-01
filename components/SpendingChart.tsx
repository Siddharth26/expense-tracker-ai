'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { ExpenseSummary, Category } from '@/lib/types';
import { formatCurrency, CATEGORY_COLORS } from '@/lib/utils';

interface Props {
  summary: ExpenseSummary;
}

const CustomBarTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-3">
        <p className="text-sm font-medium text-gray-700 mb-1">{label}</p>
        <p className="text-base font-bold text-indigo-600">{formatCurrency(payload[0].value)}</p>
      </div>
    );
  }
  return null;
};

const CustomPieTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-3">
        <p className="text-sm font-medium text-gray-700 mb-1">{payload[0].name}</p>
        <p className="text-base font-bold" style={{ color: payload[0].payload.fill }}>
          {formatCurrency(payload[0].value)}
        </p>
        <p className="text-xs text-gray-400">{payload[0].payload.percent}%</p>
      </div>
    );
  }
  return null;
};

export default function SpendingChart({ summary }: Props) {
  const totalCat = Object.values(summary.byCategory).reduce((a, b) => a + (b ?? 0), 0);

  const pieData = Object.entries(summary.byCategory)
    .filter(([, amt]) => (amt ?? 0) > 0)
    .map(([cat, amt]) => ({
      name: cat,
      value: amt ?? 0,
      fill: CATEGORY_COLORS[cat as Category],
      percent: totalCat > 0 ? Math.round(((amt ?? 0) / totalCat) * 100) : 0,
    }))
    .sort((a, b) => b.value - a.value);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {/* Monthly Bar Chart */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Monthly Spending</h3>
        {summary.byMonth.some((m) => m.amount > 0) ? (
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={summary.byMonth} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 12, fill: '#9CA3AF' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: '#9CA3AF' }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `$${v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v}`}
              />
              <Tooltip content={<CustomBarTooltip />} cursor={{ fill: '#EEF2FF' }} />
              <Bar dataKey="amount" fill="#6366F1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-[220px] flex items-center justify-center text-gray-400 text-sm">
            No data available
          </div>
        )}
      </div>

      {/* Category Pie Chart */}
      <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">Spending by Category</h3>
        {pieData.length > 0 ? (
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={index} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip content={<CustomPieTooltip />} />
              <Legend
                formatter={(value) => (
                  <span style={{ fontSize: 12, color: '#6B7280' }}>{value}</span>
                )}
                iconSize={10}
                iconType="circle"
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-[220px] flex items-center justify-center text-gray-400 text-sm">
            No data available
          </div>
        )}
      </div>
    </div>
  );
}
