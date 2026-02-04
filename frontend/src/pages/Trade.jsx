import React, { useEffect, useState } from "react";
import TradeForm from "../components/TradeForm.jsx";
import { executeTrade, fetchQuote } from "../api/client.js";

const Trade = () => {
  const [quote, setQuote] = useState(null);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadQuote = async (symbol, assetType) => {
    try {
      const response = await fetchQuote(symbol, assetType);
      setQuote(response.data);
    } catch (error) {
      setQuote({ symbol, price: 0 });
    }
  };

  useEffect(() => {
    loadQuote("AAPL", "stock");
  }, []);

  const handleTrade = async (payload) => {
    setLoading(true);
    setMessage(null);
    await loadQuote(payload.symbol, payload.assetType);

    try {
      const response = await executeTrade(payload);
      setMessage(response.data);
    } catch (error) {
      setMessage({ status: "rejected", reason: "Unable to place trade." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <TradeForm onSubmit={handleTrade} quote={quote} loading={loading} />
      {message && (
        <div className="gradient-card p-6">
          <h3 className="text-lg font-semibold text-white mb-2">Trade Result</h3>
          <p className="text-sm text-slate-300">Status: {message.status}</p>
          {message.reason && <p className="text-sm text-rose-300">{message.reason}</p>}
          {message.executionPrice && (
            <p className="text-sm text-slate-300">Executed at ${message.executionPrice.toFixed(2)}</p>
          )}
          {message.fee && (
            <p className="text-sm text-slate-300">Fee: ${message.fee.toFixed(2)}</p>
          )}
          {message.hint && <p className="text-sm text-amber-200 mt-2">{message.hint}</p>}
          {message.achievements?.length > 0 && (
            <div className="mt-3 text-xs text-emerald-300">
              New achievements: {message.achievements.map((item) => item.badge_name).join(", ")}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Trade;
