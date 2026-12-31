import IncomeExpenseChart from '../components/charts/IncomeExpenseChart';
import CategoryExpenseChart from '../components/charts/CategoryExpenseChart';
// Import icons for the summary cards

import {
    Wallet,
    TrendingUp,
    TrendingDown,
    PiggyBank,
} from 'lucide-react';

// Import dashboard data service
import { getDashboardData } from '../services/dashboardService';

// Import reusable summary card component
import SummaryCard from '../components/cards/SummaryCard';
import RecentTransactions from '../components/transactions/RecentTransactions';


const Dashboard = () => {
    // Get financial data from the service
    const data = getDashboardData();


  return (
    <section className='dashboard-page'>
        
        {/* Dashboard heading */}
        <div className='dashboard-heading'>
            <div>
                <h2>Overview</h2>
                <p>Monitor your income, expenses and financial activity.</p>
            </div>
        </div>

        {/* Financial summary cards */}
        <div className='summary-cards'>


            <SummaryCard
            title="Total Balance"
            amount={data.balance}
            icon={<Wallet size={20} />}
            color="#eeeaff"
            description="Available balance"
            />

            <SummaryCard 
            title="Total Income"
            amount={data.income}
            icon={<TrendingUp size={20} />}
            color="#e6f7ef"
            description="Total money earned"
            />

            <SummaryCard 
            title="Total Expenses"
            amount={data.expenses}
            icon={<TrendingDown size={20} />}
            color="#ffecee"
            description="Total money spent"
            />

            <SummaryCard 
            title="Total Saving"
            amount={data.savings}
            icon={<PiggyBank size={20} />}
            color="#fff4dc"
            description="Income minus expenses"
            />
        </div>

        {/* Analytics and transaction section */}
        <div className="dashboard-analytics">

            {/* Monthly income and expense chart */}
            <IncomeExpenseChart data={data.monthlyData}/>

            {/* Recent transactions */}
            <RecentTransactions transactions={data.recentTransactions}/>
        </div>
        
        {/* Display expense breakdown by category */}
        <CategoryExpenseChart data={data.categoryData}/>
    </section>
  )
}

export default Dashboard
