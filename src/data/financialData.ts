export type PageId =
  | 'overview'
  | 'revenue'
  | 'expenses'
  | 'pnl'
  | 'reports'
  | 'transactions'
  | 'categories'
  | 'performance'
  | 'docs';

export type DateRange = '3M' | '6M' | '12M';

export interface MonthlyMetric {
  month: string;
  quarter: string;
  revenue: number;
  expenses: number;
  profit: number;
  operatingCost: number;
  marketing: number;
  payroll: number;
  cloud: number;
  cogs: number;
  prevRevenue: number;
  orders: number;
  margin: number;
}

export interface RevenueChannel {
  channel: string;
  value: number;
  growth: number;
  color: string;
}

export interface ExpenseCategory {
  category: string;
  amount: number;
  budget: number;
  color: string;
}

export interface LedgerTransaction {
  id: string;
  date: string;
  entity: string;
  category: string;
  type: 'Revenue' | 'Expense';
  channel: string;
  amount: number;
  status: 'Settled' | 'Pending' | 'Reviewed';
}

export const MONTHLY_METRICS: MonthlyMetric[] = [
  { month: 'Jan', quarter: 'Q1', revenue: 420000, expenses: 295000, profit: 125000, operatingCost: 62000, marketing: 48000, payroll: 125000, cloud: 22000, cogs: 38000, prevRevenue: 365000, orders: 610, margin: 29.8 },
  { month: 'Feb', quarter: 'Q1', revenue: 455000, expenses: 308000, profit: 147000, operatingCost: 64000, marketing: 51000, payroll: 128000, cloud: 23000, cogs: 42000, prevRevenue: 390000, orders: 660, margin: 32.3 },
  { month: 'Mar', quarter: 'Q1', revenue: 510000, expenses: 332000, profit: 178000, operatingCost: 69000, marketing: 56000, payroll: 132000, cloud: 25000, cogs: 50000, prevRevenue: 432000, orders: 742, margin: 34.9 },
  { month: 'Apr', quarter: 'Q2', revenue: 492000, expenses: 325000, profit: 167000, operatingCost: 67000, marketing: 54000, payroll: 132000, cloud: 26000, cogs: 46000, prevRevenue: 440000, orders: 705, margin: 33.9 },
  { month: 'May', quarter: 'Q2', revenue: 548000, expenses: 348000, profit: 200000, operatingCost: 71000, marketing: 60000, payroll: 138000, cloud: 27000, cogs: 52000, prevRevenue: 468000, orders: 798, margin: 36.5 },
  { month: 'Jun', quarter: 'Q2', revenue: 595000, expenses: 370000, profit: 225000, operatingCost: 75000, marketing: 64000, payroll: 145000, cloud: 29000, cogs: 57000, prevRevenue: 512000, orders: 865, margin: 37.8 },
  { month: 'Jul', quarter: 'Q3', revenue: 572000, expenses: 362000, profit: 210000, operatingCost: 73000, marketing: 62000, payroll: 145000, cloud: 28000, cogs: 54000, prevRevenue: 520000, orders: 820, margin: 36.7 },
  { month: 'Aug', quarter: 'Q3', revenue: 625000, expenses: 386000, profit: 239000, operatingCost: 78000, marketing: 68000, payroll: 150000, cloud: 30000, cogs: 60000, prevRevenue: 548000, orders: 912, margin: 38.2 },
  { month: 'Sep', quarter: 'Q3', revenue: 668000, expenses: 405000, profit: 263000, operatingCost: 81000, marketing: 72000, payroll: 156000, cloud: 31000, cogs: 65000, prevRevenue: 575000, orders: 980, margin: 39.4 },
  { month: 'Oct', quarter: 'Q4', revenue: 712000, expenses: 422000, profit: 290000, operatingCost: 84000, marketing: 78000, payroll: 160000, cloud: 33000, cogs: 67000, prevRevenue: 610000, orders: 1044, margin: 40.7 },
  { month: 'Nov', quarter: 'Q4', revenue: 760000, expenses: 444000, profit: 316000, operatingCost: 88000, marketing: 82000, payroll: 168000, cloud: 35000, cogs: 71000, prevRevenue: 652000, orders: 1120, margin: 41.6 },
  { month: 'Dec', quarter: 'Q4', revenue: 815000, expenses: 468000, profit: 347000, operatingCost: 92000, marketing: 88000, payroll: 175000, cloud: 38000, cogs: 75000, prevRevenue: 698000, orders: 1205, margin: 42.6 },
];

export const REVENUE_CHANNELS: RevenueChannel[] = [
  { channel: 'SaaS Subscriptions', value: 3840000, growth: 24.5, color: '#1E3A8A' },
  { channel: 'Enterprise Licenses', value: 1620000, growth: 18.2, color: '#2563EB' },
  { channel: 'API Usage Tiers', value: 980000, growth: 31.8, color: '#0EA5E9' },
  { channel: 'Advisory Services', value: 727000, growth: 9.4, color: '#64748B' },
];

export function computeExpenseCategories(data: MonthlyMetric[]): ExpenseCategory[] {
  const scale = data.length / MONTHLY_METRICS.length;
  const payroll = data.reduce((s, d) => s + d.payroll, 0);
  const ops = data.reduce((s, d) => s + d.operatingCost, 0);
  const marketing = data.reduce((s, d) => s + d.marketing, 0);
  const cogs = data.reduce((s, d) => s + d.cogs, 0);
  const cloud = data.reduce((s, d) => s + d.cloud, 0);

  return [
    { category: 'Payroll & Benefits', amount: payroll, budget: Math.round(1800000 * scale), color: '#0F172A' },
    { category: 'Operations & Admin', amount: ops, budget: Math.round(900000 * scale), color: '#1E3A8A' },
    { category: 'Marketing & Growth', amount: marketing, budget: Math.round(820000 * scale), color: '#2563EB' },
    { category: 'Cost of Goods (COGS)', amount: cogs, budget: Math.round(680000 * scale), color: '#0EA5E9' },
    { category: 'Cloud & Infrastructure', amount: cloud, budget: Math.round(360000 * scale), color: '#38BDF8' },
  ];
}

export const EXPENSE_CATEGORIES: ExpenseCategory[] = computeExpenseCategories(MONTHLY_METRICS);

export const SAMPLE_LEDGER: LedgerTransaction[] = [
  { id: 'FS-9012', date: '2026-12-29', entity: 'Northstar Systems (Sample)', category: 'Enterprise Licenses', type: 'Revenue', channel: 'Wire Transfer', amount: 145000, status: 'Settled' },
  { id: 'FS-9011', date: '2026-12-28', entity: 'CloudScale Hosting (Sample)', category: 'Cloud & Infrastructure', type: 'Expense', channel: 'Corp Card', amount: -38000, status: 'Settled' },
  { id: 'FS-9010', date: '2026-12-27', entity: 'Monthly SaaS Renewals Batch', category: 'SaaS Subscriptions', type: 'Revenue', channel: 'Auto-Billing', amount: 268500, status: 'Settled' },
  { id: 'FS-9009', date: '2026-12-24', entity: 'Engineering & Design Payroll', category: 'Payroll & Benefits', type: 'Expense', channel: 'Direct Deposit', amount: -175000, status: 'Settled' },
  { id: 'FS-9008', date: '2026-12-22', entity: 'Digital Acquisition Campaign', category: 'Marketing & Growth', type: 'Expense', channel: 'Ad Spend', amount: -52400, status: 'Reviewed' },
  { id: 'FS-9007', date: '2026-12-20', entity: 'Helios Retail Analytics (Sample)', category: 'API Usage Tiers', type: 'Revenue', channel: 'Invoice #442', amount: 88400, status: 'Pending' },
  { id: 'FS-9006', date: '2026-12-18', entity: 'Office Lease & Utilities', category: 'Operations & Admin', type: 'Expense', channel: 'ACH Debit', amount: -61500, status: 'Settled' },
  { id: 'FS-9005', date: '2026-12-15', entity: 'Meridian FinTech Cohort (Sample)', category: 'Advisory Services', type: 'Revenue', channel: 'Wire Transfer', amount: 64200, status: 'Settled' },
  { id: 'FS-9004', date: '2026-12-12', entity: 'Data Vendor Licensing', category: 'Cost of Goods (COGS)', type: 'Expense', channel: 'Invoice #812', amount: -44000, status: 'Settled' },
  { id: 'FS-9003', date: '2026-12-09', entity: 'Annual Starter Plan Cohort', category: 'SaaS Subscriptions', type: 'Revenue', channel: 'Auto-Billing', amount: 112900, status: 'Settled' },
  { id: 'FS-9002', date: '2026-12-06', entity: 'Partner Summit Sponsorship', category: 'Marketing & Growth', type: 'Expense', channel: 'Corp Card', amount: -29600, status: 'Pending' },
  { id: 'FS-9001', date: '2026-12-02', entity: 'Kite Logistics API Tier (Sample)', category: 'API Usage Tiers', type: 'Revenue', channel: 'Wire Transfer', amount: 73000, status: 'Settled' },
];

export const PERFORMANCE_SCORECARD = [
  { metric: 'Net Profit Margin', value: '37.9%', target: '35.0%', delta: '+2.9%', good: true },
  { metric: 'Operating Expense Ratio', value: '62.1%', target: '65.0%', delta: '-2.9%', good: true },
  { metric: 'YoY Revenue Growth', value: '18.2%', target: '15.0%', delta: '+3.2%', good: true },
  { metric: 'Burn Multiple (Efficiency)', value: '0.62x', target: '< 1.0x', delta: 'Healthy', good: true },
  { metric: 'Average Order Value', value: '₹6,912', target: '₹6,500', delta: '+6.3%', good: true },
  { metric: 'Budget Variance (Ops)', value: '+3.2%', target: '≤ 0.0%', delta: 'Monitor', good: false },
];

export function formatCurrency(value: number, compact = false): string {
  const abs = Math.abs(value);
  if (compact) {
    if (abs >= 10000000) return `${value < 0 ? '-' : ''}₹${(abs / 10000000).toFixed(2)}Cr`;
    if (abs >= 100000) return `${value < 0 ? '-' : ''}₹${(abs / 100000).toFixed(2)}L`;
    if (abs >= 1000) return `${value < 0 ? '-' : ''}₹${(abs / 1000).toFixed(1)}k`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

export function exportCsvReport(filename: string, headers: string[], rows: (string | number)[][]) {
  const escape = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
  const csv = [headers.map(escape).join(','), ...rows.map((r) => r.map(escape).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
