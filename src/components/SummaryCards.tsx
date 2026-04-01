"use client";

import React from 'react';
import { summaryMetrics } from '@/data/mockData';
import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export function SummaryCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

      <div className="card flex flex-col gap-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Balance</h3>
            <div className="text-3xl font-bold mt-1 text-slate-900 dark:text-white">
              ${summaryMetrics.totalBalance.toLocaleString()}
            </div>
          </div>
          <div className="w-12 h-12 rounded-full flex items-center justify-center bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400">
            <Wallet size={20} />
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-sm">
          <span className="flex items-center text-emerald-600 dark:text-emerald-400 font-medium">
            <TrendingUp size={16} className="mr-0.5" />
            {summaryMetrics.balanceTrend}
          </span>
          <span className="text-slate-500 dark:text-slate-400">vs last month</span>
        </div>
      </div>


      <div className="card flex flex-col gap-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">Monthly Income</h3>
            <div className="text-3xl font-bold mt-1 text-slate-900 dark:text-white">
              ${summaryMetrics.monthlyIncome.toLocaleString()}
            </div>
          </div>
          <div className="w-12 h-12 rounded-full flex items-center justify-center bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400">
            <ArrowUpRight size={22} />
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-sm">
          <span className="flex items-center text-emerald-600 dark:text-emerald-400 font-medium">
            <TrendingUp size={16} className="mr-0.5" />
            {summaryMetrics.incomeTrend}
          </span>
          <span className="text-slate-500 dark:text-slate-400">vs last month</span>
        </div>
      </div>


      <div className="card flex flex-col gap-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">Monthly Expenses</h3>
            <div className="text-3xl font-bold mt-1 text-slate-900 dark:text-white">
              ${summaryMetrics.monthlyExpenses.toLocaleString()}
            </div>
          </div>
          <div className="w-12 h-12 rounded-full flex items-center justify-center bg-red-100 text-red-600 dark:bg-red-900/50 dark:text-red-400">
            <ArrowDownRight size={22} />
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-sm">
          <span className="flex items-center text-red-600 dark:text-red-400 font-medium">
            <TrendingDown size={16} className="mr-0.5" />
            {summaryMetrics.expenseTrend}
          </span>
          <span className="text-slate-500 dark:text-slate-400">vs last month</span>
        </div>
      </div>
    </div>
  );
}
