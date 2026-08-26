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
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2>Homes available now</h2>
          <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
            Verified properties across Nairobi with inspected title deeds and clear pricing.
          </p>
        </div>

        <Link
          to="/explore"
          className="inline-flex items-center text-sm font-semibold text-ink hover:text-[var(--color-accent)] transition-colors"
        >
          <span>Browse all listings</span>
          <span className="ml-1">→</span>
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
              We couldn&apos;t load live listings just now.
            </p>
            <button
              type="button"
              onClick={refresh}
              className="mt-4 rounded-md border border-line bg-white px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-subtle"
            >
              Try again
            </button>
          </div>
        )}

        {status === 'ready' && listings.length === 0 && (
          <div className="rounded-lg border border-line px-6 py-16 text-center">
            <p className="text-[var(--color-text-secondary)]">
              No verified listings available in this category yet.
            </p>
            <Link
              to="/explore"
              className="mt-4 inline-flex items-center rounded-md bg-ink px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-ink-hover"
            >
              Browse all inventory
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
