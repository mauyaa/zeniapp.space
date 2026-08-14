import React from 'react';
import { ShieldCheck, Info } from 'lucide-react';

type Props = {
  neighborhood?: string;
  /** Whether this listing passed Zeni's pre-publication review. */
  verified?: boolean;
};

/**
 * What Zeni actually checked for this listing — and what it did not.
 *
 * This component previously rendered a hardcoded table of per-neighbourhood
 * "safety", water, power and parking ratings, with verdicts like "exercise
 * caution after 8pm" and "gated estates recommended" attached to named Nairobi
 * areas. None of it was sourced, dated, or computed from anything: it was a
 * literal in the bundle. Publishing unsourced safety scores about real
 * neighbourhoods is both a credibility problem and a discrimination risk, so
 * the dataset was removed rather than restyled.
 *
 * What replaces it is deliberately narrow: the listing model currently records
 * a single `verified` boolean, so that is the only claim that can honestly be
 * made here. The "not checked" list keeps the promise precise — Kenya's land
 * registry digitisation is still being rolled out, so a blanket "title deed
 * verified" claim would not be defensible on every listing.
 */
export function NeighborhoodTrust({ neighborhood, verified }: Props) {
  const checked = verified
    ? [
        'Agent identity checked before they could publish',
        'Listing details reviewed by Zeni before going live',
      ]
    : [];

  const notChecked = ['Independent land-registry search', 'Physical inspection of the property'];

  return (
    <div className="rounded-lg border border-line bg-white p-5 space-y-4">
      <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
        <ShieldCheck className="h-4 w-4 text-[var(--color-accent)]" />
        What we checked
        {neighborhood ? ` · ${neighborhood}` : ''}
      </h2>

      {checked.length > 0 ? (
        <ul className="space-y-2">
          {checked.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
              <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--color-accent)]" />
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-[var(--color-text-secondary)]">
          This listing has not completed Zeni&apos;s review yet.
        </p>
      )}

      <div className="border-t border-line pt-4">
        <p className="flex items-start gap-2.5 text-sm text-[var(--color-text-secondary)]">
          <Info className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-400" />
          <span>
            Not checked: {notChecked.join(', ').toLowerCase()}. Always view the property and see the
            original documents before paying anything.
          </span>
        </p>
      </div>
    </div>
  );
}
