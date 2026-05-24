import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import './ExpenseChart.css';

const ExpenseChart = ({ transactions }) => {
  const chartData = useMemo(() => {
    const expensesByCategory = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, transaction) => {
        const amount = parseFloat(transaction.amount);
        acc[transaction.category] = (acc[transaction.category] || 0) + amount;
        return acc;
      }, {});

    const totalExpenses = Object.values(expensesByCategory).reduce((a, b) => a + b, 0);

    return Object.entries(expensesByCategory).map(([category, amount]) => ({
      name: category,
      value: amount,
      percentage: ((amount / totalExpenses) * 100).toFixed(1),
    }));
  }, [transactions]);

  const [chartType, setChartType] = React.useState('pie');

  const COLORS = ['#4facfe', '#43e97b', '#fbc2eb', '#fa709a', '#fee140', '#667eea', '#764ba2'];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{payload[0].name}</p>
          <p className="tooltip-value">₹{payload[0].value.toLocaleString('en-IN')}</p>
          <p className="tooltip-percent">{payload[0].payload.percentage}%</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="expense-chart glass-card">
      <div className="chart-header">
        <h2 className="chart-title">Spending Analytics</h2>
        <div className="chart-toggles">
          <button 
            className={`chart-toggle ${chartType === 'pie' ? 'active' : ''}`}
            onClick={() => setChartType('pie')}
          >
            Pie
          </button>
          <button 
            className={`chart-toggle ${chartType === 'bar' ? 'active' : ''}`}
            onClick={() => setChartType('bar')}
          >
            Bar
          </button>
        </div>
      </div>

      {chartData.length === 0 ? (
        <div className="chart-empty">
          <div className="empty-chart-icon">📊</div>
          <p>No expense data yet</p>
          <p className="empty-sub">Add expenses to see insights</p>
        </div>
      ) : (
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={320}>
            {chartType === 'pie' ? (
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={3}
                  dataKey="value"
                  animationBegin={0}
                  animationDuration={1000}
                  animationEasing="ease-out"
                >
                  {chartData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={COLORS[index % COLORS.length]}
                      stroke="none"
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  content={({ payload }) => (
                    <div className="custom-legend">
                      {payload.map((entry, index) => (
                        <div key={index} className="legend-item">
                          <div className="legend-dot" style={{ backgroundColor: entry.color }} />
                          <span className="legend-name">{entry.value}</span>
                          <span className="legend-percent">
                            {chartData.find(d => d.name === entry.value)?.percentage}%
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                />
              </PieChart>
            ) : (
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="value" fill="url(#colorGradient)" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
                <defs>
                  <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={COLORS[0]} stopOpacity={0.8}/>
                    <stop offset="100%" stopColor={COLORS[1]} stopOpacity={0.3}/>
                  </linearGradient>
                </defs>
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default ExpenseChart;