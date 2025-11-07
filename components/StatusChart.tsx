
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { IssueStatus } from '../types';

interface StatusChartProps {
  data: Record<IssueStatus, number>;
}

const COLORS: Record<IssueStatus, string> = {
  [IssueStatus.Pending]: '#FBBF24', // Amber 400
  [IssueStatus.InProgress]: '#3B82F6', // Blue 500
  [IssueStatus.Resolved]: '#10B981', // Emerald 500
};

const StatusChart: React.FC<StatusChartProps> = ({ data }) => {
  const chartData = Object.entries(data).map(([name, value]) => ({
    name: name as IssueStatus,
    value,
  }));

  if (chartData.length === 0) {
    return <p className="text-center text-gray-500 dark:text-gray-400">No data available to display chart.</p>;
  }

  return (
    <div style={{ width: '100%', height: 300 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
            nameKey="name"
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
          >
            {chartData.map((entry) => (
              <Cell key={`cell-${entry.name}`} fill={COLORS[entry.name]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StatusChart;
