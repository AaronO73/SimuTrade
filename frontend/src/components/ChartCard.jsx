import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

const ChartCard = ({ data }) => (
  <div className="gradient-card p-6 h-72">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h3 className="text-lg font-semibold text-white">Portfolio Value</h3>
        <p className="text-xs text-slate-400">Last 7 days</p>
      </div>
      <span className="text-sm text-emerald-300">Real-time refresh</span>
    </div>
    <ResponsiveContainer width="100%" height="80%">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
        <XAxis dataKey="day" stroke="#94a3b8" />
        <YAxis stroke="#94a3b8" />
        <Tooltip
          contentStyle={{ background: "#0f172a", border: "1px solid #334155" }}
          labelStyle={{ color: "#e2e8f0" }}
        />
        <Line type="monotone" dataKey="value" stroke="#22d3ee" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

export default ChartCard;
