import React from "react";

const leaderboard = [
  { name: "Ava", score: 12450, badge: "Momentum Master" },
  { name: "Leo", score: 11320, badge: "Risk Tamer" },
  { name: "Riya", score: 10980, badge: "Crypto Explorer" }
];

const Leaderboard = () => (
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <div className="gradient-card p-6 lg:col-span-2">
      <h3 className="text-lg font-semibold text-white mb-4">Leaderboard</h3>
      <div className="space-y-3">
        {leaderboard.map((player, index) => (
          <div
            key={player.name}
            className="flex items-center justify-between rounded-lg bg-slate-900/60 px-4 py-3"
          >
            <div>
              <p className="text-white font-semibold">
                #{index + 1} {player.name}
              </p>
              <p className="text-xs text-slate-400">{player.badge}</p>
            </div>
            <span className="text-emerald-300 font-semibold">${player.score.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
    <div className="gradient-card p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Crash Simulation</h3>
      <p className="text-sm text-slate-300">
        Train through historic downturns like 2008 or 2020 to learn risk management and defensive
        positioning.
      </p>
      <button className="mt-4 w-full rounded-lg border border-slate-700 py-2 text-sm text-slate-200">
        Start 2008 Scenario
      </button>
    </div>
  </div>
);

export default Leaderboard;
