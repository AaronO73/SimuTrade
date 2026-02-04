import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
  headers: { "Content-Type": "application/json" }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const signUp = (payload) => api.post("/auth/signup", payload);
export const login = (payload) => api.post("/auth/login", payload);
export const fetchPortfolio = () => api.get("/portfolio");
export const fetchPortfolioHistory = () => api.get("/portfolio/history");
export const fetchHistory = () => api.get("/history");
export const fetchAchievements = () => api.get("/achievements");
export const fetchLeaderboard = () => api.get("/leaderboard");
export const fetchQuote = (symbol, assetType) =>
  api.get("/market/stocks", { params: { symbol, assetType } });
export const executeTrade = (payload) => api.post("/trade", payload);

export default api;
