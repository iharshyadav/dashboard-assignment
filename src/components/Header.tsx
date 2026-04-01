"use client";

import React from 'react';
import { useTheme } from './ThemeProvider';
import { useDashboard, Role } from '@/context/DashboardContext';
import { Bell, Search, Moon, Sun, User, Menu } from 'lucide-react';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { role, setRole, searchQuery, setSearchQuery, setIsMobileMenuOpen } = useDashboard();

  return (
    <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 md:px-8 shrink-0 gap-4">
      <div className="flex items-center gap-3 flex-1 max-w-sm w-full">
        <button 
          className="md:hidden text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 p-2 rounded-lg -ml-2"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu size={20} />
        </button>
        <div className="relative flex items-center w-full">
          <Search className="absolute left-3 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="Search..."
            className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-lg h-9 pl-10 pr-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-slate-100"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-3 shrink-0">
        <button
          onClick={toggleTheme}
          className="w-9 h-9 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button className="relative w-9 h-9 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
          <Bell size={18} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
        </button>

        <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-2"></div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex flex-col items-end">
            <span className="text-sm font-bold text-slate-900 dark:text-slate-100">John Doe</span>
            <div className="relative mt-0.5">
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as Role)}
                className="text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-900/40 border border-blue-100 dark:border-blue-800 rounded-md pl-2 pr-6 py-0.5 cursor-pointer outline-none focus:ring-2 focus:ring-blue-500/50 appearance-none transition-colors hover:bg-blue-100 dark:hover:bg-blue-900/60"
              >
                <option value="Viewer">Viewer Role</option>
                <option value="Admin">Admin Role</option>
              </select>
              <svg className="absolute right-1.5 top-1.5 w-3 h-3 text-blue-600 dark:text-blue-400 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
          <button 
            className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-blue-400 text-white flex items-center justify-center shadow-sm relative transition-transform hover:scale-105 active:scale-95"
            onClick={() => setRole(role === 'Admin' ? 'Viewer' : 'Admin')}
            title={`Toggle Role (Current: ${role})`}
          >
            <User size={20} />
            <span className="md:hidden absolute -bottom-1 -right-1 bg-slate-900 text-white border-2 border-white dark:border-slate-800 text-[9px] font-bold px-1 rounded-sm tracking-tighter">
              {role === 'Admin' ? 'ADM' : 'VIEW'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
