export type TransactionStatus = "completed" | "pending" | "failed";
export type TransactionCategory = "Food" | "Transport" | "Utilities" | "Entertainment" | "Shopping" | "Salary" | "Other";

export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: TransactionCategory;
  amount: number;
  status: TransactionStatus;
}


export const mockTransactions: Transaction[] = [
  { id: "tx-001", date: "2026-04-01", description: "Tech Startup Inc.", category: "Salary", amount: 5200.00, status: "completed" },
  { id: "tx-002", date: "2026-04-01", description: "Starbucks Coffee", category: "Food", amount: -4.50, status: "completed" },
  { id: "tx-003", date: "2026-03-31", description: "Netflix Subscription", category: "Entertainment", amount: -15.99, status: "completed" },
  { id: "tx-004", date: "2026-03-30", description: "Electricity Bill", category: "Utilities", amount: -142.50, status: "completed" },
  { id: "tx-005", date: "2026-03-29", description: "Uber Ride", category: "Transport", amount: -24.00, status: "completed" },
  { id: "tx-006", date: "2026-03-28", description: "Grocery Store", category: "Food", amount: -185.30, status: "completed" },
  { id: "tx-007", date: "2026-03-27", description: "Amazon order", category: "Shopping", amount: -89.99, status: "completed" },
  { id: "tx-008", date: "2026-03-25", description: "Internet Service", category: "Utilities", amount: -75.00, status: "completed" },
  { id: "tx-009", date: "2026-03-24", description: "Movie Tickets", category: "Entertainment", amount: -45.00, status: "completed" },
  { id: "tx-010", date: "2026-03-22", description: "Gas Station", category: "Transport", amount: -40.00, status: "pending" },
  { id: "tx-011", date: "2026-03-20", description: "Restaurant Dinner", category: "Food", amount: -85.50, status: "completed" },
  { id: "tx-012", date: "2026-03-18", description: "New Laptop", category: "Shopping", amount: -1299.00, status: "completed" },
  { id: "tx-013", date: "2026-03-15", description: "Side Hustle Payment", category: "Salary", amount: 450.00, status: "completed" },
  { id: "tx-014", date: "2026-03-10", description: "Gym Membership", category: "Other", amount: -50.00, status: "completed" },
  { id: "tx-015", date: "2026-03-05", description: "Flight Tickets", category: "Transport", amount: -450.00, status: "failed" },
];

export const summaryMetrics = {
  totalBalance: 14500.50,
  balanceTrend: "+5.2%",
  monthlyIncome: 5650.00,
  incomeTrend: "+2.1%",
  monthlyExpenses: 2505.78,
  expenseTrend: "-1.5%"
};


export const monthlyBalanceData = [
  { day: "1 Mar", balance: 11000 },
  { day: "5 Mar", balance: 11500 },
  { day: "10 Mar", balance: 11400 },
  { day: "15 Mar", balance: 12000 },
  { day: "20 Mar", balance: 11800 },
  { day: "25 Mar", balance: 13500 },
  { day: "30 Mar", balance: 13200 },
  { day: "1 Apr", balance: 14500 },
];


export const spendingByCategory = [
  { name: "Food", value: 400, color: "#f87171" },
  { name: "Transport", value: 300, color: "#60a5fa" },
  { name: "Utilities", value: 250, color: "#fbbf24" },
  { name: "Entertainment", value: 150, color: "#a78bfa" },
  { name: "Shopping", value: 1400, color: "#34d399" },
];
