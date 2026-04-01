"use client";

import React from 'react';
import { monthlyBalanceData, spendingByCategory } from '@/data/mockData';
import { useTheme } from './ThemeProvider';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';

export function DashboardCharts() {
  const { theme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const textColor = theme === 'dark' ? '#a1a1aa' : '#71717a';
  const gridColor = theme === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)';


  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl p-4 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl shadow-xl ring-1 ring-slate-950/5 dark:ring-white/10">
          <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">{label}</p>
          <p className="text-slate-900 dark:text-slate-50 font-bold text-lg flex items-center gap-1">
            <span className="text-slate-400 dark:text-slate-500 font-medium">$</span>
            {payload[0].value.toLocaleString()}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6">

      <div className="card flex flex-col">
        <div className="mb-6 flex justify-between items-center">
          <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">Balance Trend</h3>
          <div className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300">Last 30 Days</div>
        </div>
        <div className="flex-1 min-h-[300px] w-full mt-2" style={{ minWidth: 0 }}>
          {mounted && (
            <ResponsiveContainer width="100%" height={300} minWidth={0} minHeight={300}>
              <AreaChart data={monthlyBalanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke={textColor} fontSize={12} tickLine={false} axisLine={false} dy={10} minTickGap={30} />
                <YAxis stroke={textColor} fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                <CartesianGrid strokeDasharray="4 4" vertical={false} stroke={gridColor} />
                <RechartsTooltip content={<CustomTooltip />} cursor={{ stroke: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)', strokeWidth: 2, strokeDasharray: '4 4' }} />
                <Area type="monotone" dataKey="balance" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorBalance)" activeDot={{ r: 6, fill: '#3b82f6', stroke: theme === 'dark' ? '#18181b' : '#ffffff', strokeWidth: 3 }} />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>


      <div className="card flex flex-col">
        <div className="mb-2">
          <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-slate-50">Spending Breakdown</h3>
        </div>
        <div className="flex-1 min-h-[300px] w-full flex flex-col items-center justify-center p-2" style={{ minWidth: 0 }}>
          {mounted && (
            <ResponsiveContainer width="100%" height={300} minWidth={0} minHeight={300}>
              <PieChart>
                <Pie
                  data={spendingByCategory}
                  cx="50%"
                  cy="50%"
                  innerRadius={75}
                  outerRadius={95}
                  paddingAngle={8}
                  dataKey="value"
                  stroke="none"
                  cornerRadius={6}
                >
                  {spendingByCategory.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip content={<CustomTooltip />} />
                <Legend 
                  verticalAlign="bottom" 
                  height={36} 
                  iconType="circle"
                  wrapperStyle={{ color: textColor, fontSize: '13px', paddingTop: '20px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
