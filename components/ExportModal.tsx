'use client';

import { useState, useMemo, useEffect } from 'react';
import { format } from 'date-fns';
import { X, FileText, Braces, Printer, Loader2 } from 'lucide-react';
import { Expense, Category, CATEGORIES } from '@/lib/types';
import {
  exportToCSVNamed,
  exportToJSON,
  exportToPDF,
  formatCurrency,
  formatDate,
  CATEGORY_ICONS,
} from '@/lib/utils';
import { useToast } from '@/components/Toast';

interface Props {
  isOpen: boolean;
  expenses: Expense[];
  onClose: () => void;
}

type ExportFormat = 'csv' | 'json' | 'pdf';

const FORMAT_OPTIONS: { id: ExportFormat; label: string; desc: string; icon: React.ReactNode }[] = [
  { id: 'csv', label: 'CSV', desc: 'Spreadsheet-ready', icon: <FileText className="w-5 h-5" /> },
  { id: 'json', label: 'JSON', desc: 'For developers', icon: <Braces className="w-5 h-5" /> },
  { id: 'pdf', label: 'PDF', desc: 'Printable report', icon: <Printer className="w-5 h-5" /> },
];

export default function ExportModal({ isOpen, expenses, onClose }: Props) {
  const { showToast } = useToast();

  const [exportFormat, setExportFormat] = useState<ExportFormat>('csv');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [selectedCats, setSelectedCats] = useState<Set<Category>>(new Set(CATEGORIES));
  const [filename, setFilename] = useState(`expenses-${format(new Date(), 'yyyy-MM-dd')}`);
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const filtered = useMemo(
    () =>
      expenses.filter((e) => {
        if (startDate && e.date < startDate) return false;
        if (endDate && e.date > endDate) return false;
        return selectedCats.has(e.category);
      }),
    [expenses, startDate, endDate, selectedCats]
  );

  const totalAmount = filtered.reduce((s, e) => s + e.amount, 0);
  const previewRows = filtered.slice(0, 5);
  const dateError = !!(endDate && startDate && endDate < startDate);
  const canExport = filtered.length > 0 && !dateError && !isExporting;

  const ext = exportFormat === 'csv' ? '.csv' : exportFormat === 'json' ? '.json' : '.pdf';

  function toggleAllCategories() {
    setSelectedCats((prev) =>
      prev.size === CATEGORIES.length ? new Set() : new Set(CATEGORIES)
    );
  }

  function toggleCategory(cat: Category) {
    setSelectedCats((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) {
        next.delete(cat);
      } else {
        next.add(cat);
      }
      return next;
    });
  }

  async function handleExport() {
    if (!canExport) return;
    setIsExporting(true);
    await new Promise((r) => setTimeout(r, 80));
    const safe = filename.replace(/[/\\?%*:|"<>]/g, '-').trim() || 'expenses';
    try {
      if (exportFormat === 'csv') {
        exportToCSVNamed(filtered, safe);
        showToast(`Exported ${filtered.length} records as CSV`, 'success');
      } else if (exportFormat === 'json') {
        exportToJSON(filtered, safe);
        showToast(`Exported ${filtered.length} records as JSON`, 'success');
      } else {
        const ok = exportToPDF(filtered, safe, {
          total: totalAmount,
          count: filtered.length,
          startDate,
          endDate,
        });
        if (!ok) {
          showToast('Allow pop-ups to export PDF', 'error');
          return;
        }
        showToast('PDF ready — save from the print dialog', 'success');
      }
      onClose();
    } finally {
      setIsExporting(false);
    }
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto et-modal-in">
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Export Data</h2>
              <p className="text-sm text-gray-500 mt-0.5">Choose format, filters, and filename</p>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Format selector */}
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">
              Format
            </label>
            <div className="grid grid-cols-3 gap-3">
              {FORMAT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setExportFormat(opt.id)}
                  className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 text-sm font-medium transition-colors ${
                    exportFormat === opt.id
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                      : 'border-gray-200 bg-gray-50 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  {opt.icon}
                  <span>{opt.label}</span>
                  <span
                    className={`text-xs font-normal ${
                      exportFormat === opt.id ? 'text-indigo-500' : 'text-gray-400'
                    }`}
                  >
                    {opt.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Date range */}
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">
              Date Range
            </label>
            <div className="flex gap-3">
              <div className="flex-1">
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400"
                  placeholder="Start date"
                />
              </div>
              <div className="flex-1">
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400"
                  placeholder="End date"
                />
              </div>
            </div>
            {dateError && (
              <p className="text-xs text-red-500 mt-1.5">End date must be after start date</p>
            )}
          </div>

          {/* Categories */}
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">
              Categories
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={toggleAllCategories}
                className={`px-3 py-1.5 rounded-lg border text-sm font-medium transition-colors ${
                  selectedCats.size === CATEGORIES.length
                    ? 'bg-indigo-50 border-indigo-400 text-indigo-700'
                    : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                }`}
              >
                All
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => toggleCategory(cat)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium transition-colors ${
                    selectedCats.has(cat)
                      ? 'bg-indigo-50 border-indigo-400 text-indigo-700'
                      : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  <span>{CATEGORY_ICONS[cat]}</span>
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Filename */}
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">
              Filename
            </label>
            <div className="flex">
              <input
                type="text"
                value={filename}
                onChange={(e) => setFilename(e.target.value)}
                maxLength={80}
                className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 rounded-r-none"
              />
              <span className="px-3 py-2 text-sm text-gray-500 bg-gray-100 border border-l-0 border-gray-200 rounded-r-lg">
                {ext}
              </span>
            </div>
          </div>

          {/* Preview table */}
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">
              Preview
            </label>
            <div className="rounded-xl border border-gray-100 overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    {['Date', 'Category', 'Description', 'Amount'].map((h) => (
                      <th
                        key={h}
                        className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-gray-500 text-left ${
                          h === 'Amount' ? 'text-right' : ''
                        }`}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-4 py-6 text-center text-sm text-gray-400 italic"
                      >
                        No matching expenses
                      </td>
                    </tr>
                  ) : (
                    previewRows.map((e) => (
                      <tr key={e.id} className="hover:bg-gray-50">
                        <td className="px-4 py-2.5 text-gray-600 whitespace-nowrap">
                          {formatDate(e.date)}
                        </td>
                        <td className="px-4 py-2.5 text-gray-600">{e.category}</td>
                        <td className="px-4 py-2.5 text-gray-700 max-w-[200px] truncate">
                          {e.description}
                        </td>
                        <td className="px-4 py-2.5 text-gray-900 font-semibold text-right tabular-nums">
                          {formatCurrency(e.amount)}
                        </td>
                      </tr>
                    ))
                  )}
                  {filtered.length > 5 && (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-4 py-2 text-center text-xs text-gray-400"
                      >
                        … and {filtered.length - 5} more records
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Summary bar */}
          <div className="flex justify-between text-sm border-t border-gray-100 pt-4">
            <span
              className={filtered.length === 0 ? 'text-amber-600 font-medium' : 'text-gray-500'}
            >
              {filtered.length === 0
                ? 'No records match the current filters'
                : `${filtered.length} record${filtered.length === 1 ? '' : 's'} selected`}
            </span>
            <span className="font-semibold text-gray-900 tabular-nums">
              {formatCurrency(totalAmount)}
            </span>
          </div>

          {/* Footer actions */}
          <div className="flex justify-end gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleExport}
              disabled={!canExport}
              className={`inline-flex items-center gap-2 px-5 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg transition-colors ${
                canExport ? 'hover:bg-indigo-700' : 'opacity-50 cursor-not-allowed'
              }`}
            >
              {isExporting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : null}
              Export {filtered.length} Record{filtered.length === 1 ? '' : 's'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
