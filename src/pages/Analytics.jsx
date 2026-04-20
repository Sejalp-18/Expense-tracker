import React from 'react';

//ResponsiveContainer: Ensures the chart shrinks or grows to fit the screen.
//Tooltip: That little box that pops up when you hover over a slice.
//Legend: The list at the bottom explaining what each color means (e.g., Blue = Food).
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { useTransactions } from '../hooks/useTransactions';

const Analytics = () => {
  const { transactions } = useTransactions();


const chartData = transactions
  .filter(t => t.type === 'expense') // 1. Ignore income, keep only expenses.
  .reduce((acc, curr) => {
    const found = acc.find(item => item.name === curr.category);
    if (found) {
      found.value += Number(curr.amount); // 2. If category exists, add the money to it.
    } else {
      acc.push({ name: curr.category, value: Number(curr.amount) }); // 3. If new, create it.
    }
    return acc;
  }, []);

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  return (
    <div style={{ padding: '20px', background: 'white', borderRadius: '12px', marginTop: '20px' }}>
      <h2 style={{ textAlign: 'center' }}>Expense Breakdown</h2>
      
      <div style={{ width: '100%', height: '400px' }}>
        {chartData.length > 0 ? (
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={chartData}
                innerRadius={50}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip /> 
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div style={{ textAlign: 'center', paddingTop: '100px', color: '#888' }}>
            <p>No expense data found.</p>
            <p>Add some expenses to see your analytics!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Analytics;