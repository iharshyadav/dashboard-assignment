"use client";

import React, { useState } from 'react';
import { useDashboard } from '@/context/DashboardContext';
import { ChevronDown, ChevronUp, Filter, Receipt, Navigation, Zap, Film, ShoppingBag, Briefcase, HelpCircle, Download } from 'lucide-react';
import { TransactionCategory } from '@/data/mockData';
import clsx from 'clsx';


const categoryStyles: Record<string, { icon: React.ElementType, color: string, bg: string }> = {
  'Food': { icon: Receipt, color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-500/10' },
  'Transport': { icon: Navigation, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-500/10' },
  'Utilities': { icon: Zap, color: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-500/10' },
  'Entertainment': { icon: Film, color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-500/10' },
  'Shopping': { icon: ShoppingBag, color: 'text-pink-600 dark:text-pink-400', bg: 'bg-pink-500/10' },
  'Salary': { icon: Briefcase, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-500/10' },
  'Other': { icon: HelpCircle, color: 'text-slate-600 dark:text-slate-400', bg: 'bg-slate-500/10' },
};

export function TransactionTable() {
  const { 
    filteredAndSortedTransactions, 
    sortColumn, 
    sortDirection, 
    setSort,
    categoryFilter,
    setCategoryFilter,
    role
  } = useDashboard();

  const handleSort = (column: any) => {
    if (sortColumn === column) {
      setSort(column, sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSort(column, 'desc');
    }
  };

  const categories: (TransactionCategory | 'All')[] = ['All', 'Food', 'Transport', 'Utilities', 'Entertainment', 'Shopping', 'Salary', 'Other'];

  const exportToCSV = () => {
    if (filteredAndSortedTransactions.length === 0) return;
    
    const headers = ['ID', 'Date', 'Description', 'Category', 'Amount', 'Status'];
    const csvRows = [
      headers.join(','),
      ...filteredAndSortedTransactions.map(tx => [
        tx.id,
        tx.date,
        `"${tx.description.replace(/"/g, '""')}"`,
        tx.category,
        tx.amount,
        tx.status
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvRows], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `transactions_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="card flex flex-col pt-6 pb-2">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50">Recent Transactions</h3>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={exportToCSV}
            className="flex items-center gap-2 px-3 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-sm font-semibold transition-colors"
          >
            <Download size={16} />
            <span className="hidden sm:inline">Export</span>
          </button>

          <div className="relative group">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="appearance-none cursor-pointer bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 py-2.5 pl-4 pr-10 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 hover:border-blue-500/50 transition-all duration-300 group-hover:bg-white dark:group-hover:bg-slate-800 text-sm font-semibold"
            >
              {categories.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <Filter size={14} className="absolute right-3.5 top-[13px] text-slate-400 group-hover:text-blue-500 transition-colors pointer-events-none" />
          </div>
        </div>
      </div>

      <div className="overflow-x-auto -mx-6 xl:-mx-8 px-6 xl:px-8">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200/80 dark:border-slate-800">
              <th 
                className="py-4 px-2 font-semibold text-xs tracking-wider uppercase text-slate-500 dark:text-slate-400 cursor-pointer hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
                onClick={() => handleSort('date')}
              >
                <div className="flex items-center gap-2">
                  Date
                  {sortColumn === 'date' && (sortDirection === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />)}
                </div>
              </th>
              <th className="py-4 px-4 font-semibold text-xs tracking-wider uppercase text-slate-500 dark:text-slate-400">Description</th>
              <th className="py-4 px-4 font-semibold text-xs tracking-wider uppercase text-slate-500 dark:text-slate-400">Category</th>
              <th 
                className="py-4 px-4 font-semibold text-xs tracking-wider uppercase text-slate-500 dark:text-slate-400 cursor-pointer hover:text-slate-900 dark:hover:text-slate-200 transition-colors text-right"
                onClick={() => handleSort('amount')}
              >
                <div className="flex items-center justify-end gap-2">
                  Amount
                  {sortColumn === 'amount' && (sortDirection === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />)}
                </div>
              </th>
              <th className="py-4 px-2 font-semibold text-xs tracking-wider uppercase text-slate-500 dark:text-slate-400 text-center">Status</th>
              {role === 'Admin' && <th className="py-4 px-4 font-semibold text-xs tracking-wider uppercase text-slate-500 dark:text-slate-400 text-right">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedTransactions.length > 0 ? (
              filteredAndSortedTransactions.map((tx) => {
                const style = categoryStyles[tx.category] || categoryStyles['Other'];
                const Icon = style.icon;
                
                return (
                  <tr key={tx.id} className="group border-b border-slate-100 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors cursor-pointer">
                    <td className="py-4 px-2 text-slate-500 dark:text-slate-400 text-sm whitespace-nowrap">{tx.date}</td>
                    <td className="py-4 px-4 text-slate-900 dark:text-slate-100 font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{tx.description}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <div className={clsx("w-6 h-6 rounded-md flex items-center justify-center", style.bg, style.color)}>
                          <Icon size={12} />
                        </div>
                        <span className="text-sm font-medium text-slate-600 dark:text-slate-300">
                          {tx.category}
                        </span>
                      </div>
                    </td>
                    <td className={clsx(
                      "py-4 px-4 font-bold text-right whitespace-nowrap",
                      tx.amount > 0 ? "text-emerald-500" : "text-slate-900 dark:text-slate-50"
                    )}>
                      {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                    </td>
                    <td className="py-4 px-2 text-center">
                      <div className="flex justify-center">
                        <span className={clsx(
                          "inline-flex items-center justify-center px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border",
                          tx.status === 'completed' && "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
                          tx.status === 'pending' && "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 border-yellow-500/20",
                          tx.status === 'failed' && "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20"
                        )}>
                          {tx.status}
                        </span>
                      </div>
                    </td>
                    {role === 'Admin' && (
                      <td className="py-4 px-4 text-right">
                        <button className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors bg-blue-50 dark:bg-blue-900/20 px-3 py-1.5 rounded-lg border border-transparent hover:border-blue-200 dark:hover:border-blue-800">
                          Edit
                        </button>
                      </td>
                    )}
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={role === 'Admin' ? 6 : 5} className="py-12 text-center text-slate-500 dark:text-slate-400 bg-slate-50/50 dark:bg-slate-800/20 rounded-xl mt-4">
                  No transactions found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
