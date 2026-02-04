import React, { useState } from "react";

const TradeForm = ({ onSubmit, quote, loading }) => {
  const [form, setForm] = useState({
    symbol: "AAPL",
    assetType: "stock",
    side: "buy",
    quantity: 1,
    orderType: "market",
    triggerPrice: ""
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit({
      ...form,
      quantity: Number(form.quantity),
      triggerPrice: form.triggerPrice ? Number(form.triggerPrice) : undefined
    });
  };

  return (
    <form onSubmit={handleSubmit} className="gradient-card p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Place Trade</h3>
        <div className="text-xs text-slate-400">Live price: ${quote?.price?.toFixed(2) ?? "--"}</div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="text-sm text-slate-200">
          Symbol
          <input
            name="symbol"
            value={form.symbol}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg bg-slate-900/70 border-slate-700"
          />
        </label>
        <label className="text-sm text-slate-200">
          Asset Type
          <select
            name="assetType"
            value={form.assetType}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg bg-slate-900/70 border-slate-700"
          >
            <option value="stock">Stock</option>
            <option value="crypto">Crypto</option>
          </select>
        </label>
        <label className="text-sm text-slate-200">
          Side
          <select
            name="side"
            value={form.side}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg bg-slate-900/70 border-slate-700"
          >
            <option value="buy">Buy</option>
            <option value="sell">Sell</option>
          </select>
        </label>
        <label className="text-sm text-slate-200">
          Quantity
          <input
            name="quantity"
            type="number"
            value={form.quantity}
            onChange={handleChange}
            min="0"
            step="0.01"
            className="mt-1 w-full rounded-lg bg-slate-900/70 border-slate-700"
          />
        </label>
        <label className="text-sm text-slate-200">
          Order Type
          <select
            name="orderType"
            value={form.orderType}
            onChange={handleChange}
            className="mt-1 w-full rounded-lg bg-slate-900/70 border-slate-700"
          >
            <option value="market">Market</option>
            <option value="limit">Limit</option>
            <option value="stop-loss">Stop-loss</option>
            <option value="stop-limit">Stop-limit</option>
          </select>
        </label>
        <label className="text-sm text-slate-200">
          Trigger Price
          <input
            name="triggerPrice"
            type="number"
            value={form.triggerPrice}
            onChange={handleChange}
            step="0.01"
            placeholder="Optional"
            className="mt-1 w-full rounded-lg bg-slate-900/70 border-slate-700"
          />
        </label>
      </div>
      <button
        type="submit"
        className="w-full rounded-lg bg-brand-accent py-2 text-brand-dark font-semibold"
        disabled={loading}
      >
        {loading ? "Placing trade..." : "Execute Trade"}
      </button>
    </form>
  );
};

export default TradeForm;
