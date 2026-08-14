import React from 'react';
import { cn } from '../../utils/cn';

/**
 * SectionHeader — consistent page/section heading used across all portals.
 * Replaces the repeated eyebrow + title + subtitle + stats pattern.
 */

interface SectionHeaderProps {
  /** Small eyebrow label above the title */
  eyebrow?: string;
  /** Main heading */
  title: string;
  /** Supporting text below the title */
  subtitle?: string;
  /** Right-aligned actions (buttons etc.) */
  actions?: React.ReactNode;
  /** Content rendered below the title block (e.g. StatsBar) */
  children?: React.ReactNode;
  /** visual style */
  variant?: 'zeni' | 'system';
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  actions,
  children,
  variant = 'zeni',
  className,
}: SectionHeaderProps) {
  const isZeni = variant === 'zeni';

  return (
    <section className={cn('space-y-4', className)} aria-label={title}>
      {/* Accent label, no chrome — the eyebrow is type, not a badge. */}
      {eyebrow && (
        <span className={cn('eyebrow block', !isZeni && 'text-slate-400')}>{eyebrow}</span>
      )}

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div className="min-w-0">
          <h1
            className={cn(
              'text-[2rem] font-semibold leading-tight tracking-[-0.02em]',
              isZeni ? 'text-ink' : 'text-slate-100'
            )}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className={cn(
                'mt-2 text-sm max-w-xl',
                isZeni ? 'text-[var(--color-text-secondary)]' : 'text-slate-400'
              )}
            >
              {subtitle}
            </p>
          )}
        </div>
        {actions && (
          <div className="flex flex-wrap items-center gap-2 flex-shrink-0">{actions}</div>
        )}
      </div>

      {children}
    </section>
  );
}
