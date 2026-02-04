import React, { useEffect, useState } from "react";
import ChartCard from "../components/ChartCard.jsx";
import PortfolioTable from "../components/PortfolioTable.jsx";
import AchievementList from "../components/AchievementList.jsx";
import { fetchAchievements, fetchPortfolio, fetchPortfolioHistory } from "../api/client.js";

const Dashboard = () => {
  const [portfolio, setPortfolio] = useState({ holdings: [], cash: 0, totalValue: 0, currency: "USD" });
  const [history, setHistory] = useState([]);
  const [achievements, setAchievements] = useState([]);

  useEffect(() => {
    let mounted = true;

    const loadPortfolio = async () => {
      try {
        const response = await fetchPortfolio();
        if (mounted) {
          setPortfolio(response.data);
        }
      } catch (error) {
        if (mounted) {
          setPortfolio((prev) => ({
            ...prev,
            holdings: [
              {
                symbol: "AAPL",
                asset_type: "stock",
                quantity: 5,
                average_price: 180,
                price: 188.32,
                value: 941.6,
                unrealized: 41.6
              }
            ]
          }));
        }
      }
    };

    const loadHistory = async () => {
      try {
        const response = await fetchPortfolioHistory();
        if (mounted) {
          const entries = response.data.history || [];
          const normalized = entries.map((entry) => ({
            day: new Date(entry.created_at).toLocaleDateString(),
            value: Number(entry.total_value)
          }));
          setHistory(normalized);
        }
      } catch (error) {
        setHistory([
          { day: "Mon", value: 980 },
          { day: "Tue", value: 1010 },
          { day: "Wed", value: 1032 },
          { day: "Thu", value: 1025 },
          { day: "Fri", value: 1075 },
          { day: "Sat", value: 1102 },
          { day: "Sun", value: 1096 }
        ]);
      }
    };

    const loadAchievements = async () => {
      try {
        const response = await fetchAchievements();
        if (mounted) {
          setAchievements(response.data.achievements || []);
        }
      } catch (error) {
        setAchievements([
          { badge_key: "first_trade", badge_name: "First Trade" },
          { badge_key: "diversifier", badge_name: "Diversifier" }
        ]);
      }
    };

    loadPortfolio();
    loadHistory();
    loadAchievements();
    const interval = setInterval(() => {
      loadPortfolio();
      loadHistory();
    }, 10000);

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="space-y-6">
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="gradient-card p-6">
          <p className="text-xs text-slate-400">Total Portfolio Value</p>
          <h2 className="text-3xl font-semibold text-white mt-2">
            {portfolio.currency} {portfolio.totalValue.toFixed(2)}
          </h2>
          <p className="text-sm text-emerald-300 mt-2">+4.2% today</p>
        </div>
        <div className="gradient-card p-6">
          <p className="text-xs text-slate-400">Available Cash</p>
          <h2 className="text-3xl font-semibold text-white mt-2">
            {portfolio.currency} {portfolio.cash.toFixed(2)}
          </h2>
          <p className="text-sm text-slate-400 mt-2">After fees & margin</p>
        </div>
        <div className="gradient-card p-6">
          <p className="text-xs text-slate-400">Risk Score</p>
          <h2 className="text-3xl font-semibold text-white mt-2">Moderate</h2>
          <p className="text-sm text-amber-300 mt-2">Diversify for stability</p>
        </div>
      </section>

      <ChartCard data={history} />

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <PortfolioTable holdings={portfolio.holdings} />
        </div>
        <AchievementList achievements={achievements} />
      </section>
    </div>
  );
};

export default Dashboard;
