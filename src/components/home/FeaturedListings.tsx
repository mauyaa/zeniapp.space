import React from 'react';
import { Link } from 'react-router-dom';
import { useFeaturedListings } from '../../hooks/useFeaturedListings';
import { PropertyResultCard } from './PropertyResultCard';

function CardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-[var(--zeni-black)]/10">
      <div className="aspect-[4/3] animate-pulse bg-[var(--zeni-black)]/8" />
      <div className="space-y-2 p-4">
        <div className="h-5 w-1/3 animate-pulse rounded bg-[var(--zeni-black)]/8" />
        <div className="h-4 w-3/4 animate-pulse rounded bg-[var(--zeni-black)]/8" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-[var(--zeni-black)]/8" />
      </div>
    </div>
  );
}

export function FeaturedListings() {
  const { listings, total, status, refresh } = useFeaturedListings(6);

  return (
    <section id="listings" className="scroll-mt-24 bg-white py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-sans text-2xl font-semibold tracking-tight text-[var(--zeni-black)] sm:text-3xl">
              Verified homes, available now
            </h2>
            {total !== null && total > 0 && (
              <p className="mt-1 text-sm text-[var(--zeni-black)]/55">
                {total.toLocaleString()} listings live
              </p>
            )}
          </div>
          <Link
            to="/explore"
            className="text-sm font-medium text-[var(--zeni-green)] underline-offset-4 hover:underline"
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
            <div className="rounded-xl border border-[var(--zeni-black)]/10 px-6 py-12 text-center">
              <p className="text-[var(--zeni-black)]/65">
                We couldn&apos;t load listings just now.
              </p>
              <button
                type="button"
                onClick={refresh}
                className="mt-4 rounded-lg bg-[var(--zeni-green)] px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
              >
                Try again
              </button>
            </div>
          )}

          {status === 'ready' && listings.length === 0 && (
            <div className="rounded-xl border border-[var(--zeni-black)]/10 px-6 py-12 text-center">
              <p className="text-[var(--zeni-black)]/65">
                No verified listings yet. Be the first to list a property.
              </p>
              <Link
                to="/register"
                className="mt-4 inline-block rounded-lg bg-[var(--zeni-green)] px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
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
      </div>
    </section>
  );
}
