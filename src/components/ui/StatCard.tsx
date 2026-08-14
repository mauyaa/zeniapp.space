import React from 'react';
import { cn } from '../../utils/cn';

/** Retained for call-site compatibility; only the trend indicator is tinted. */
type Tone = 'emerald' | 'blue' | 'amber' | 'rose' | 'purple' | 'slate';
type Theme = 'dark' | 'light' | 'auto';

/**
 * Stat tile: label → value → caption.
 *
 * The value is ink, not a tone colour — a dashboard of five differently
 * coloured numbers reads as decoration rather than data. Tone only survives on
 * the trend delta, where the colour carries real meaning (up/down/neutral).
 * Values are tabular so columns of figures line up.
 */
export function StatCard({
  label,
  value,
  trend,
  caption,
  tone = 'emerald',
  compact = false,
  theme = 'auto',
}: {
  label: string;
  value: string | number;
  trend?: string;
  /** Context for the number, e.g. "LAST 30 DAYS". */
  caption?: string;
  tone?: Tone;
  compact?: boolean;
  theme?: Theme;
}) {
  const trendColors: Record<Tone, string> = {
    emerald: 'text-[var(--color-accent)]',
    blue: 'text-slate-600 dark:text-slate-300',
    amber: 'text-amber-700 dark:text-amber-300',
    rose: 'text-[var(--color-destructive)]',
    purple: 'text-slate-600 dark:text-slate-300',
    slate: 'text-slate-600 dark:text-slate-300',
  };

  const container =
    theme === 'dark'
      ? 'border-slate-800 bg-slate-900/60'
      : theme === 'light'
        ? 'border-line bg-white'
        : 'border-line bg-white dark:border-slate-800 dark:bg-slate-900/60';

  const valueColor =
    theme === 'dark'
      ? 'text-slate-100'
      : theme === 'light'
        ? 'text-ink'
        : 'text-ink dark:text-slate-100';

  return (
    <div className={cn('rounded-lg border p-5', container, compact && 'w-28 p-4 text-center')}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
          {label}
        </span>
        {!compact && trend && (
          <span className={cn('text-xs font-medium', trendColors[tone])}>{trend}</span>
        )}
      </div>
      <div
        className={cn(
          'tabular mt-2 font-semibold tracking-[-0.02em]',
          compact ? 'text-xl' : 'text-[2rem] leading-tight',
          valueColor
        )}
      >
        {value}
      </div>
      {caption && !compact && <div className="micro-caption mt-1.5">{caption}</div>}
    </div>
  );
}
