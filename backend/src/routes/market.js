import { Router } from "express";
import { fetchPrice } from "../services/marketData.js";

const router = Router();

router.get("/stocks", async (req, res) => {
  const { symbol, assetType = "stock" } = req.query;
  if (!symbol) {
    return res.status(400).json({ error: "symbol is required" });
  }

  try {
    const price = await fetchPrice(symbol, assetType);
    return res.json({ symbol, price });
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch price" });
  }
});

export default router;
