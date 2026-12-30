import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Code2,
  Compass,
  Download,
  FileBarChart2,
  LayoutGrid,
  Search,
  Target,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  SAMPLE_LEDGER,
  computeExpenseCategories,
  exportCsvReport,
  formatCurrency,
  type MonthlyMetric,
} from '../data/financialData';

export const MonthlyReportsPage: React.FC<{ data: MonthlyMetric[] }> = ({ data }) => (
  <div className="space-y-6">
    <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex flex-wrap items-center justify-between gap-4">
      <div>
        <h2 className="text-base font-bold text-slate-900">Downloadable Monthly Reports</h2>
        <p className="text-xs text-slate-500">
          Export clean CSV snapshots directly from the simulated dataset.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() =>
            exportCsvReport(
              'finsight-full-monthly-report.csv',
              ['Month', 'Quarter', 'Revenue', 'Expenses', 'Net Profit', 'Margin %', 'Orders'],
              data.map((d) => [d.month, d.quarter, d.revenue, d.expenses, d.profit, d.margin, d.orders])
            )
          }
          className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition"
        >
          <Download className="w-3.5 h-3.5" /> Full Monthly CSV
        </button>
        <button
          onClick={() =>
            exportCsvReport(
              'finsight-ledger-sample.csv',
              ['ID', 'Date', 'Entity', 'Category', 'Type', 'Channel', 'Amount', 'Status'],
              SAMPLE_LEDGER.map((t) => [t.id, t.date, t.entity, t.category, t.type, t.channel, t.amount, t.status])
            )
          }
          className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold inline-flex items-center gap-1.5 transition"
        >
          <FileBarChart2 className="w-3.5 h-3.5" /> Ledger CSV
        </button>
      </div>
    </div>

    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[11px]">
            <tr>
              <th className="py-3 px-4">Month</th>
              <th className="py-3 px-4">Quarter</th>
              <th className="py-3 px-4 text-right">Revenue</th>
              <th className="py-3 px-4 text-right">Expenses</th>
              <th className="py-3 px-4 text-right">Net Profit</th>
              <th className="py-3 px-4 text-right">Margin</th>
              <th className="py-3 px-4 text-right">Orders</th>
              <th className="py-3 px-4 text-right">Export</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.map((m) => (
              <tr key={m.month} className="hover:bg-slate-50">
                <td className="py-3 px-4 font-bold text-slate-900">{m.month} 2026</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 font-semibold text-[10px]">
                    {m.quarter}
                  </span>
                </td>
                <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-800">{formatCurrency(m.revenue)}</td>
                <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-600">{formatCurrency(m.expenses)}</td>
                <td className="py-3 px-4 text-right font-mono tabular-nums font-bold text-emerald-700">{formatCurrency(m.profit)}</td>
                <td className="py-3 px-4 text-right font-mono tabular-nums text-brand-700 font-semibold">{m.margin}%</td>
                <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-600">{m.orders}</td>
                <td className="py-3 px-4 text-right">
                  <button
                    onClick={() =>
                      exportCsvReport(
                        `finsight-${m.month.toLowerCase()}-2026.csv`,
                        ['Month', 'Revenue', 'Expenses', 'Profit', 'Payroll', 'Marketing', 'Cloud', 'COGS'],
                        [[m.month, m.revenue, m.expenses, m.profit, m.payroll, m.marketing, m.cloud, m.cogs]]
                      )
                    }
                    className="text-brand-600 hover:text-brand-800 font-semibold inline-flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5" /> CSV
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export const TransactionAnalyticsPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'All' | 'Revenue' | 'Expense'>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Settled' | 'Pending' | 'Reviewed'>('All');

  const rows = useMemo(() => {
    return SAMPLE_LEDGER.filter((r) => {
      const okType = typeFilter === 'All' || r.type === typeFilter;
      const okStatus = statusFilter === 'All' || r.status === statusFilter;
      const q = search.trim().toLowerCase();
      const okQuery =
        !q ||
        r.entity.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q);
      return okType && okStatus && okQuery;
    });
  }, [search, typeFilter, statusFilter]);

  const inflow = rows.filter((r) => r.amount > 0).reduce((s, r) => s + r.amount, 0);
  const outflow = rows.filter((r) => r.amount < 0).reduce((s, r) => s + Math.abs(r.amount), 0);
  const hasActiveFilters = search.trim() !== '' || typeFilter !== 'All' || statusFilter !== 'All';

  const resetFilters = () => {
    setSearch('');
    setTypeFilter('All');
    setStatusFilter('All');
  };

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search ID, entity, or category..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-500"
          />
        </div>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as typeof typeFilter)}
          aria-label="Filter by type"
          className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700"
        >
          <option value="All">All Types</option>
          <option value="Revenue">Revenue</option>
          <option value="Expense">Expense</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
          aria-label="Filter by status"
          className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700"
        >
          <option value="All">All Statuses</option>
          <option value="Settled">Settled</option>
          <option value="Pending">Pending</option>
          <option value="Reviewed">Reviewed</option>
        </select>
        {hasActiveFilters && (
          <button
            onClick={resetFilters}
            className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 transition"
          >
            Reset
          </button>
        )}
        <button
          onClick={() =>
            exportCsvReport(
              'finsight-filtered-ledger.csv',
              ['ID', 'Date', 'Entity', 'Category', 'Type', 'Channel', 'Amount', 'Status'],
              rows.map((t) => [t.id, t.date, t.entity, t.category, t.type, t.channel, t.amount, t.status])
            )
          }
          className="px-3 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition"
        >
          <Download className="w-3.5 h-3.5" /> CSV
        </button>
        <div className="text-xs flex items-center gap-3 pl-1">
          <span className="text-emerald-700 font-mono font-bold">+{formatCurrency(inflow, true)}</span>
          <span className="text-rose-600 font-mono font-bold">-{formatCurrency(outflow, true)}</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3 px-4">ID</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Entity</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Channel</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center space-y-2">
                    <p className="text-slate-500 font-medium">No matching ledger entries found.</p>
                    <button
                      onClick={resetFilters}
                      className="px-3.5 py-1.5 rounded-xl bg-brand-50 hover:bg-brand-100 text-brand-700 text-xs font-bold transition"
                    >
                      Reset Filters
                    </button>
                  </td>
                </tr>
              ) : (
                rows.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-mono text-slate-500">{r.id}</td>
                    <td className="py-3 px-4 text-slate-600 whitespace-nowrap">{r.date}</td>
                    <td className="py-3 px-4 font-semibold text-slate-900">{r.entity}</td>
                    <td className="py-3 px-4 text-slate-600">{r.category}</td>
                    <td className="py-3 px-4 text-slate-500">{r.channel}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          r.status === 'Settled'
                            ? 'bg-emerald-50 text-emerald-700'
                            : r.status === 'Pending'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-sky-50 text-sky-700'
                        }`}
                      >
                        {r.status}
                      </span>
                    </td>
                    <td
                      className={`py-3 px-4 text-right font-mono tabular-nums font-bold ${
                        r.amount >= 0 ? 'text-emerald-700' : 'text-slate-900'
                      }`}
                    >
                      {r.amount >= 0 ? '+' : ''}
                      {formatCurrency(r.amount)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export const CategorySpendingPage: React.FC<{ data: MonthlyMetric[]; rangeLabel: string }> = ({
  data,
  rangeLabel,
}) => {
  const categories = computeExpenseCategories(data);
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
        <h2 className="text-base font-bold text-slate-900 mb-1">Category-wise Spending vs. Budget</h2>
        <p className="text-xs text-slate-500 mb-4">Comparative overview across cost centers ({rangeLabel}, demo)</p>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categories} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
              <XAxis type="number" axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`} tick={{ fontSize: 11, fill: '#64748B' }} />
              <YAxis type="category" dataKey="category" axisLine={false} tickLine={false} width={150} tick={{ fontSize: 11, fill: '#334155' }} />
              <Tooltip formatter={(v: number) => formatCurrency(v)} contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              <Bar dataKey="budget" name="Budget" fill="#CBD5E1" radius={[0, 6, 6, 0]} barSize={14} isAnimationActive={false} />
              <Bar dataKey="amount" name="Actual Spend" fill="#1E3A8A" radius={[0, 6, 6, 0]} barSize={14} isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {categories.map((c) => {
          const diff = c.amount - c.budget;
          const pct = c.budget ? Math.round((c.amount / c.budget) * 100) : 0;
          return (
            <div key={c.category} className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <span className="w-3 h-3 rounded-full" style={{ background: c.color }} />
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${diff > 0 ? 'bg-rose-50 text-rose-700' : 'bg-emerald-50 text-emerald-700'}`}>
                  {pct}% of budget
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-900">{c.category}</h3>
              <p className="text-2xl font-extrabold font-mono text-slate-900 tabular-nums">{formatCurrency(c.amount, true)}</p>
              <p className="text-xs text-slate-500">
                Budget: {formatCurrency(c.budget, true)} ({diff > 0 ? `+${formatCurrency(diff, true)} over` : `${formatCurrency(Math.abs(diff), true)} remaining`})
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const PerformancePage: React.FC<{ data: MonthlyMetric[]; rangeLabel: string }> = ({ data, rangeLabel }) => {
  const rev = data.reduce((s, d) => s + d.revenue, 0);
  const exp = data.reduce((s, d) => s + d.expenses, 0);
  const prev = data.reduce((s, d) => s + d.prevRevenue, 0);
  const orders = data.reduce((s, d) => s + d.orders, 0);
  const opsAmt = data.reduce((s, d) => s + d.operatingCost, 0);
  const opsBudget = Math.round(900000 * (data.length / 12));

  const margin = rev ? ((rev - exp) / rev) * 100 : 0;
  const expRatio = rev ? (exp / rev) * 100 : 0;
  const yoy = prev ? ((rev - prev) / prev) * 100 : 0;
  const aov = orders ? Math.round(rev / orders) : 0;
  const opsVar = opsBudget ? ((opsAmt - opsBudget) / opsBudget) * 100 : 0;

  const scorecard = [
    { metric: 'Net Profit Margin', value: `${margin.toFixed(1)}%`, target: '35.0%', delta: `${margin - 35 >= 0 ? '+' : ''}${(margin - 35).toFixed(1)} pts`, good: margin >= 35 },
    { metric: 'Operating Expense Ratio', value: `${expRatio.toFixed(1)}%`, target: '65.0%', delta: `${expRatio - 65 >= 0 ? '+' : ''}${(expRatio - 65).toFixed(1)} pts`, good: expRatio <= 65 },
    { metric: 'YoY Revenue Growth', value: `${yoy.toFixed(1)}%`, target: '15.0%', delta: `${yoy - 15 >= 0 ? '+' : ''}${(yoy - 15).toFixed(1)} pts`, good: yoy >= 15 },
    { metric: 'Efficiency Ratio (Exp/Rev)', value: `${(expRatio / 100).toFixed(2)}x`, target: '< 0.70x', delta: expRatio < 70 ? 'Healthy' : 'Monitor', good: expRatio < 70 },
    { metric: 'Average Order Value', value: formatCurrency(aov), target: '₹6,500', delta: `${aov >= 6500 ? '+' : ''}${(((aov - 6500) / 6500) * 100).toFixed(1)}%`, good: aov >= 6500 },
    { metric: 'Budget Variance (Ops)', value: `${opsVar >= 0 ? '+' : ''}${opsVar.toFixed(1)}%`, target: '≤ 0.0%', delta: opsVar <= 0 ? 'On Track' : 'Monitor', good: opsVar <= 0 },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {scorecard.map((item) => (
          <div key={item.metric} className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">
              {item.metric}
            </p>
            <p className="text-3xl font-extrabold text-slate-900 tabular-nums mb-2">{item.value}</p>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Target: {item.target}</span>
              <span
                className={`font-bold px-2.5 py-0.5 rounded-full ${
                  item.good ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                }`}
              >
                {item.delta}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
        <h2 className="text-base font-bold text-slate-900 mb-1">Operating Efficiency ({rangeLabel})</h2>
        <p className="text-xs text-slate-500 mb-4">Net profit margin trajectory across selected months (demo data)</p>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
              <YAxis axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} tick={{ fontSize: 11, fill: '#64748B' }} />
              <Tooltip formatter={(v: number) => `${v}%`} contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              <Bar dataKey="margin" name="Net Margin %" fill="#0EA5E9" radius={[6, 6, 0, 0]} maxBarSize={32} isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export const DocumentationPage: React.FC = () => (
  <div className="space-y-6 max-w-5xl">
    <section className="bg-slateNavy-900 text-white rounded-3xl p-7 sm:p-9 shadow-sm">
      <span className="inline-block text-[11px] font-semibold px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 mb-4">
        Independent Student / Concept Project Documentation
      </span>
      <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
        FinSight — Executive Financial Analytics Dashboard
      </h2>
      <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
        A SaaS analytics dashboard concept created by Surendra Reddy (B.Tech CSE – AI & ML, REVA University)
        demonstrating clean information architecture, tabular typography, interactive Recharts visualizations,
        and client-side CSV report exports using realistic sample financial data.
      </p>
    </section>

    <div className="grid md:grid-cols-3 gap-4">
      {[
        {
          icon: Compass,
          title: 'Problem Statement',
          body: 'Founders and analysts often juggle fragmented spreadsheets for revenue, costs, and P&L variance, making monthly executive decisions slow and error-prone.',
        },
        {
          icon: Target,
          title: 'Design Objectives',
          body: 'Deliver an uncluttered navy-and-white SaaS workspace with scannable KPIs, consistent color semantics, global date filters, and one-click CSV exports.',
        },
        {
          icon: LayoutGrid,
          title: 'Dashboard Structure',
          body: 'Persistent dark-navy navigation rail paired with 8 focused analytical modules: Overview, Revenue, Expenses, P&L, Monthly Reports, Transactions, Categories, and Performance.',
        },
      ].map((c) => (
        <div key={c.title} className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
          <c.icon className="w-5 h-5 text-brand-600 mb-3" />
          <h3 className="text-sm font-bold text-slate-900 mb-1.5">{c.title}</h3>
          <p className="text-xs text-slate-600 leading-relaxed">{c.body}</p>
        </div>
      ))}
    </div>

    <div className="grid md:grid-cols-2 gap-4">
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
        <h3 className="text-sm font-bold text-slate-900 mb-3">Data Visualization System</h3>
        <ul className="space-y-2 text-xs text-slate-600">
          {[
            'Area chart for Revenue, Expenses, and Net Profit trends',
            'Donut chart for annual Expense Allocation by cost center',
            'Grouped Bar chart for Current vs. Prior Year baseline',
            'Stacked Bar chart exposing monthly Cost Structure drift',
            'Composed Bar + Line chart correlating Net Profit & Margin %',
            'Horizontal Bar comparison of Budget vs. Actual spending',
          ].map((x) => (
            <li key={x} className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
              {x}
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm space-y-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
            <Code2 className="w-4 h-4 text-brand-600" /> Technologies Used
          </h3>
          <div className="flex flex-wrap gap-2">
            {['React 18', 'TypeScript', 'Vite 6', 'Tailwind CSS', 'Recharts', 'Lucide React', 'Framer Motion'].map(
              (t) => (
                <span key={t} className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 text-xs font-semibold">
                  {t}
                </span>
              )
            )}
          </div>
        </div>
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-600">
          <strong className="text-slate-900">Screenshots:</strong> Full-resolution views of Overview, Revenue, Expenses, P&L, Ledger, and Documentation are stored inside{' '}
          <code className="font-mono bg-white px-1 py-0.5 rounded border border-slate-200">screenshots/</code>.
        </div>
        <p className="text-[11px] text-slate-400">
          Note: All figures are simulated sample data created solely for portfolio demonstration.
        </p>
      </div>
    </div>
  </div>
);
