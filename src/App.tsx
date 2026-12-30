import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  BarChart3,
  BookOpen,
  Calendar,
  CreditCard,
  Download,
  FileSpreadsheet,
  LayoutDashboard,
  Layers,
  ListFilter,
  Menu,
  Scale,
  TrendingUp,
  X,
} from 'lucide-react';
import { FinSightLogo } from './components/FinSightLogo';
import {
  ExpensesPage,
  OverviewPage,
  PnLPage,
  RevenuePage,
} from './pages/AnalyticsPages';
import {
  CategorySpendingPage,
  DocumentationPage,
  MonthlyReportsPage,
  PerformancePage,
  TransactionAnalyticsPage,
} from './pages/ReportPages';
import {
  MONTHLY_METRICS,
  exportCsvReport,
  type DateRange,
  type PageId,
} from './data/financialData';

const NAV_ITEMS: { id: PageId; label: string; icon: React.FC<{ className?: string }>; section: string }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, section: 'Analytics' },
  { id: 'revenue', label: 'Revenue Analytics', icon: TrendingUp, section: 'Analytics' },
  { id: 'expenses', label: 'Expense Analytics', icon: CreditCard, section: 'Analytics' },
  { id: 'pnl', label: 'Profit & Loss', icon: Scale, section: 'Analytics' },
  { id: 'reports', label: 'Monthly Reports', icon: FileSpreadsheet, section: 'Operations' },
  { id: 'transactions', label: 'Transaction Analytics', icon: ListFilter, section: 'Operations' },
  { id: 'categories', label: 'Category Spending', icon: Layers, section: 'Operations' },
  { id: 'performance', label: 'Performance', icon: Activity, section: 'Operations' },
  { id: 'docs', label: 'Project Docs', icon: BookOpen, section: 'Reference' },
];

const TITLES: Record<PageId, { title: string; subtitle: string }> = {
  overview: { title: 'Executive Overview', subtitle: 'Consolidated financial KPIs, trends & cost allocation' },
  revenue: { title: 'Revenue Analytics', subtitle: 'Channel mix, invoice volume & YoY trajectory' },
  expenses: { title: 'Expense Analytics', subtitle: 'Operating cost structure & budget variance' },
  pnl: { title: 'Profit & Loss Statement', subtitle: 'Simulated income statement & margin efficiency' },
  reports: { title: 'Monthly Reports', subtitle: 'Downloadable CSV snapshots for each fiscal period' },
  transactions: { title: 'Transaction Analytics', subtitle: 'Searchable, filterable financial ledger' },
  categories: { title: 'Category-wise Spending', subtitle: 'Budget utilization across operational cost centers' },
  performance: { title: 'Financial Performance', subtitle: 'Target scorecards & quarterly operating efficiency' },
  docs: { title: 'Project Documentation', subtitle: 'Problem statement, structure, visual system & tech stack' },
};

export default function App() {
  const [page, setPage] = useState<PageId>(() => {
    const p = new URLSearchParams(window.location.search).get('page') as PageId | null;
    return p && p in TITLES ? p : 'overview';
  });
  const [range, setRange] = useState<DateRange>('12M');
  const [mobileOpen, setMobileOpen] = useState(false);

  const filteredData = useMemo(() => {
    if (range === '3M') return MONTHLY_METRICS.slice(-3);
    if (range === '6M') return MONTHLY_METRICS.slice(-6);
    return MONTHLY_METRICS;
  }, [range]);

  const rangeLabel = range === '3M' ? 'Last 3 Months' : range === '6M' ? 'Last 6 Months' : 'FY 2026 (12M)';
  const currentMeta = TITLES[page];

  const handleSelectPage = (id: PageId) => {
    setPage(id);
    setMobileOpen(false);
  };

  const renderPage = () => {
    switch (page) {
      case 'overview':
        return <OverviewPage data={filteredData} rangeLabel={rangeLabel} />;
      case 'revenue':
        return <RevenuePage data={filteredData} rangeLabel={rangeLabel} />;
      case 'expenses':
        return <ExpensesPage data={filteredData} rangeLabel={rangeLabel} />;
      case 'pnl':
        return <PnLPage data={filteredData} rangeLabel={rangeLabel} />;
      case 'reports':
        return <MonthlyReportsPage data={filteredData} />;
      case 'transactions':
        return <TransactionAnalyticsPage />;
      case 'categories':
        return <CategorySpendingPage data={filteredData} rangeLabel={rangeLabel} />;
      case 'performance':
        return <PerformancePage data={filteredData} rangeLabel={rangeLabel} />;
      case 'docs':
        return <DocumentationPage />;
    }
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-slateNavy-900 text-slate-300">
      <div className="h-16 px-5 flex items-center justify-between border-b border-white/10">
        <FinSightLogo dark />
        <button
          onClick={() => setMobileOpen(false)}
          aria-label="Close navigation"
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto thin-scroll px-3 py-4 space-y-5">
        {['Analytics', 'Operations', 'Reference'].map((section) => (
          <div key={section}>
            <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
              {section}
            </p>
            <div className="space-y-1">
              {NAV_ITEMS.filter((n) => n.section === section).map((item) => {
                const active = page === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelectPage(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition ${
                      active
                        ? 'bg-brand-600 text-white shadow-sm'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <item.icon className={`w-4 h-4 shrink-0 ${active ? 'text-white' : 'text-slate-400'}`} />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10">
        <div className="rounded-xl bg-white/5 p-3 text-[11px] space-y-1">
          <div className="flex items-center gap-1.5 text-sky-300 font-semibold">
            <BarChart3 className="w-3.5 h-3.5" /> Concept Dataset
          </div>
          <p className="text-slate-400 leading-snug">
            Sample FY26 data created by Surendra Reddy. No real company accounts.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: -270 }}
              animate={{ x: 0 }}
              exit={{ x: -270 }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="relative w-64 max-w-[82vw] h-full z-10 shadow-2xl"
            >
              {sidebarContent}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-extrabold text-slate-900 leading-tight truncate">
                  {currentMeta.title}
                </h1>
                <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-sky-50 text-brand-700 border border-sky-200">
                  Demo Data
                </span>
              </div>
              <p className="text-xs text-slate-500 truncate hidden sm:block">
                {currentMeta.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Global Date Range Switcher */}
            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200">
              <Calendar className="w-3.5 h-3.5 text-slate-400 ml-1.5 hidden sm:block" />
              {(['3M', '6M', '12M'] as DateRange[]).map((r) => (
                <button
                  key={r}
                  onClick={() => setRange(r)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                    range === r
                      ? 'bg-slateNavy-900 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <button
              onClick={() =>
                exportCsvReport(
                  `finsight-${range.toLowerCase()}-summary.csv`,
                  ['Month', 'Revenue', 'Expenses', 'Profit', 'Margin %'],
                  filteredData.map((d) => [d.month, d.revenue, d.expenses, d.profit, d.margin])
                )
              }
              className="px-3 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-sm transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Export CSV</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-[1440px] w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${page}-${range}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
