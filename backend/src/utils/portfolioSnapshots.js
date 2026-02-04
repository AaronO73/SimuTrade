import { query } from "../db.js";
import { fetchPrice } from "../services/marketData.js";

export const recordSnapshot = async (userId) => {
  const holdings = await query(
    "SELECT symbol, asset_type, quantity FROM portfolio WHERE user_id = $1",
    [userId]
  );
  const user = await query("SELECT virtual_balance FROM users WHERE id = $1", [userId]);
  const cash = Number(user.rows[0]?.virtual_balance || 0);

  const values = await Promise.all(
    holdings.rows.map(async (holding) => {
      const price = await fetchPrice(holding.symbol, holding.asset_type);
      return price * Number(holding.quantity);
    })
  );

  const totalValue = values.reduce((sum, value) => sum + value, 0) + cash;
  await query(
    "INSERT INTO portfolio_snapshots (user_id, total_value, cash_value) VALUES ($1, $2, $3)",
    [userId, totalValue, cash]
  );

  await query(
    `INSERT INTO leaderboard (user_id, score)
     VALUES ($1, $2)
     ON CONFLICT (user_id) DO UPDATE SET score = EXCLUDED.score`,
    [userId, totalValue]
  );

  return { totalValue, cash };
};

export const fetchHistory = async (userId) => {
  const result = await query(
    `SELECT total_value, created_at
     FROM portfolio_snapshots
     WHERE user_id = $1
     ORDER BY created_at DESC
     LIMIT 7`,
    [userId]
  );

  return result.rows.reverse();
};
