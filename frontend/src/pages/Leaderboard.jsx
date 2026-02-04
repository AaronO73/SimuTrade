import React, { useEffect, useState } from "react";
import { fetchLeaderboard } from "../api/client.js";

const Leaderboard = () => {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    const loadLeaderboard = async () => {
      try {
        const response = await fetchLeaderboard();
        setEntries(response.data.entries || []);
      } catch (error) {
        setEntries([
          { name: "Ava", score: 12450, currency: "USD" },
          { name: "Leo", score: 11320, currency: "USD" },
          { name: "Riya", score: 10980, currency: "USD" }
        ]);
      }
    };

    loadLeaderboard();
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="gradient-card p-6 lg:col-span-2">
        <h3 className="text-lg font-semibold text-white mb-4">Leaderboard</h3>
        <div className="space-y-3">
          {entries.map((player, index) => (
            <div
              key={`${player.name}-${index}`}
              className="flex items-center justify-between rounded-lg bg-slate-900/60 px-4 py-3"
            >
              <div>
                <p className="text-white font-semibold">
                  #{index + 1} {player.name || "Anonymous"}
                </p>
                <p className="text-xs text-slate-400">Portfolio value</p>
              </div>
              <span className="text-emerald-300 font-semibold">
                {player.currency || "USD"} {Number(player.score).toLocaleString()}
              </span>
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
};

export default Leaderboard;
