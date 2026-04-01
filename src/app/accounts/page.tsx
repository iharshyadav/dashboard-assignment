"use client";

import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";

export default function AccountsPage() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8 bg-slate-50 dark:bg-slate-950">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="mb-8">
              <h1 className="text-3xl font-semibold tracking-tight">Connected Accounts</h1>
              <p className="text-slate-500 dark:text-slate-400 mt-1">
                View and manage your connected bank accounts and wallets.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

              <div className="card bg-gradient-to-br from-slate-900 to-slate-800 text-white border-0 shadow-lg relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-blue-500/20 rounded-full blur-xl"></div>
                
                <div className="relative z-10">
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-semibold text-lg">Chase Checking</span>
                    <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2.5 py-1 rounded-full font-medium">Primary</span>
                  </div>
                  <div className="text-3xl font-bold mb-1">$12,450.00</div>
                  <div className="text-slate-400 text-sm font-mono tracking-widest">**** **** **** 4829</div>
                </div>
              </div>


              <div className="card bg-gradient-to-br from-blue-700 to-blue-900 border-0 shadow-lg relative overflow-hidden text-white">
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                
                <div className="relative z-10">
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-semibold text-lg">Amex Sapphire</span>
                    <span className="text-xs bg-white/20 text-white px-2.5 py-1 rounded-full font-medium">Credit</span>
                  </div>
                  <div className="text-3xl font-bold mb-1">$4,120.50</div>
                  <div className="text-blue-200 text-sm font-mono tracking-widest">**** ****** **1248</div>
                  <div className="mt-4 flex justify-between text-xs font-semibold">
                    <span className="text-blue-200">Limit</span>
                    <span>$10,000</span>
                  </div>
                  <div className="w-full bg-blue-950/50 rounded-full h-1.5 mt-1.5 overflow-hidden">
                    <div className="bg-white h-1.5 rounded-full" style={{ width: '41%' }}></div>
                  </div>
                </div>
              </div>
              

              <div className="card border-2 border-dashed border-slate-300 dark:border-slate-700 bg-transparent flex flex-col items-center justify-center p-8 text-center hover:border-blue-500 dark:hover:border-blue-500 hover:bg-blue-50/50 dark:hover:bg-blue-900/10 transition-colors cursor-pointer group min-h-[180px]">
                <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 flex items-center justify-center mb-3 transition-colors">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                </div>
                <h3 className="font-medium text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">Link New Account</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-[200px]">Securely connect another bank or credit card.</p>
              </div>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
