import React, { useEffect, useState } from "react";
import { fetchHistory } from "../api/client.js";

const History = () => {
  const [trades, setTrades] = useState([]);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const response = await fetchHistory();
        setTrades(response.data.trades || []);
      } catch (error) {
        setTrades([
          {
            id: "demo",
            symbol: "TSLA",
            asset_type: "stock",
            side: "buy",
            quantity: 2,
            price: 177.05,
            fee: 0.53,
            created_at: new Date().toISOString()
          }
        ]);
      }
    };

    loadHistory();
  }, []);

  return (
    <div className="gradient-card p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Trade History</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm text-left">
          <thead className="text-slate-400">
            <tr>
              <th className="py-2">Time</th>
              <th>Symbol</th>
              <th>Type</th>
              <th>Side</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Fee</th>
            </tr>
          </thead>
          <tbody>
            {trades.map((trade) => (
              <tr key={trade.id} className="border-t border-slate-800/60">
                <td className="py-2 text-slate-300">
                  {new Date(trade.created_at).toLocaleString()}
                </td>
                <td className="font-semibold text-white">{trade.symbol}</td>
                <td className="capitalize text-slate-300">{trade.asset_type}</td>
                <td className="capitalize text-slate-300">{trade.side}</td>
                <td>{trade.quantity}</td>
                <td>${trade.price.toFixed(2)}</td>
                <td>${trade.fee.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default History;
