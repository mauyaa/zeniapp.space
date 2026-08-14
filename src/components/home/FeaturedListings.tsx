import React from 'react';
import { Link } from 'react-router-dom';
import { useFeaturedListings } from '../../hooks/useFeaturedListings';
import { PropertyResultCard } from './PropertyResultCard';
import { Section } from '../ds';

function CardSkeleton() {
  return (
    <div className="overflow-hidden rounded-lg border border-line">
      <div className="aspect-[4/3] animate-pulse bg-subtle" />
      <div className="space-y-2.5 p-5">
        <div className="h-6 w-1/3 animate-pulse rounded-sm bg-subtle" />
        <div className="h-4 w-3/4 animate-pulse rounded-sm bg-subtle" />
        <div className="h-4 w-1/2 animate-pulse rounded-sm bg-subtle" />
      </div>
    </div>
  );
}

export function FeaturedListings() {
  const { listings, total, status, refresh } = useFeaturedListings(6);

  return (
    <Section id="listings">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2>Homes available now</h2>
          {/* Plain sentence rather than an uppercase stat caption — this is a
              count of places to live, not a dashboard metric. */}
          {total !== null && total > 0 && (
            <p className="mt-3 text-[var(--color-text-secondary)]">
              {total.toLocaleString()} verified {total === 1 ? 'home' : 'homes'} across Nairobi
            </p>
          )}
        </div>
        <Link
          to="/explore"
          className="inline-flex min-h-[44px] items-center md:min-h-0 text-sm font-medium text-[var(--color-accent)] transition-colors hover:text-ink"
        >
          See all listings →
        </Link>
      </div>

      <div aria-live="polite">
        {status === 'loading' && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <CardSkeleton key={index} />
            ))}
          </div>
        )}

        {status === 'error' && (
          <div className="rounded-lg border border-line px-6 py-16 text-center">
            <p className="text-[var(--color-text-secondary)]">
              We couldn&apos;t load listings just now.
            </p>
            <button
              type="button"
              onClick={refresh}
              className="mt-5 min-h-[44px] rounded-md bg-ink px-[18px] py-3 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-px hover:bg-ink-hover hover:shadow-sm"
            >
              Try again
            </button>
          </div>
        )}

        {status === 'ready' && listings.length === 0 && (
          <div className="rounded-lg border border-line px-6 py-16 text-center">
            <p className="text-[var(--color-text-secondary)]">
              No verified listings yet. Be the first to list a property.
            </p>
            <Link
              to="/register"
              className="mt-5 inline-flex min-h-[44px] items-center rounded-md bg-ink px-[18px] py-3 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-px hover:bg-ink-hover hover:shadow-sm"
            >
              List a property
            </Link>
          </div>
        )}

        {status === 'ready' && listings.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {listings.map((listing) => (
              <PropertyResultCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
