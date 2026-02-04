import { Router } from "express";
import { authenticate } from "../middleware/auth.js";
import { executeTrade } from "../services/tradingEngine.js";

const router = Router();

router.post("/", authenticate, async (req, res) => {
  const {
    symbol,
    assetType = "stock",
    side,
    quantity,
    orderType = "market",
    triggerPrice
  } = req.body;

  if (!symbol || !side || !quantity) {
    return res.status(400).json({ error: "symbol, side, quantity required" });
  }
  if (orderType !== "market" && !triggerPrice) {
    return res.status(400).json({ error: "triggerPrice required for non-market orders" });
  }

  try {
    const result = await executeTrade({
      userId: req.user.id,
      symbol: symbol.toUpperCase(),
      assetType,
      side,
      quantity: Number(quantity),
      orderType,
      triggerPrice: triggerPrice ? Number(triggerPrice) : null
    });

    return res.json(result);
  } catch (error) {
    return res.status(500).json({ error: "Trade execution failed" });
  }
});

export default router;
