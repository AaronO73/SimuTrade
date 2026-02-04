import { Router } from "express";
import { query } from "../db.js";

const router = Router();

router.get("/", async (req, res) => {
  const result = await query(
    `SELECT users.name, leaderboard.score, users.currency
     FROM leaderboard
     JOIN users ON users.id = leaderboard.user_id
     ORDER BY leaderboard.score DESC
     LIMIT 10`
  );

  return res.json({ entries: result.rows });
});

export default router;
