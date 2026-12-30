import React from 'react';

export const FinSightLogo: React.FC<{ collapsed?: boolean; dark?: boolean }> = ({
  collapsed = false,
  dark = true,
}) => (
  <div className="inline-flex items-center gap-2.5 select-none">
    <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <rect width="36" height="36" rx="10" fill={dark ? '#2563EB' : '#0F172A'} />
      <rect x="8" y="20" width="4.5" height="8" rx="1.5" fill="#93C5FD" />
      <rect x="15.5" y="14" width="4.5" height="14" rx="1.5" fill="#FFFFFF" />
      <rect x="23" y="9" width="4.5" height="19" rx="1.5" fill="#38BDF8" />
    </svg>
    {!collapsed && (
      <div className="leading-none">
        <span className={`text-lg font-extrabold tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>
          Fin<span className={dark ? 'text-sky-400' : 'text-brand-600'}>Sight</span>
        </span>
        <span className={`block text-[10px] font-medium tracking-wide uppercase mt-0.5 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
          Analytics Suite
        </span>
      </div>
    )}
  </div>
);
