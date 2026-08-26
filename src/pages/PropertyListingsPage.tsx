import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { MapPin, SlidersHorizontal, Grid, Map as MapIcon, Check, ChevronDown } from 'lucide-react';
import { PropertyMap } from '../components/PropertyMap';
import { PropertyResultCard } from '../components/home/PropertyResultCard';
import { SiteHeader } from '../components/home/SiteHeader';
import { SiteFooter } from '../components/home/SiteFooter';
import { searchListings, type ListingCard } from '../lib/api/listings';
import { properties as ALL_PROPERTIES, type Property } from '../utils/mockData';

type SortOption = 'newest' | 'price_asc' | 'price_desc';
type ViewMode = 'grid' | 'split';

function propertyToListingCard(p: Property): ListingCard {
  return {
    id: p.id,
    title: p.title,
    category: p.category,
    description: p.description,
    price: p.price,
    currency: p.currency,
    purpose: p.purpose,
    type: p.type,
    location: {
      neighborhood: p.location.neighborhood,
      city: p.location.city,
      lat: p.location.lat,
      lng: p.location.lng,
    },
    beds: p.features.bedrooms,
    baths: p.features.bathrooms,
    sqm: p.features.sqm,
    verified: p.isVerified,
    imageUrl: p.imageUrl,
    agent: p.agent,
  };
}

export function PropertyListingsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const urlQuery = searchParams.get('q') || '';
  const urlPurpose = searchParams.get('purpose');
  const urlCategory = searchParams.get('category');
  const urlType = searchParams.get('type') || '';
  const urlBeds = searchParams.get('beds') || '';
  const urlMaxPrice = searchParams.get('maxPrice') || '';
  const urlSort = (searchParams.get('sort') as SortOption) || 'newest';

  const [searchTerm, setSearchTerm] = useState(urlQuery);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [apiListings, setApiListings] = useState<ListingCard[]>([]);
  const [loading, setLoading] = useState(false);

  // Sync state with URL search param
  useEffect(() => {
    setSearchTerm(urlQuery);
  }, [urlQuery]);

  // Fetch from API with fallback to rich verified mock dataset
  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    searchListings({
      q: urlQuery || undefined,
      purpose: (urlPurpose as 'rent' | 'buy') || undefined,
      type: urlType || undefined,
      beds: urlBeds ? parseInt(urlBeds, 10) : undefined,
      maxPrice: urlMaxPrice ? parseInt(urlMaxPrice, 10) : undefined,
      verifiedOnly: true,
      availabilityOnly: true,
      limit: 50,
    })
      .then((res) => {
        if (cancelled) return;
        if (res?.items && res.items.length > 0) {
          setApiListings(res.items);
        } else {
          setApiListings([]);
        }
      })
      .catch(() => {
        if (!cancelled) setApiListings([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [urlQuery, urlPurpose, urlCategory, urlType, urlBeds, urlMaxPrice]);

  // Filter listings based on active purpose, category, search term, beds, and type
  const displayedListings = useMemo(() => {
    // Start with API listings if available, otherwise use complete mock dataset
    let pool: ListingCard[] = apiListings.length > 0
      ? apiListings
      : ALL_PROPERTIES.map(propertyToListingCard);

    // Filter by Purpose (Buy vs Rent)
    if (urlPurpose === 'buy' || urlPurpose === 'rent') {
      pool = pool.filter((l) => l.purpose === urlPurpose);
    }

    // Filter by Category
    if (urlCategory === 'new-development') {
      pool = pool.filter(
        (l) =>
          l.category?.toLowerCase().includes('new') ||
          l.category?.toLowerCase().includes('development') ||
          l.type === 'Development'
      );
    } else if (urlCategory === 'recreation') {
      pool = pool.filter(
        (l) =>
          l.category?.toLowerCase().includes('recreation') ||
          l.category?.toLowerCase().includes('villa') ||
          l.type === 'Villa'
      );
    }

    // Filter by Search Query (City, Neighborhood, Title)
    if (urlQuery.trim()) {
      const q = urlQuery.trim().toLowerCase();
      pool = pool.filter(
        (l) =>
          l.title?.toLowerCase().includes(q) ||
          l.location?.neighborhood?.toLowerCase().includes(q) ||
          l.location?.city?.toLowerCase().includes(q)
      );
    }

    // Filter by Property Type
    if (urlType) {
      pool = pool.filter((l) => l.type?.toLowerCase() === urlType.toLowerCase());
    }

    // Filter by Bedrooms
    if (urlBeds) {
      const minBeds = parseInt(urlBeds, 10);
      if (!isNaN(minBeds)) {
        pool = pool.filter((l) => (l.beds ?? 0) >= minBeds);
      }
    }

    // Sort
    return [...pool].sort((a, b) => {
      if (urlSort === 'price_asc') return (a.price || 0) - (b.price || 0);
      if (urlSort === 'price_desc') return (b.price || 0) - (a.price || 0);
      return 0;
    });
  }, [apiListings, urlPurpose, urlCategory, urlQuery, urlType, urlBeds, urlSort]);

  // Page heading calculation
  const resultsHeading = useMemo(() => {
    let what = 'All properties';
    if (urlCategory === 'new-development') what = 'New developments & construction';
    else if (urlCategory === 'recreation') what = 'Recreation villas & vacation homes';
    else if (urlPurpose === 'buy') what = 'Homes for sale';
    else if (urlPurpose === 'rent') what = 'Homes to rent';

    const where = urlQuery.trim();
    return where ? `${what} in ${where}` : `${what} in Kenya`;
  }, [urlPurpose, urlCategory, urlQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams);
    if (searchTerm.trim()) params.set('q', searchTerm.trim());
    else params.delete('q');
    setSearchParams(params);
  };

  const handleFilterChange = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value);
    else params.delete(key);
    setSearchParams(params);
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg-subtle)] font-sans flex flex-col">
      <SiteHeader />

      {/* Top Header & Search Bar Bar */}
      <div className="border-b border-line bg-white py-6 px-4 sm:px-6">
        <div className="mx-auto max-w-7xl">
          {/* Main Title & Results Count */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
                {resultsHeading}
              </h1>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                {displayedListings.length} {displayedListings.length === 1 ? 'verified property' : 'verified properties'} available with title deed checks
              </p>
            </div>

            {/* View Switcher & Sort Selector */}
            <div className="flex items-center gap-3">
              {/* View Toggle */}
              <div className="inline-flex rounded-lg border border-line p-1 bg-slate-50">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-all ${
                    viewMode === 'grid'
                      ? 'bg-white text-ink shadow-sm'
                      : 'text-[var(--color-text-secondary)] hover:text-ink'
                  }`}
                  aria-label="Grid View"
                >
                  <Grid className="w-3.5 h-3.5" />
                  <span>Grid</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('split')}
                  className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-all ${
                    viewMode === 'split'
                      ? 'bg-white text-ink shadow-sm'
                      : 'text-[var(--color-text-secondary)] hover:text-ink'
                  }`}
                  aria-label="Split Map View"
                >
                  <MapIcon className="w-3.5 h-3.5" />
                  <span>Map</span>
                </button>
              </div>

              {/* Sort dropdown */}
              <select
                value={urlSort}
                onChange={(e) => handleFilterChange('sort', e.target.value)}
                className="rounded-lg border border-line bg-white px-3 py-2 text-xs sm:text-sm text-ink outline-none cursor-pointer focus:border-ink font-medium"
              >
                <option value="newest">Newest first</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Quick Filter Row */}
          <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-line">
            {/* Search Input */}
            <form onSubmit={handleSearchSubmit} className="relative flex-1 min-w-[240px] max-w-md">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search neighborhood (e.g. Westlands, Karen, Kilimani)..."
                className="w-full rounded-xl border border-line bg-slate-50/70 px-4 py-2 text-sm text-ink outline-none placeholder:text-[var(--color-text-muted)] focus:border-ink focus:bg-white transition-colors"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-ink px-2.5 py-1 text-xs font-semibold text-white hover:bg-ink-hover"
              >
                Search
              </button>
            </form>

            {/* Purpose Selector */}
            <select
              value={urlPurpose || ''}
              onChange={(e) => handleFilterChange('purpose', e.target.value)}
              className="rounded-xl border border-line bg-white px-3 py-2 text-xs sm:text-sm text-ink outline-none font-medium"
            >
              <option value="">All purposes (Buy & Rent)</option>
              <option value="buy">For Sale</option>
              <option value="rent">To Rent</option>
            </select>

            {/* Property Type Selector */}
            <select
              value={urlType}
              onChange={(e) => handleFilterChange('type', e.target.value)}
              className="rounded-xl border border-line bg-white px-3 py-2 text-xs sm:text-sm text-ink outline-none font-medium"
            >
              <option value="">All property types</option>
              <option value="Apartment">Apartment</option>
              <option value="House">House & Villa</option>
              <option value="Land">Land</option>
              <option value="Commercial">Commercial</option>
            </select>

            {/* Bedrooms Selector */}
            <select
              value={urlBeds}
              onChange={(e) => handleFilterChange('beds', e.target.value)}
              className="rounded-xl border border-line bg-white px-3 py-2 text-xs sm:text-sm text-ink outline-none font-medium"
            >
              <option value="">Bedrooms (Any)</option>
              <option value="1">1+ Bedrooms</option>
              <option value="2">2+ Bedrooms</option>
              <option value="3">3+ Bedrooms</option>
              <option value="4">4+ Bedrooms</option>
            </select>

            {/* Reset Filters */}
            {(urlQuery || urlPurpose || urlCategory || urlType || urlBeds) && (
              <button
                type="button"
                onClick={() => navigate('/explore')}
                className="text-xs font-semibold text-[var(--color-accent)] hover:underline"
              >
                Clear all filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {viewMode === 'grid' ? (
          /* Grid View Mode */
          <div>
            {displayedListings.length === 0 ? (
              <div className="rounded-2xl border border-line bg-white p-12 text-center my-8">
                <h3 className="text-lg font-bold text-ink">No properties found</h3>
                <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                  Try clearing some filters or searching for another neighborhood.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/explore')}
                  className="mt-4 rounded-xl bg-ink px-5 py-2.5 text-sm font-semibold text-white hover:bg-ink-hover"
                >
                  View all properties
                </button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {displayedListings.map((listing) => (
                  <PropertyResultCard key={listing.id} listing={listing} />
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Split Map View Mode */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[750px]">
            {/* Map Column */}
            <div className="lg:col-span-7 h-full rounded-2xl overflow-hidden border border-line shadow-sm relative">
              <PropertyMap
                properties={displayedListings.map((l) => ({
                  id: l.id,
                  title: l.title,
                  price: l.price,
                  currency: l.currency,
                  purpose: l.purpose || 'rent',
                  type: (l.type as Property['type']) || 'Apartment',
                  location: {
                    neighborhood: l.location?.neighborhood || '',
                    city: l.location?.city || '',
                    lat: l.location?.lat || -1.286389,
                    lng: l.location?.lng || 36.817223,
                  },
                  features: {
                    bedrooms: l.beds || 0,
                    bathrooms: l.baths || 0,
                    sqm: l.sqm || 0,
                  },
                  imageUrl: l.imageUrl || '',
                  isVerified: Boolean(l.verified),
                  agent: {
                    name: l.agent?.name || 'Agent',
                    image: l.agent?.image || '',
                  },
                }))}
                selectedId={selectedId}
                onSelect={setSelectedId}
              />
            </div>

            {/* Listings Column */}
            <div className="lg:col-span-5 h-full overflow-y-auto space-y-4 pr-1">
              {displayedListings.map((listing) => (
                <div
                  key={listing.id}
                  id={`card-${listing.id}`}
                  className={`transition-all ${
                    selectedId === listing.id ? 'ring-2 ring-emerald-500 rounded-xl' : ''
                  }`}
                  onClick={() => setSelectedId(listing.id)}
                >
                  <PropertyResultCard listing={listing} />
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}

export default PropertyListingsPage;
