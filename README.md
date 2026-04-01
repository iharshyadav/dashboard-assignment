# Zorvyn Finance Dashboard

https://github.com/user-attachments/assets/b03e0331-436d-4108-ac08-98682e5fe364

A clean, interactive, and responsive finance dashboard interface built to evaluate frontend development skills. It focuses on well-structured components, data management on the frontend, and a premium user experience.


## Features

### 1. Dashboard Overview
- **Summary Cards**: At-a-glance view of Total Balance, Monthly Income, and Monthly Expenses.
- **Visualizations**: 
  - **Balance Trend**: Time-based area chart showing account balance over time.
  - **Spending Breakdown**: Categorical pie chart showing distribution of expenses.

### 2. Transactions Section
- **Comprehensive List**: View all transactions with details like Date, Description, Amount, Category, and Status.
- **Interactive Controls**:
  - Filter transactions by Category.
  - Sort transactions by Date or Amount.
  - Search transactions by Description.

### 3. Basic Role-Based UI (RBAC Simulation)
- The header includes a user dropdown to switch between **Admin** and **Viewer** roles.
- **Viewer**: Read-only access to the dashboard.
- **Admin**: Can view insights, add new transactions via an interactive modal, and access more detailed administrative views.

### 4. Insights Section
- Contextual insights appear dynamically (e.g., notifying Admins about the highest spending category like 'Shopping' to help optimize savings).

### 5. State Management & Persistence
- **React Context API**: Centralized state management for transactions, current filters, user roles, and dashboard data.
- **Local Storage**: Data persistence guarantees that your transactions, dark mode preferences, and UI states survive browser reloads.

### 6. Optional Enhancements Completed
- **Dark Mode**: Fully functional theme toggler with a FOUC (Flash of Unstyled Content) free experience.
- **CSV Export**: Instantly generate and download a `.csv` file of your current transaction data via native Browser APIs.
- **Multi-Page Architecture**: Implemented native Next.js routing for dedicated `/transactions` and `/accounts` pages.
- **Smooth Animations**: Tailored interface transitions and modal entry/exit logic.

## Technical Approach & Setup

This project was built using **Next.js (App Router)** and **Tailwind CSS v4** for rapid, scalable component styling. It is entirely frontend-driven with mock data used for demonstration purposes. 

### Prerequisites
- Node.js (v18+)
- `pnpm` (or `npm`/`yarn`)

### Installation & Running Locally

1. **Clone the repository / Navigate to the directory**
   ```bash
   cd finance-dashboard
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Run the development server**
   ```bash
   pnpm run dev
   ```

4. **View the Application**
   Open [http://localhost:3000](http://localhost:3000) in your browser to interact with the dashboard.
