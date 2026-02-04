import { query } from "../db.js";
import { fetchPrice } from "./marketData.js";
import { buildRiskHint } from "../utils/riskHints.js";
import { evaluateAchievements } from "../utils/gamification.js";
import { recordSnapshot } from "../utils/portfolioSnapshots.js";

const DEFAULT_FEE_RATE = 0.0015;
const DEFAULT_SLIPPAGE_BPS = 15;

const applySlippage = (price, side, slippageBps = DEFAULT_SLIPPAGE_BPS) => {
  const slip = price * (slippageBps / 10000);
  return side === "buy" ? price + slip : price - slip;
};

const calculateFee = (notional, feeRate = DEFAULT_FEE_RATE) => notional * feeRate;

const shouldExecute = ({ orderType, side, triggerPrice, currentPrice }) => {
  if (orderType === "market") return true;
  if (orderType === "limit") {
    return side === "buy" ? currentPrice <= triggerPrice : currentPrice >= triggerPrice;
  }
  if (orderType === "stop-loss") {
    return side === "sell" ? currentPrice <= triggerPrice : currentPrice >= triggerPrice;
  }
  if (orderType === "stop-limit") {
    return side === "buy" ? currentPrice >= triggerPrice : currentPrice <= triggerPrice;
  }
  return false;
};

export const executeTrade = async ({
  userId,
  symbol,
  assetType,
  side,
  quantity,
  orderType,
  triggerPrice
}) => {
  const livePrice = await fetchPrice(symbol, assetType);
  const canExecute = shouldExecute({ orderType, side, triggerPrice, currentPrice: livePrice });

  if (!canExecute) {
    const pendingOrder = await query(
      `INSERT INTO orders (user_id, symbol, asset_type, side, quantity, order_type, trigger_price, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, 'open') RETURNING *`,
      [userId, symbol, assetType, side, quantity, orderType, triggerPrice]
    );
    return { status: "queued", order: pendingOrder.rows[0], livePrice };
  }

  const executionPrice = applySlippage(livePrice, side);
  const notional = executionPrice * quantity;
  const fee = calculateFee(notional);

  const userResult = await query("SELECT virtual_balance FROM users WHERE id = $1", [userId]);
  const balance = Number(userResult.rows[0]?.virtual_balance || 0);

  if (side === "buy" && balance < notional + fee) {
    return { status: "rejected", reason: "Insufficient balance", livePrice };
  }

  if (side === "sell") {
    const holding = await query(
      "SELECT quantity FROM portfolio WHERE user_id = $1 AND symbol = $2",
      [userId, symbol]
    );
    const heldQty = Number(holding.rows[0]?.quantity || 0);
    if (heldQty < quantity) {
      return { status: "rejected", reason: "Insufficient holdings", livePrice };
    }
  }

  const newBalance = side === "buy" ? balance - notional - fee : balance + notional - fee;
  await query("UPDATE users SET virtual_balance = $1 WHERE id = $2", [newBalance, userId]);

  if (side === "buy") {
    await query(
      `INSERT INTO portfolio (user_id, symbol, asset_type, quantity, average_price)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (user_id, symbol)
       DO UPDATE SET
         quantity = portfolio.quantity + EXCLUDED.quantity,
         average_price = ((portfolio.average_price * portfolio.quantity) + (EXCLUDED.average_price * EXCLUDED.quantity))
           / (portfolio.quantity + EXCLUDED.quantity)`,
      [userId, symbol, assetType, quantity, executionPrice]
    );
  } else {
    await query(
      `UPDATE portfolio
       SET quantity = quantity - $1
       WHERE user_id = $2 AND symbol = $3`,
      [quantity, userId, symbol]
    );
  }

  const tradeResult = await query(
    `INSERT INTO trades (user_id, symbol, asset_type, side, quantity, price, fee, order_type, status)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'filled') RETURNING *`,
    [userId, symbol, assetType, side, quantity, executionPrice, fee, orderType]
  );

  const hint = buildRiskHint({ side, executionPrice, quantity, livePrice });
  const achievements = await evaluateAchievements(userId);
  await recordSnapshot(userId);

  return {
    status: "filled",
    trade: tradeResult.rows[0],
    balance: newBalance,
    executionPrice,
    fee,
    hint,
    achievements
  };
};
