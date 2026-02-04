import { Router } from "express";
import { authenticate } from "../middleware/auth.js";
import { query } from "../db.js";
import { fetchPrice } from "../services/marketData.js";
import { fetchHistory } from "../utils/portfolioSnapshots.js";

const router = Router();

router.get("/", authenticate, async (req, res) => {
  const holdings = await query(
    "SELECT symbol, asset_type, quantity, average_price FROM portfolio WHERE user_id = $1",
    [req.user.id]
  );

  const pricedHoldings = await Promise.all(
    holdings.rows.map(async (holding) => {
      const price = await fetchPrice(holding.symbol, holding.asset_type);
      const value = price * holding.quantity;
      const unrealized = (price - holding.average_price) * holding.quantity;
      return { ...holding, price, value, unrealized };
    })
  );

  const user = await query("SELECT virtual_balance, currency FROM users WHERE id = $1", [req.user.id]);
  const cash = Number(user.rows[0]?.virtual_balance || 0);
  const totalValue = pricedHoldings.reduce((sum, item) => sum + item.value, 0) + cash;

  return res.json({
    cash,
    currency: user.rows[0]?.currency || "USD",
    totalValue,
    holdings: pricedHoldings
  });
});

router.get("/history", authenticate, async (req, res) => {
  const history = await fetchHistory(req.user.id);
  return res.json({ history });
});

export default router;
