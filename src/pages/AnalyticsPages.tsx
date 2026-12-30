import React from 'react';
import {
  Activity,
  DollarSign,
  Download,
  Percent,
  TrendingDown,
  TrendingUp,
  Wallet,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { KpiCard } from '../components/KpiCard';
import {
  REVENUE_CHANNELS,
  computeExpenseCategories,
  exportCsvReport,
  formatCurrency,
  type MonthlyMetric,
} from '../data/financialData';

interface Props {
  data: MonthlyMetric[];
  rangeLabel: string;
}

export const OverviewPage: React.FC<Props> = ({ data, rangeLabel }) => {
  const totalRevenue = data.reduce((s, d) => s + d.revenue, 0);
  const totalExpenses = data.reduce((s, d) => s + d.expenses, 0);
  const netProfit = totalRevenue - totalExpenses;
  const marginNum = totalRevenue ? (netProfit / totalRevenue) * 100 : 0;
  const margin = marginNum.toFixed(1);
  const expenseRatio = totalRevenue ? ((totalExpenses / totalRevenue) * 100).toFixed(1) : '0.0';
  const marginVsTarget = marginNum - 35.0;
  const prevRev = data.reduce((s, d) => s + d.prevRevenue, 0);
  const revGrowth = prevRev ? (((totalRevenue - prevRev) / prevRev) * 100).toFixed(1) : '0.0';
  const expenseCategories = computeExpenseCategories(data);
  const profitTargetDelta = ((netProfit / (totalRevenue * 0.35) - 1) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard
          label="Total Revenue"
          value={formatCurrency(totalRevenue, true)}
          delta={`${Number(revGrowth) >= 0 ? '+' : ''}${revGrowth}%`}
          positive={Number(revGrowth) >= 0}
          subtext={`vs prior ${data.length}M`}
          icon={DollarSign}
        />
        <KpiCard
          label="Total Expenses"
          value={formatCurrency(totalExpenses, true)}
          delta={`${expenseRatio}% ratio`}
          positive={Number(expenseRatio) <= 65}
          subtext="of gross revenue"
          icon={TrendingDown}
        />
        <KpiCard
          label="Net Profit"
          value={formatCurrency(netProfit, true)}
          delta={`${Number(profitTargetDelta) >= 0 ? '+' : ''}${profitTargetDelta}%`}
          positive={Number(profitTargetDelta) >= 0}
          subtext="vs 35% margin goal"
          icon={Wallet}
        />
        <KpiCard
          label="Profit Margin"
          value={`${margin}%`}
          delta={`${marginVsTarget >= 0 ? '+' : ''}${marginVsTarget.toFixed(1)} pts`}
          positive={marginVsTarget >= 0}
          subtext="target 35.0%"
          icon={Percent}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Revenue vs Expenses Area Chart */}
        <div className="xl:col-span-2 bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">Revenue, Expenses & Profit</h2>
              <p className="text-xs text-slate-500">Monthly comparison across {rangeLabel}</p>
            </div>
            <button
              onClick={() =>
                exportCsvReport(
                  'finsight-overview.csv',
                  ['Month', 'Revenue', 'Expenses', 'Net Profit', 'Margin %'],
                  data.map((d) => [d.month, d.revenue, d.expenses, d.profit, d.margin])
                )
              }
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 transition"
            >
              <Download className="w-3.5 h-3.5" /> CSV
            </button>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="profFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0EA5E9" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#0EA5E9" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: '#64748B' }}
                  tickFormatter={(v) => `₹${v / 1000}k`}
                />
                <Tooltip
                  formatter={(v: number) => formatCurrency(v)}
                  contentStyle={{ borderRadius: 12, border: '1px solid #E2E8F0', fontSize: 12 }}
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#1E3A8A" strokeWidth={2.5} fill="url(#revFill)" isAnimationActive={false} />
                <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#64748B" strokeWidth={2} fill="transparent" strokeDasharray="4 4" isAnimationActive={false} />
                <Area type="monotone" dataKey="profit" name="Net Profit" stroke="#0EA5E9" strokeWidth={2.5} fill="url(#profFill)" isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Expense Breakdown Donut */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm flex flex-col">
          <h2 className="text-base font-bold text-slate-900">Expense Breakdown</h2>
          <p className="text-xs text-slate-500 mb-3">Cost allocation ({rangeLabel}, demo)</p>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseCategories}
                  dataKey="amount"
                  nameKey="category"
                  innerRadius={52}
                  outerRadius={78}
                  paddingAngle={2}
                  isAnimationActive={false}
                >
                  {expenseCategories.map((c) => (
                    <Cell key={c.category} fill={c.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: number) => formatCurrency(v)} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 space-y-2 text-xs">
            {expenseCategories.map((c) => (
              <div key={c.category} className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-slate-600 truncate">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: c.color }} />
                  {c.category}
                </span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {formatCurrency(c.amount, true)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Monthly Comparison Bar */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
        <div className="mb-4">
          <h2 className="text-base font-bold text-slate-900">Monthly Revenue Comparison</h2>
          <p className="text-xs text-slate-500">Current period vs. prior year baseline</p>
        </div>
        <div className="h-60">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} barGap={6}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748B' }} tickFormatter={(v) => `₹${v / 1000}k`} />
              <Tooltip formatter={(v: number) => formatCurrency(v)} contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="prevRevenue" name="Prior Year" fill="#CBD5E1" radius={[6, 6, 0, 0]} maxBarSize={22} isAnimationActive={false} />
              <Bar dataKey="revenue" name="Current Year" fill="#1E3A8A" radius={[6, 6, 0, 0]} maxBarSize={22} isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export const RevenuePage: React.FC<Props> = ({ data, rangeLabel }) => {
  const totalRev = data.reduce((s, d) => s + d.revenue, 0);
  const prevRev = data.reduce((s, d) => s + d.prevRevenue, 0);
  const yoyGrowth = prevRev ? (((totalRev - prevRev) / prevRev) * 100).toFixed(1) : '0.0';
  const totalOrders = data.reduce((s, d) => s + d.orders, 0);
  const avgOrder = totalOrders ? Math.round(totalRev / totalOrders) : 0;
  const dealVsTarget = (((avgOrder - 6500) / 6500) * 100).toFixed(1);
  const channelScale = data.length / 12;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <KpiCard label="Gross Revenue" value={formatCurrency(totalRev, true)} delta={`${Number(yoyGrowth) >= 0 ? '+' : ''}${yoyGrowth}%`} positive={Number(yoyGrowth) >= 0} subtext={`vs prior ${data.length}M`} icon={TrendingUp} />
        <KpiCard label="Total Orders / Invoices" value={totalOrders.toLocaleString('en-IN')} delta={`${Math.round(totalOrders / data.length)} / mo`} positive subtext={rangeLabel} icon={Activity} />
        <KpiCard label="Average Deal Value" value={formatCurrency(avgOrder)} delta={`${Number(dealVsTarget) >= 0 ? '+' : ''}${dealVsTarget}%`} positive={Number(dealVsTarget) >= 0} subtext="vs ₹6,500 target" icon={DollarSign} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
          <h2 className="text-base font-bold text-slate-900 mb-1">Revenue Trend Trajectory</h2>
          <p className="text-xs text-slate-500 mb-4">Current revenue vs. previous year curve</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748B' }} tickFormatter={(v) => `₹${v / 1000}k`} />
                <Tooltip formatter={(v: number) => formatCurrency(v)} contentStyle={{ borderRadius: 12, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="revenue" name="Current Revenue" stroke="#2563EB" strokeWidth={3} dot={{ r: 3.5 }} isAnimationActive={false} />
                <Line type="monotone" dataKey="prevRevenue" name="Prior Year" stroke="#94A3B8" strokeWidth={2} strokeDasharray="5 5" dot={false} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">Revenue by Channel</h2>
            <p className="text-xs text-slate-500">Scaled product mix ({rangeLabel}, demo)</p>
          </div>
          {REVENUE_CHANNELS.map((ch) => {
            const totalAll = REVENUE_CHANNELS.reduce((s, r) => s + r.value, 0);
            const pct = Math.round((ch.value / totalAll) * 100);
            const scaledVal = Math.round(ch.value * channelScale);
            return (
              <div key={ch.channel} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-800">{ch.channel}</span>
                  <span className="font-mono font-bold text-slate-900">{formatCurrency(scaledVal, true)}</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${pct}%`, background: ch.color }} />
                </div>
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>{pct}% share</span>
                  <span className="text-emerald-600 font-semibold">+{ch.growth}% YoY</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const ExpensesPage: React.FC<Props> = ({ data, rangeLabel }) => {
  const totalExp = data.reduce((s, d) => s + d.expenses, 0);
  const totalRev = data.reduce((s, d) => s + d.revenue, 0);
  const payrollSum = data.reduce((s, d) => s + d.payroll, 0);
  const marketingSum = data.reduce((s, d) => s + d.marketing, 0);
  const expenseCategories = computeExpenseCategories(data);
  const payrollShare = totalExp ? Math.round((payrollSum / totalExp) * 100) : 0;
  const marketingShare = totalExp ? ((marketingSum / totalExp) * 100).toFixed(1) : '0.0';
  const expRatio = totalRev ? ((totalExp / totalRev) * 100).toFixed(1) : '0.0';

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <KpiCard label="Total Operating Spend" value={formatCurrency(totalExp, true)} delta={`${expRatio}% of rev`} positive={Number(expRatio) <= 65} subtext={rangeLabel} icon={TrendingDown} />
        <KpiCard label="Payroll & Benefits" value={formatCurrency(payrollSum, true)} delta={`${payrollShare}% of spend`} positive subtext="within budget" icon={Wallet} />
        <KpiCard label="Marketing Investment" value={formatCurrency(marketingSum, true)} delta={`${marketingShare}% of spend`} positive subtext="growth allocation" icon={Activity} />
      </div>

      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
        <h2 className="text-base font-bold text-slate-900 mb-1">Stacked Cost Structure</h2>
        <p className="text-xs text-slate-500 mb-4">Monthly breakdown by cost bucket ({rangeLabel})</p>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748B' }} tickFormatter={(v) => `₹${v / 1000}k`} />
              <Tooltip formatter={(v: number) => formatCurrency(v)} contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="payroll" name="Payroll" stackId="a" fill="#0F172A" isAnimationActive={false} />
              <Bar dataKey="operatingCost" name="Operations" stackId="a" fill="#1E3A8A" isAnimationActive={false} />
              <Bar dataKey="marketing" name="Marketing" stackId="a" fill="#2563EB" isAnimationActive={false} />
              <Bar dataKey="cogs" name="COGS" stackId="a" fill="#0EA5E9" isAnimationActive={false} />
              <Bar dataKey="cloud" name="Cloud" stackId="a" fill="#93C5FD" radius={[6, 6, 0, 0]} isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
        <h2 className="text-base font-bold text-slate-900 mb-4">Budget vs. Actual Spend ({rangeLabel})</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[11px]">
                <th className="py-2.5 pr-4">Category</th>
                <th className="py-2.5 px-4 text-right">Budget</th>
                <th className="py-2.5 px-4 text-right">Actual</th>
                <th className="py-2.5 px-4 text-right">Variance</th>
                <th className="py-2.5 pl-4">Utilization</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {expenseCategories.map((c) => {
                const variance = c.amount - c.budget;
                const pct = Math.min(115, Math.round((c.amount / c.budget) * 100));
                const over = variance > 0;
                return (
                  <tr key={c.category} className="hover:bg-slate-50">
                    <td className="py-3 pr-4 font-semibold text-slate-900">{c.category}</td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-600">{formatCurrency(c.budget)}</td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-slate-900">{formatCurrency(c.amount)}</td>
                    <td className={`py-3 px-4 text-right font-mono tabular-nums font-bold ${over ? 'text-rose-600' : 'text-emerald-600'}`}>
                      {over ? '+' : ''}{formatCurrency(variance)}
                    </td>
                    <td className="py-3 pl-4 min-w-[140px]">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${over ? 'bg-rose-500' : 'bg-brand-600'}`}
                            style={{ width: `${Math.min(100, pct)}%` }}
                          />
                        </div>
                        <span className="font-mono text-[11px] text-slate-600 w-9 text-right">{pct}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export const PnLPage: React.FC<Props> = ({ data, rangeLabel }) => {
  const rev = data.reduce((s, d) => s + d.revenue, 0);
  const cogs = data.reduce((s, d) => s + d.cogs, 0);
  const gross = rev - cogs;
  const payroll = data.reduce((s, d) => s + d.payroll, 0);
  const marketing = data.reduce((s, d) => s + d.marketing, 0);
  const ops = data.reduce((s, d) => s + d.operatingCost, 0);
  const cloud = data.reduce((s, d) => s + d.cloud, 0);
  const totalOpex = payroll + marketing + ops + cloud;
  const ebitda = gross - totalOpex;
  const tax = Math.round(ebitda * 0.22);
  const netAfterTax = ebitda - tax;

  const lines = [
    { label: 'Total Revenue', val: rev, indent: false, bold: true, accent: 'text-slate-900' },
    { label: 'Less: Cost of Goods Sold (COGS)', val: -cogs, indent: true, bold: false, accent: 'text-slate-600' },
    { label: 'Gross Profit', val: gross, indent: false, bold: true, accent: 'text-brand-700' },
    { label: 'Payroll & Benefits', val: -payroll, indent: true, bold: false, accent: 'text-slate-600' },
    { label: 'Operations & Administration', val: -ops, indent: true, bold: false, accent: 'text-slate-600' },
    { label: 'Marketing & Growth', val: -marketing, indent: true, bold: false, accent: 'text-slate-600' },
    { label: 'Cloud & Infrastructure', val: -cloud, indent: true, bold: false, accent: 'text-slate-600' },
    { label: 'Total Operating Expenses', val: -totalOpex, indent: false, bold: true, accent: 'text-slate-800' },
    { label: 'Operating Income (EBITDA)', val: ebitda, indent: false, bold: true, accent: 'text-brand-800' },
    { label: 'Estimated Corporate Tax (22%)', val: -tax, indent: true, bold: false, accent: 'text-slate-600' },
    { label: 'Net Profit After Tax', val: netAfterTax, indent: false, bold: true, accent: 'text-emerald-700' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
        <h2 className="text-base font-bold text-slate-900 mb-1">Profit & Margin Dynamics</h2>
        <p className="text-xs text-slate-500 mb-4">Net profit (bars) and net margin % (line) across {rangeLabel}</p>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B' }} />
              <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748B' }} tickFormatter={(v) => `₹${v / 1000}k`} />
              <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748B' }} tickFormatter={(v) => `${v}%`} />
              <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar yAxisId="left" dataKey="profit" name="Net Profit (₹)" fill="#1E3A8A" radius={[6, 6, 0, 0]} maxBarSize={28} isAnimationActive={false} />
              <Line yAxisId="right" type="monotone" dataKey="margin" name="Margin (%)" stroke="#0EA5E9" strokeWidth={2.5} dot={{ r: 3.5 }} isAnimationActive={false} />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">Income Statement Summary (Simulated P&L)</h2>
            <p className="text-xs text-slate-500">Aggregated for selected window ({rangeLabel})</p>
          </div>
          <button
            onClick={() =>
              exportCsvReport(
                'finsight-pnl-statement.csv',
                ['Line Item', 'Amount (INR)', '% of Revenue'],
                lines.map((l) => [l.label, l.val, `${((l.val / rev) * 100).toFixed(1)}%`])
              )
            }
            className="px-3.5 py-2 rounded-xl bg-slateNavy-900 hover:bg-brand-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition"
          >
            <Download className="w-3.5 h-3.5" /> Export P&L CSV
          </button>
        </div>
        <div className="divide-y divide-slate-100 text-sm">
          {lines.map((l) => (
            <div
              key={l.label}
              className={`flex items-center justify-between py-2.5 ${l.indent ? 'pl-5' : ''} ${
                l.bold ? 'bg-slate-50/80 px-3 rounded-lg my-0.5' : ''
              }`}
            >
              <span className={`${l.bold ? 'font-bold' : 'font-normal'} ${l.accent}`}>{l.label}</span>
              <div className="flex items-center gap-6">
                <span className={`font-mono tabular-nums ${l.bold ? 'font-bold' : ''} ${l.accent}`}>
                  {formatCurrency(l.val)}
                </span>
                <span className="font-mono text-xs text-slate-400 w-14 text-right">
                  {((l.val / rev) * 100).toFixed(1)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
