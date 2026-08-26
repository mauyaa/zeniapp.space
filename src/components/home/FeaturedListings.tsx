import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useFeaturedListings } from '../../hooks/useFeaturedListings';
import { PropertyResultCard } from './PropertyResultCard';
import { Section } from '../ds';

type FilterCategory = 'all' | 'buy' | 'rent' | 'new_construction' | 'recreation';

const TABS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'buy', label: 'For sale' },
  { id: 'rent', label: 'To rent' },
  { id: 'new_construction', label: 'New construction' },
  { id: 'recreation', label: 'Recreation' },
];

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
  const { listings, total, status, refresh } = useFeaturedListings(12);
  const [selectedFilter, setSelectedFilter] = useState<FilterCategory>('all');

  const filteredListings = useMemo(() => {
    if (selectedFilter === 'all') return listings.slice(0, 6);
    if (selectedFilter === 'buy') return listings.filter((l) => l.purpose === 'buy').slice(0, 6);
    if (selectedFilter === 'rent') return listings.filter((l) => l.purpose === 'rent').slice(0, 6);
    if (selectedFilter === 'new_construction')
      return listings.filter((l) => l.category?.toLowerCase().includes('new') || l.type === 'Development').slice(0, 6);
    if (selectedFilter === 'recreation')
      return listings.filter((l) => l.category?.toLowerCase().includes('recreation') || l.type === 'Villa').slice(0, 6);
    return listings.slice(0, 6);
  }, [listings, selectedFilter]);

  const targetExploreLink = useMemo(() => {
    if (selectedFilter === 'buy') return '/explore?purpose=buy';
    if (selectedFilter === 'rent') return '/explore?purpose=rent';
    if (selectedFilter === 'new_construction') return '/explore?category=new-development';
    if (selectedFilter === 'recreation') return '/explore?category=recreation';
    return '/explore';
  }, [selectedFilter]);

  return (
    <Section id="listings">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2>Homes available now</h2>
          {total !== null && total > 0 && (
            <p className="mt-3 text-[var(--color-text-secondary)]">
              {total.toLocaleString()} verified {total === 1 ? 'home' : 'homes'} across Nairobi
            </p>
          )}
        </div>

        {/* Clean text tabs */}
        <div className="flex flex-wrap gap-1" role="group" aria-label="Filter homes">
          {TABS.map((tab) => {
            const active = tab.id === selectedFilter;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedFilter(tab.id)}
                className={`min-h-[40px] rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-ink text-white'
                    : 'border border-line text-[var(--color-text-secondary)] hover:bg-subtle hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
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
              className="mt-5 min-h-[44px] rounded-md bg-ink px-[18px] py-3 text-sm font-medium text-white transition-all hover:bg-ink-hover"
            >
              Try again
            </button>
          </div>
        )}

        {status === 'ready' && filteredListings.length === 0 && (
          <div className="rounded-lg border border-line px-6 py-16 text-center">
            <p className="text-[var(--color-text-secondary)]">
              No matching listings in this category yet.
            </p>
            <Link
              to="/explore"
              className="mt-5 inline-flex min-h-[44px] items-center rounded-md bg-ink px-[18px] py-3 text-sm font-medium text-white transition-all hover:bg-ink-hover"
            >
              Browse all listings
            </Link>
          </div>
        )}

        {status === 'ready' && filteredListings.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredListings.map((listing) => (
              <PropertyResultCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </div>

      <div className="mt-10 text-center">
        <Link
          to={targetExploreLink}
          className="inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--color-accent)] underline-offset-4 hover:text-ink hover:underline"
        >
          See all matching listings →
        </Link>
      </div>
    </Section>
  );
}
