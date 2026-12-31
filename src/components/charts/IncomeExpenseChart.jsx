
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

// Income and expense comparison chart
const IncomeExpenseChart = ({ data }) => {
    return (
        <div className="chart-card">

            {/* Chart heading and description */}
            <div className="chart-header">
                <div>
                    <h3>Income vs Expenses</h3>
                    <p>Monthly financial comparison</p>
                </div>
            </div>


            {/* Responsive container adjusts chart according to available width */}
            <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">


                    {/* BarChart receives monthly financial data */}
                    <BarChart data={data}>

                        {/* Horizontal grid lines */}
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />

                        {/* Month names on horizontal axis */}
                        <XAxis dataKey="month" />

                        {/* Financial amounts on vertical axis */}
                        <YAxis />

                       {/* Show values when hovering over bars */}
                       <Tooltip /> 

                        {/* Identify income and expense bars */}
                        <Legend />

                        {/* Income bar */}
                        <Bar 
                        dataKey="income"
                        name="Income"
                        fill="#6c5dd3"
                        radius={[5, 5, 0, 0]}
                         />

                         {/* Expense bar */}
                         <Bar 
                         dataKey="expense"
                         name="Expense"
                         fill="e05260"
                         radius={[5, 5, 0, 0]}
                         />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default IncomeExpenseChart;