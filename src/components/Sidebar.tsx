"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, ArrowRightLeft, WalletCards, Settings, LogOut, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useDashboard } from '@/context/DashboardContext';
import clsx from 'clsx';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', href: '/', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', href: '/transactions', icon: ArrowRightLeft },
  { id: 'accounts', label: 'Accounts', href: '/accounts', icon: WalletCards },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const { role, isMobileMenuOpen, setIsMobileMenuOpen } = useDashboard();

  return (
    <>
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
      <aside className={clsx(
        "bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col transition-all duration-300 z-50 fixed md:relative h-full",
        collapsed ? "w-20" : "w-64",
        isMobileMenuOpen ? "left-0" : "-left-64 md:left-0"
      )}>
        <div className="h-16 flex items-center justify-between md:justify-center border-b border-slate-200 dark:border-slate-800 px-4">
          <div className="flex items-center">
            <div className="bg-blue-600 text-white font-bold w-10 h-10 rounded-lg flex justify-center items-center shrink-0">
              FD
            </div>
            {!collapsed && <span className="ml-3 font-semibold text-lg whitespace-nowrap">FinanceApp</span>}
          </div>
          <button 
            className="md:hidden text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 p-2 rounded-lg"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 mt-2">
            {!collapsed ? 'Menu' : '•••'}
          </div>
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                title={collapsed ? item.label : undefined}
              className={clsx(
                "w-full flex items-center gap-3 p-3 rounded-lg font-medium transition-colors",
                isActive 
                  ? "bg-blue-50 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800",
                collapsed && "justify-center"
              )}
            >
              <item.icon size={20} className={isActive ? "text-blue-600 dark:text-blue-400" : ""} />
              {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-200 dark:border-slate-800 space-y-1">
          <button className={clsx("w-full flex items-center gap-3 p-3 rounded-lg text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors", collapsed && "justify-center")}>
            <Settings size={20} />
            {!collapsed && <span>Settings</span>}
          </button>
          <button className={clsx("w-full flex items-center gap-3 p-3 rounded-lg text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 transition-colors", collapsed && "justify-center")}>
            <LogOut size={20} />
            {!collapsed && <span>Logout</span>}
          </button>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={clsx("hidden md:flex w-full items-center gap-3 p-3 mt-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-500 dark:hover:bg-slate-800 transition-colors", collapsed && "justify-center")}
          >
            {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
