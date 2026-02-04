# SimuTrade

Full-stack trading simulator with realistic order execution, slippage, gamification, and real market data.

## Features
- Email/password signup & JWT login.
- Trade stocks or crypto with market, limit, stop-loss, and stop-limit orders.
- Simulated fees and slippage plus risk hints.
- Portfolio valuation with live market data.
- Trade history, achievements, and leaderboard.
- Crash simulation mode (starter UI).

## Tech Stack
- **Frontend**: React + Vite + Tailwind CSS + Recharts
- **Backend**: Node.js + Express + PostgreSQL

## Quickstart

### 1) Database
```bash
psql -d simutrade -f db/schema.sql
psql -d simutrade -f db/seed.sql
```

### 2) Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### 3) Frontend
```bash
cd frontend
npm install
npm run dev
```

### Optional: run everything from the repo root
```bash
npm install
npm run install:all
npm run dev
```

## Environment Variables
- `DATABASE_URL`: Postgres connection string
- `JWT_SECRET`: secret used to sign JWTs
- `ALPHA_VANTAGE_KEY`: optional for real stock prices
- `CORS_ORIGIN`: frontend URL

## API Endpoints
- `GET /market/stocks?symbol=XXX&assetType=stock`
- `POST /trade`
- `GET /portfolio`
- `GET /portfolio/history`
- `GET /history`
- `GET /achievements`
- `GET /leaderboard`

## Deployment Notes
- Frontend deployable to Vercel or Netlify.
- Backend deployable to Render/Railway/Supabase.
- Use a managed Postgres instance for demo environments.
