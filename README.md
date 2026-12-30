# FinSight — Financial Analytics Dashboard Concept

> **Independent Student / Concept Project** by **Surendra Reddy** (B.Tech CSE – AI & ML, REVA University, Bengaluru, Class of 2027).  
> Built with realistic simulated FY26 sample financial data for UI/UX and data visualization demonstration only.

FinSight is a clean navy-and-white SaaS financial analytics dashboard with modular executive views, interactive Recharts visualizations, global date filtering, searchable ledgers, and client-side CSV report downloads.

## Preview Screenshots

Stored in the [`screenshots/`](./screenshots/) directory:
- `01-overview.png` — Executive Overview KPIs, trends & expense donut
- `02-revenue.png` — Revenue Analytics & channel breakdown
- `03-expenses.png` — Stacked Cost Structure & budget variance table
- `04-pnl.png` — Profit & Loss summary statement & margin curve
- `05-transactions.png` — Searchable & filterable financial ledger
- `06-documentation.png` — Separate project documentation module

## Modules Included

1. **Overview Dashboard** — Revenue, Expenses, Net Profit, Profit Margin KPIs, multi-series area chart, expense donut, and prior-year comparison bars.
2. **Revenue Analytics** — Gross revenue, orders, average deal value, YoY trajectory line chart, and channel mix bars.
3. **Expense Analytics** — Stacked cost structure (Payroll, Operations, Marketing, COGS, Cloud) and budget vs. actual utilization table.
4. **Profit & Loss** — Composed Profit + Margin chart and structured Income Statement summary with CSV export.
5. **Monthly Reports** — Period-by-period table with one-click full CSV, ledger CSV, and per-month CSV downloads.
6. **Transaction Analytics** — Real-time search, type filter, status filter, and inflow/outflow summary.
7. **Category-wise Spending** — Horizontal budget vs. actual bar chart and category variance cards.
8. **Financial Performance** — Target scorecard tiles and quarterly margin efficiency bar chart.
9. **Project Docs** — Separate documentation page covering problem statement, objectives, structure, visualizations, and stack.

## Technologies Used

- **React 18** + **TypeScript**
- **Vite 6**
- **Tailwind CSS 3**
- **Recharts**
- **Framer Motion**
- **Lucide React**

## Folder Structure

```text
FinSight-Financial-Dashboard/
├── screenshots/          # Captured module screenshots
├── src/
│   ├── components/       # FinSightLogo, KpiCard
│   ├── data/             # Simulated FY26 metrics, ledger & CSV export helper
│   ├── pages/            # AnalyticsPages & ReportPages (+ Docs)
│   ├── App.tsx           # Sidebar layout, date range switcher & mobile drawer
│   ├── index.css
│   └── main.tsx
├── index.html
├── netlify.toml
├── vercel.json
├── package.json
└── README.md
```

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

- **Vercel:** Import `FinSight-Financial-Dashboard`, preset `Vite`, build `npm run build`, publish `dist`.
- **Netlify:** Connect repo — `netlify.toml` handles build, publish directory, and SPA redirects automatically.

## Author

- **Surendra Reddy** — [surendrat969@gmail.com](mailto:surendrat969@gmail.com)
- LinkedIn: https://linkedin.com/in/surendra-reddy-a6baa23b5
- GitHub: https://github.com/surendrat969-cloud
