# FinSight — Financial Analytics Dashboard (Demo Concept)

> **Independent Student / Concept Project** by **Surendra Reddy** (B.Tech CSE – AI & ML, REVA University, Bengaluru, Class of 2027).  
> Built strictly with realistic **simulated FY26 demo data** for UI/UX and data visualization demonstration only. No real company accounts or live financial APIs are connected.

FinSight is a responsive navy-and-white SaaS financial analytics dashboard with modular executive views, interactive Recharts visualizations, global date filters (`3M` / `6M` / `12M`) that dynamically recalculate **every KPI, chart, donut, budget, and scorecard**, searchable transaction ledgers, and client-side CSV report exports.

## Preview Screenshots

Stored in the [`screenshots/`](./screenshots/) directory:
- `01-overview.png` — Executive Overview KPIs, multi-series area chart & dynamic expense donut
- `02-revenue.png` — Revenue Analytics, YoY trend line & scaled channel mix
- `03-expenses.png` — Stacked Cost Structure & dynamic budget vs. actual table
- `04-pnl.png` — Profit & Loss summary statement & margin curve
- `05-transactions.png` — Searchable & filterable financial ledger with Reset & CSV export
- `06-documentation.png` — Separate project documentation module
- `07-tablet-768x1024.png` — Responsive tablet layout
- `08-mobile-390x844.png` — Responsive mobile layout with drawer navigation

## Modules Included

1. **Overview Dashboard** — Dynamic Revenue, Expenses, Net Profit, Profit Margin KPIs, multi-series area chart, live expense breakdown donut, and prior-year comparison bars.
2. **Revenue Analytics** — Dynamic YoY revenue growth, invoice volume/month, average deal value vs. ₹6,500 target, trend line, and scaled channel mix.
3. **Expense Analytics** — Stacked cost structure (Payroll, Operations, Marketing, COGS, Cloud) and dynamic budget vs. actual utilization table.
4. **Profit & Loss** — Composed Profit + Margin chart and structured Income Statement summary with CSV export.
5. **Monthly Reports** — Period-by-period table with one-click full CSV, ledger CSV, and per-month CSV downloads.
6. **Transaction Analytics** — Real-time search, type filter, status filter, Reset button, inflow/outflow totals, and filtered CSV export.
7. **Category-wise Spending** — Horizontal budget vs. actual bar chart and category variance cards driven by the selected date window.
8. **Financial Performance** — Dynamic target scorecards and operating efficiency bar chart.
9. **Project Docs** — Separate documentation module covering problem statement, objectives, structure, visualizations, and tech stack.

## Technologies Used

- **React 18** + **TypeScript**
- **Vite 6** (with manual `charts` & `motion` vendor chunks)
- **Tailwind CSS 3**
- **Recharts**
- **Framer Motion**
- **Lucide React**

## Installation & Local Development

```bash
npm install
npm run dev
```

Default dev URL: `http://localhost:5174`.

## Production Build

```bash
npm run build
npm run preview
```

## Free Deployment (Vercel or Netlify)

- **Vercel:** Import `FinSight-Financial-Dashboard`, preset `Vite`, build `npm run build`, output `dist` (`vercel.json` included).
- **Netlify:** Connect repo — `netlify.toml` handles build, publish directory, and SPA redirects automatically.

## Author

- **Surendra Reddy** — [surendrat969@gmail.com](mailto:surendrat969@gmail.com) • +91 9390500413
- LinkedIn: https://linkedin.com/in/surendra-reddy-a6baa23b5
- GitHub: https://github.com/surendrat969-cloud
