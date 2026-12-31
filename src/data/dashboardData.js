
/* Sample financial data for our dashboard */
export const dashboardData = {
  balance: 25000,
  income: 45000,
  expenses: 20000,
  savings: 25000,

  /* Monthly income and expense data for analytics chart */
  monthlyData: [
    { month: 'Jan', income: 35000, expenses: 18000 },
    { month: 'Feb', income: 42000, expenses: 22000 },
    { month: 'Mar', income: 38000, expenses: 19000 },
    { month: 'Apr', income: 50000, expenses: 25000 },
    { month: 'May', income: 46000, expenses: 21000 },
    { month: 'Jun', income: 55000, expenses: 28000 },
  ],

  
    /* Recent income and expense transactions */
recentTransactions: [
  {
    id: 1,
    title: 'Salary',
    category: 'Income',
    date: '2026-12-28',
    amount: 45000,
    type: 'income',
  },
  {
    id: 2,
    title: 'Groceries',
    category: 'Food',
    date: '2026-12-27',
    amount: 2500,
    type: 'expense',
  },
  {
    id: 3,
    title: 'Electricity Bill',
    category: 'Bills',
    date: '2026-12-25',
    amount: 1800,
    type: 'expense',
  },
  {
    id: 4,
    title: 'Freelance Work',
    category: 'Income',
    date: '2026-12-23',
    amount: 8000,
    type: 'income',
  },
],


/* Category-wise expense data for Donut Chart */
categoryData: [
  {
    category: 'Food',
    amount: 4000,
  },
  {
    category: 'Shopping',
    amount: 3000,
  },
  {
    category: 'Bills',
    amount: 2000,
  },
  {
    category: 'Transport',
    amount: 2000,
  },
],
};