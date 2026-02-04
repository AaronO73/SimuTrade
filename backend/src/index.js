import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.js";
import marketRoutes from "./routes/market.js";
import tradeRoutes from "./routes/trade.js";
import portfolioRoutes from "./routes/portfolio.js";
import historyRoutes from "./routes/history.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:5173" }));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "SimuTrade API running" });
});

app.use("/auth", authRoutes);
app.use("/market", marketRoutes);
app.use("/", marketRoutes);
app.use("/trade", tradeRoutes);
app.use("/portfolio", portfolioRoutes);
app.use("/history", historyRoutes);

app.listen(PORT, () => {
  console.log(`SimuTrade API listening on port ${PORT}`);
});
