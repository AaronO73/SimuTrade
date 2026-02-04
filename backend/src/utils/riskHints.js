export const buildRiskHint = ({ side, executionPrice, quantity, livePrice }) => {
  const movePercent = ((executionPrice - livePrice) / livePrice) * 100;
  const impact = Math.abs(movePercent).toFixed(2);
  const direction = side === "buy" ? "entry" : "exit";

  return `Your ${direction} price moved ${impact}% due to simulated slippage. Consider using limit orders in volatile markets.`;
};
