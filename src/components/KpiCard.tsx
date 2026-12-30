import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

interface KpiCardProps {
  label: string;
  value: string;
  delta: string;
  positive?: boolean;
  subtext: string;
  icon: React.FC<{ className?: string }>;
}

export const KpiCard: React.FC<KpiCardProps> = ({
  label,
  value,
  delta,
  positive = true,
  subtext,
  icon: Icon,
}) => (
  <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition">
    <div className="flex items-start justify-between gap-2 mb-3">
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{label}</p>
      <div className="w-9 h-9 rounded-xl bg-slate-100 text-brand-700 flex items-center justify-center shrink-0">
        <Icon className="w-4 h-4" />
      </div>
    </div>
    <p className="text-2xl font-extrabold text-slate-900 tabular-nums tracking-tight mb-2">
      {value}
    </p>
    <div className="flex items-center gap-2 text-xs">
      <span
        className={`inline-flex items-center gap-0.5 font-bold px-2 py-0.5 rounded-full whitespace-nowrap shrink-0 ${
          positive ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
        }`}
      >
        {positive ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
        {delta}
      </span>
      <span className="text-slate-400 truncate">{subtext}</span>
    </div>
  </div>
);
