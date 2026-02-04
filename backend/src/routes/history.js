import { Router } from "express";
import { authenticate } from "../middleware/auth.js";
import { query } from "../db.js";

const router = Router();

router.get("/", authenticate, async (req, res) => {
  const trades = await query(
    "SELECT * FROM trades WHERE user_id = $1 ORDER BY created_at DESC LIMIT 200",
    [req.user.id]
  );
  return res.json({ trades: trades.rows });
});

export default router;
