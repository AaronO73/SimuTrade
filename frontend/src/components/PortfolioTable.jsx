import React from "react";

const PortfolioTable = ({ holdings }) => (
  <div className="gradient-card p-6">
    <h3 className="text-lg font-semibold text-white mb-4">Holdings</h3>
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm text-left">
        <thead className="text-slate-400">
          <tr>
            <th className="py-2">Symbol</th>
            <th>Type</th>
            <th>Qty</th>
            <th>Avg Price</th>
            <th>Price</th>
            <th>Value</th>
            <th>Unrealized</th>
          </tr>
        </thead>
        <tbody>
          {holdings.map((holding) => (
            <tr key={holding.symbol} className="border-t border-slate-800/60">
              <td className="py-2 font-semibold text-white">{holding.symbol}</td>
              <td className="capitalize text-slate-300">{holding.asset_type}</td>
              <td>{holding.quantity}</td>
              <td>${holding.average_price.toFixed(2)}</td>
              <td>${holding.price.toFixed(2)}</td>
              <td>${holding.value.toFixed(2)}</td>
              <td className={holding.unrealized >= 0 ? "text-emerald-300" : "text-rose-300"}>
                {holding.unrealized >= 0 ? "+" : ""}${holding.unrealized.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default PortfolioTable;
