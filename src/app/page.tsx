"use client";

import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { SummaryCards } from "@/components/SummaryCards";
import { DashboardCharts } from "@/components/DashboardCharts";
import { TransactionTable } from "@/components/TransactionTable";
import { AddTransactionModal } from "@/components/AddTransactionModal";
import { useDashboard } from "@/context/DashboardContext";
import { useState } from "react";

export default function Home() {
  const { role } = useDashboard();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8 bg-slate-50 dark:bg-slate-950">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex flex-col md:flex-row justify-between md:items-end gap-4">
              <div>
                <h1 className="text-3xl font-semibold tracking-tight">Dashboard Overview</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">
                  Track your finances, explore transactions, and understand spending patterns.
                </p>
              </div>
              {role === 'Admin' && (
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm"
                >
                  + Add Transaction
                </button>
              )}
            </div>

            <SummaryCards />
            
            <DashboardCharts />


            {role === 'Admin' && (
              <div className="card bg-blue-50/50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-800 flex items-start gap-4">
                <div className="bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400 p-3 rounded-lg">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 dark:text-slate-100">Financial Insight</h3>
                  <p className="text-slate-600 dark:text-slate-400 mt-1 text-sm">
                    Based on recent data, your highest spending category this month is <strong className="font-medium text-slate-900 dark:text-slate-200">Shopping</strong>. Consider reviewing subscriptions or reducing non-essential expenses in this area to optimize your savings rate.
                  </p>
                </div>
              </div>
            )}

            <TransactionTable />
          </div>
        </main>
      </div>

      <AddTransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}
