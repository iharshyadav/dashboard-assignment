"use client";

import React, { createContext, useContext, useReducer, useMemo, useEffect } from 'react';
import { Transaction, mockTransactions } from '@/data/mockData';

export type Role = 'Viewer' | 'Admin';

interface DashboardState {
  role: Role;
  searchQuery: string;
  categoryFilter: string;
  sortColumn: keyof Transaction | null;
  sortDirection: 'asc' | 'desc';
  transactions: Transaction[];
  isMobileMenuOpen: boolean;
}

type Action =
  | { type: 'SET_ROLE'; payload: Role }
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'SET_CATEGORY_FILTER'; payload: string }
  | { type: 'SET_SORT'; payload: { column: keyof Transaction; direction: 'asc' | 'desc' } }
  | { type: 'ADD_TRANSACTION'; payload: Transaction }
  | { type: 'SET_TRANSACTIONS'; payload: Transaction[] }
  | { type: 'SET_MOBILE_MENU_OPEN'; payload: boolean };

const initialState: DashboardState = {
  role: 'Viewer',
  searchQuery: '',
  categoryFilter: 'All',
  sortColumn: 'date',
  sortDirection: 'desc',
  transactions: mockTransactions,
  isMobileMenuOpen: false,
};

function dashboardReducer(state: DashboardState, action: Action): DashboardState {
  switch (action.type) {
    case 'SET_ROLE':
      return { ...state, role: action.payload };
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };
    case 'SET_CATEGORY_FILTER':
      return { ...state, categoryFilter: action.payload };
    case 'SET_SORT':
      return { ...state, sortColumn: action.payload.column, sortDirection: action.payload.direction };
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [action.payload, ...state.transactions] };
    case 'SET_TRANSACTIONS':
      return { ...state, transactions: action.payload };
    case 'SET_MOBILE_MENU_OPEN':
      return { ...state, isMobileMenuOpen: action.payload };
    default:
      return state;
  }
}

interface DashboardContextType extends DashboardState {
  setRole: (role: Role) => void;
  setSearchQuery: (query: string) => void;
  setCategoryFilter: (category: string) => void;
  setSort: (column: keyof Transaction, direction: 'asc' | 'desc') => void;
  addTransaction: (transaction: Omit<Transaction, 'id' | 'date'>) => void;
  setIsMobileMenuOpen: (isOpen: boolean) => void;
  filteredAndSortedTransactions: Transaction[];
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(dashboardReducer, initialState);


  useEffect(() => {
    try {
      const stored = localStorage.getItem('finance_transactions');
      if (stored) {
        dispatch({ type: 'SET_TRANSACTIONS', payload: JSON.parse(stored) });
      }
    } catch (e) {
      console.error("Failed to load transactions", e);
    }
  }, []);


  useEffect(() => {
    if (state.transactions !== initialState.transactions) {
      localStorage.setItem('finance_transactions', JSON.stringify(state.transactions));
    }
  }, [state.transactions]);


  const filteredAndSortedTransactions = useMemo(() => {
    let result = [...state.transactions];


    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      result = result.filter((tx) => 
        tx.description.toLowerCase().includes(q) || 
        tx.category.toLowerCase().includes(q)
      );
    }


    if (state.categoryFilter !== 'All') {
      result = result.filter((tx) => tx.category === state.categoryFilter);
    }


    if (state.sortColumn) {
      result.sort((a, b) => {
        const valA = a[state.sortColumn!];
        const valB = b[state.sortColumn!];

        if (valA < valB) return state.sortDirection === 'asc' ? -1 : 1;
        if (valA > valB) return state.sortDirection === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [state.transactions, state.searchQuery, state.categoryFilter, state.sortColumn, state.sortDirection]);

  const value = {
    ...state,
    filteredAndSortedTransactions,
    setRole: (role: Role) => dispatch({ type: 'SET_ROLE', payload: role }),
    setSearchQuery: (query: string) => dispatch({ type: 'SET_SEARCH_QUERY', payload: query }),
    setCategoryFilter: (category: string) => dispatch({ type: 'SET_CATEGORY_FILTER', payload: category }),
    setSort: (column: keyof Transaction, direction: 'asc' | 'desc') => dispatch({ type: 'SET_SORT', payload: { column, direction } }),
    setIsMobileMenuOpen: (isOpen: boolean) => dispatch({ type: 'SET_MOBILE_MENU_OPEN', payload: isOpen }),
    addTransaction: (tx: Omit<Transaction, 'id' | 'date'>) => {
      const newTx: Transaction = {
        ...tx,
        id: Math.random().toString(36).substring(2, 11),
        date: new Date().toISOString().split('T')[0],
      };
      dispatch({ type: 'ADD_TRANSACTION', payload: newTx });
    },
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (context === undefined) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
}
