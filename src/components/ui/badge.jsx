import React from 'react';
import { cn } from '../../lib/utils';

const badgeVariants = {
  default: 'inline-flex items-center rounded-full border px-3 py-1 text-[14px] font-bold uppercase tracking-[0.14em]',
  accent: 'theme-accent-badge bg-sky-300 text-slate-950',
  hero: 'theme-hero-chip border border-white/15 text-white/72',
  section: 'bg-sky-50 border border-sky-900/10 text-sky-900',
  muted: 'bg-slate-50 text-slate-600',
};

export function Badge({ className = '', variant = 'default', children, ...props }) {
  return (
    <span className={cn(badgeVariants.default, variant !== 'default' && badgeVariants[variant], className)} {...props}>
      {children}
    </span>
  );
}
