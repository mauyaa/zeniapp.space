import React from 'react';
import { Link } from 'react-router-dom';
import { Eyebrow } from '../ds';

/**
 * Closing band: restate the offer, repeat the primary CTA in the same words as
 * the nav, and add the risk-reducer.
 */
export function ClosingCta() {
  return (
    <section className="border-y border-line bg-subtle py-16 md:py-[120px]">
      <div className="mx-auto max-w-narrow px-6 text-center">
        <Eyebrow>Get started</Eyebrow>
        <h2 className="mt-4">Start with homes that are actually real</h2>
        <p className="mx-auto mt-4 max-w-prose text-[var(--color-text-secondary)]">
          Search verified listings across Nairobi, message agents in-app, and book viewings with a
          record behind them.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link
            to="/register"
            className="inline-flex items-center rounded-md bg-ink px-6 py-3.5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-px hover:bg-ink-hover hover:shadow-sm"
          >
            Create a free account
          </Link>
          <Link
            to="/explore"
            className="inline-flex items-center rounded-md border border-line bg-white px-6 py-3.5 text-sm font-medium text-ink transition-colors duration-200 hover:bg-white/60"
          >
            Browse listings
          </Link>
        </div>

        <p className="micro-caption mt-6">Free — no card required</p>
      </div>
    </section>
  );
}
