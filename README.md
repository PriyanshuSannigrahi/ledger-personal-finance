# Ledger

Ledger is an AI-powered personal finance app for college students. It helps track every rupee across cash, FamPay, bank accounts, cards, budgets, savings goals, subscriptions, and AI-generated financial habits.

## What is included

- Premium responsive React + TypeScript + Vite frontend
- Tailwind CSS interface inspired by Apple Wallet, Material 3, CRED, Revolut, Jupiter Money, Notion, and Splitwise
- Clerk-ready authentication wrapper
- TanStack Query provider
- Recharts dashboards for monthly flow, categories, and weekly spending
- Expense search/filter surface, wallet cards, budget progress, savings goals, subscription tracker, analytics, notifications, export/profile actions
- Express API with route modules for wallets, transactions, budgets, goals, analytics, and AI insights
- Prisma PostgreSQL schema covering users, wallets, expenses, income, transfers, budgets, savings goals, subscriptions, and notifications
- Seed data for a student finance workspace
- `.env.example` and Dockerfile

## Local setup

```bash
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`.

## API setup

Start PostgreSQL, update `DATABASE_URL` in `.env`, then run:

```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run server:dev
```

For local API calls, pass `x-ledger-user-id: demo-user`. In production, replace the lightweight header guard in `server/src/services/auth.ts` with Clerk server-side token verification.

## Deployment

Frontend:

- Deploy to Vercel.
- Add `VITE_CLERK_PUBLISHABLE_KEY` and `VITE_API_URL`.

Backend:

- Deploy the Express API to Railway, Render, or Supabase Edge-compatible infrastructure.
- Add `DATABASE_URL`, `CLERK_SECRET_KEY`, `SUPABASE_URL`, and `SUPABASE_SERVICE_ROLE_KEY`.
- Run Prisma migrations during release.

Database:

- Use Supabase or Railway PostgreSQL.
- Run `npm run prisma:migrate` and `npm run prisma:seed` once per environment.

## AI insights

The app ships with a deterministic placeholder rules engine. Add `OPENAI_API_KEY` and replace `server/src/routes/insights.ts` with a model-backed implementation that summarizes spending trends, budget adherence, savings rate, wallet usage, subscriptions, and financial health score factors.

## Next production steps

- Wire every frontend mutation to the Express API.
- Replace demo data with authenticated TanStack Query calls.
- Add Clerk webhook sync for user creation.
- Add Supabase Storage for report exports and receipt uploads.
- Add PDF/CSV/Excel generation endpoints.
- Add unit tests for transaction balance updates and budget warnings.
