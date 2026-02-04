import { Router } from "express";
import { authenticate } from "../middleware/auth.js";
import { query } from "../db.js";

const router = Router();

router.get("/", authenticate, async (req, res) => {
  const result = await query(
    "SELECT badge_key, badge_name, created_at FROM achievements WHERE user_id = $1 ORDER BY created_at DESC",
    [req.user.id]
  );

  return res.json({ achievements: result.rows });
});

export default router;
