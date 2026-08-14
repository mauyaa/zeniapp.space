import React from 'react';
import clsx from 'clsx';

/**
 * Design-system primitives.
 *
 * These encode the rules that are easy to drift from — section rhythm, the
 * eyebrow label, pill and card treatment — so screens compose them rather than
 * re-deriving spacing and colour by hand.
 */

/** Small accent label that opens every major section. */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={clsx('eyebrow', className)}>{children}</div>;
}

/** Status marker: BETA, Live, Verified, Free to use. */
export function Pill({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-pill border px-3.5 py-1.5 text-xs font-medium',
        'border-accent-line bg-accent-wash text-ink',
        className
      )}
    >
      {children}
    </span>
  );
}

/**
 * Page section with the standard vertical rhythm (120px desktop, 64px mobile)
 * and the 1200px container. The generosity is the look — don't compress it.
 */
export function Section({
  id,
  children,
  width = 'container',
  tone = 'default',
  className,
}: {
  id?: string;
  children: React.ReactNode;
  width?: 'container' | 'narrow' | 'prose';
  /** `bone` is the warm, grained surface used for story sections. */
  tone?: 'default' | 'subtle' | 'bone';
  className?: string;
}) {
  const maxWidth = {
    container: 'max-w-container',
    narrow: 'max-w-narrow',
    prose: 'max-w-prose',
  }[width];

  return (
    <section
      id={id}
      className={clsx(
        'scroll-mt-24 py-16 md:py-[120px]',
        tone === 'subtle' && 'bg-subtle',
        tone === 'bone' && 'surface-bone grain border-y border-[var(--color-bone-border)]',
        className
      )}
    >
      <div className={clsx('mx-auto px-6', maxWidth)}>{children}</div>
    </section>
  );
}

/**
 * Eyebrow with a track number, set like the liner notes on a sleeve.
 * Gives a run of sections an audible count rather than a flat repeat.
 */
export function EyebrowNumbered({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <div className="eyebrow eyebrow-numbered">
      <span className="idx" aria-hidden="true">
        {index}
      </span>
      <span>{children}</span>
    </div>
  );
}

/** Section heading block: eyebrow, title, optional supporting line. */
export function SectionHead({
  eyebrow,
  title,
  children,
  className,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={clsx('max-w-narrow', className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4">{title}</h2>
      {children && <p className="mt-4 text-[var(--color-text-secondary)]">{children}</p>}
    </div>
  );
}

/** Surface card: hairline border, 12px radius, lift on hover when linked. */
export function Card({
  children,
  interactive = false,
  className,
}: {
  children: React.ReactNode;
  interactive?: boolean;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        'rounded-lg border border-line bg-white p-6',
        interactive &&
          'transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-line hover:shadow-md',
        className
      )}
    >
      {children}
    </div>
  );
}

/** Label → value → micro-caption. Values are tabular so columns align. */
export function StatTile({
  label,
  value,
  caption,
}: {
  label: string;
  value: string;
  caption?: string;
}) {
  return (
    <div>
      <div className="text-xs font-medium uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
        {label}
      </div>
      <div className="tabular mt-2 text-[2rem] font-semibold leading-tight tracking-[-0.02em] text-ink">
        {value}
      </div>
      {caption && <div className="micro-caption mt-1.5">{caption}</div>}
    </div>
  );
}
