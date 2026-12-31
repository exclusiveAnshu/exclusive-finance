import { Pie, PieChart, Cell } from "recharts";

const CategoryExpenseChart = ({data}) => {
    const COLORS = ['#6c5dd3', '#3b82f6', '#f59e0b', '#22a06b'];  // Different colors for each expense category
    return (
        <div className="category-chart-card">
            <div className="category-chart-header">
                <h3>Expense Breakdown</h3>
                <p>Expense by category</p>
            </div>
            <PieChart height={300} width={300}>
                {/* Pie chart will go here */}
                <Pie
                    data={data}
                    dataKey="amount"
                    nameKey="category"
                    innerRadius={60}
                    outerRadius={100}
                    >
                        
                    {data.map((item, index) => {
                        <Cell 
                        key={item.category}
                        fill={COLORS[index % COLORS.length]}
                        />
                    })}
                    </Pie>
            </PieChart>
        </div>
    );
}

export default CategoryExpenseChart;