import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Dummy data (replace later with Firebase data)
const data = [
  { name: "Week 1", spending: 1200 },
  { name: "Week 2", spending: 900 },
  { name: "Week 3", spending: 1500 },
  { name: "Week 4", spending: 1100 },
];

export default function SpendingAnalytics() {
  return (
    <div className="p-4 space-y-6">
      
      {/* Title */}
      <h2 className="text-xl font-semibold">Spending Analytics</h2>

      {/* Chart Container */}
      <div className="bg-white p-4 rounded-lg shadow border">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="spending" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Insights */}
      <div className="bg-green-100 border border-green-300 p-4 rounded-lg">
        <p className="font-semibold text-green-700">
          Insight:
        </p>
        <p className="text-sm">
          You spent more in Week 3. Consider optimizing grocery split strategy.
        </p>
      </div>

    </div>
  );
}