import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useFeaturedListings } from '../../hooks/useFeaturedListings';
import { PropertyResultCard } from './PropertyResultCard';
import { Section } from '../ds';

type FilterCategory = 'all' | 'buy' | 'rent' | 'new_construction' | 'recreation';

const TABS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All verified' },
  { id: 'buy', label: 'For sale' },
  { id: 'rent', label: 'To rent' },
  { id: 'new_construction', label: 'New development' },
  { id: 'recreation', label: 'Recreation' },
];

function CardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="aspect-[4/3] animate-pulse bg-slate-100" />
      <div className="space-y-2.5 p-5">
        <div className="h-6 w-1/3 animate-pulse rounded-md bg-slate-100" />
        <div className="h-4 w-3/4 animate-pulse rounded-md bg-slate-100" />
        <div className="h-4 w-1/2 animate-pulse rounded-md bg-slate-100" />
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
    <Section id="listings" className="bg-slate-50/50">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
            Current Kenya Market
          </span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Homes available now
          </h2>
          {total !== null && total > 0 && (
            <p className="mt-1 text-sm text-slate-600">
              {total.toLocaleString()} verified {total === 1 ? 'home' : 'homes'} across Nairobi & environs
            </p>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-1.5 p-1 bg-slate-200/70 rounded-xl">
          {TABS.map((tab) => {
            const active = tab.id === selectedFilter;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedFilter(tab.id)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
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
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
            <p className="text-slate-600">
              We couldn&apos;t load live listings just now.
            </p>
            <button
              type="button"
              onClick={refresh}
              className="mt-4 rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-emerald-700"
            >
              Try again
            </button>
          </div>
        )}

        {status === 'ready' && filteredListings.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
            <p className="text-slate-600">
              No matching listings in this category right now.
            </p>
            <Link
              to="/explore"
              className="mt-4 inline-flex rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-emerald-700"
            >
              Browse all Kenya properties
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
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-8 py-3.5 text-sm font-bold text-slate-900 shadow-sm transition-all hover:bg-slate-50 hover:border-slate-400 hover:gap-3"
        >
          <span>See all matching properties</span>
          <span>→</span>
        </Link>
      </div>
    </Section>
  );
}

