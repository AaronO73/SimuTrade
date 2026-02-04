import axios from "axios";

const ALPHA_VANTAGE_URL = "https://www.alphavantage.co/query";
const COINGECKO_URL = "https://api.coingecko.com/api/v3";

const demoPrices = {
  AAPL: 188.32,
  TSLA: 177.05,
  MSFT: 413.12,
  ETH: 3210.12,
  BTC: 64250.4
};

export const fetchStockPrice = async (symbol) => {
  const apiKey = process.env.ALPHA_VANTAGE_KEY;
  if (!apiKey) {
    return demoPrices[symbol] || 100;
  }

  const response = await axios.get(ALPHA_VANTAGE_URL, {
    params: {
      function: "GLOBAL_QUOTE",
      symbol,
      apikey: apiKey
    }
  });

  const quote = response.data?.["Global Quote"];
  const price = parseFloat(quote?.["05. price"]);
  return Number.isFinite(price) ? price : demoPrices[symbol] || 100;
};

export const fetchCryptoPrice = async (symbol) => {
  const mapping = { BTC: "bitcoin", ETH: "ethereum", SOL: "solana" };
  const coinId = mapping[symbol.toUpperCase()] || symbol.toLowerCase();
  const response = await axios.get(`${COINGECKO_URL}/simple/price`, {
    params: { ids: coinId, vs_currencies: "usd" }
  });

  const price = response.data?.[coinId]?.usd;
  return Number.isFinite(price) ? price : demoPrices[symbol.toUpperCase()] || 2000;
};

export const fetchPrice = async (symbol, assetType) => {
  if (assetType === "crypto") {
    return fetchCryptoPrice(symbol);
  }
  return fetchStockPrice(symbol);
};
