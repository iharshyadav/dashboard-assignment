"use client";

import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";
import { TransactionTable } from "@/components/TransactionTable";
import { AddTransactionModal } from "@/components/AddTransactionModal";
import { useDashboard } from "@/context/DashboardContext";
import { useState } from "react";

export default function TransactionsPage() {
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
                <h1 className="text-3xl font-semibold tracking-tight">Transactions</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">
                  Manage and filter all of your financial transactions in one place.
                </p>
              </div>
              {role === 'Admin' && (
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-sm inline-flex items-center gap-2"
                >
                  + Add Transaction
                </button>
              )}
            </div>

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
