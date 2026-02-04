import { query } from "../db.js";

const badges = [
  { key: "first_trade", name: "First Trade", condition: (stats) => stats.trade_count >= 1 },
  { key: "diversifier", name: "Diversifier", condition: (stats) => stats.unique_symbols >= 3 },
  { key: "high_roller", name: "High Roller", condition: (stats) => stats.total_volume >= 10000 }
];

export const evaluateAchievements = async (userId) => {
  const tradeStats = await query(
    `SELECT COUNT(*)::int AS trade_count,
            COUNT(DISTINCT symbol)::int AS unique_symbols,
            COALESCE(SUM(quantity * price), 0)::float AS total_volume
     FROM trades WHERE user_id = $1`,
    [userId]
  );

  const stats = tradeStats.rows[0];
  const unlocked = [];

  for (const badge of badges) {
    if (badge.condition(stats)) {
      const result = await query(
        `INSERT INTO achievements (user_id, badge_key, badge_name)
         VALUES ($1, $2, $3)
         ON CONFLICT (user_id, badge_key) DO NOTHING
         RETURNING badge_key, badge_name`,
        [userId, badge.key, badge.name]
      );
      if (result.rows.length > 0) {
        unlocked.push(result.rows[0]);
      }
    }
  }

  return unlocked;
};
