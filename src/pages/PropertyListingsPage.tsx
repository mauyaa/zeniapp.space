import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Map as MapIcon, List } from 'lucide-react';
import { PropertyMap } from '../components/PropertyMap';
import { PropertyCard } from '../components/PropertyCard';
import { SearchBar, type SearchBarFilters } from '../components/SearchBar';
import { ZeniMark } from '../components/brand/ZeniMark';

/** The API sorts newest-first and takes no sort argument, so price is sorted here. */
type SortOption = 'newest' | 'price_asc' | 'price_desc';
import { useAuth } from '../context/AuthProvider';
import { searchListings, type ListingCard } from '../lib/api/listings';
import { normalizeKenyaLatLng } from '../utils/geo';
import { properties as FALLBACK_PROPERTIES, type Property } from '../utils/mockData';
import { getPublicSocket, disconnectPublicSocket } from '../lib/publicSocket';
import { resolveApiAssetUrl } from '../lib/runtime';
import { listingThumbUrl } from '../lib/cloudinary';

const fallbackImage =
  'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=60';

const PUBLIC_FEED_KEY =
  (import.meta.env.VITE_PUBLIC_FEED_KEY as string | undefined) || 'public-demo-key';
const DEV_FALLBACK_PROPERTIES = import.meta.env.MODE === 'development' ? FALLBACK_PROPERTIES : [];

function listingToProperty(listing: ListingCard): Property {
  const [lat, lng] = normalizeKenyaLatLng(
    listing.location?.lat ?? listing.location?.coordinates?.[1],
    listing.location?.lng ?? listing.location?.coordinates?.[0]
  );

  const rawImage = listing.imageUrl || listing.images?.[0]?.url || listing.agent?.image;
  const resolvedImage = resolveApiAssetUrl(rawImage);
  const image = listingThumbUrl(resolvedImage) || fallbackImage;

  return {
    id: listing.id,
    title: listing.title,
    category: listing.category,
    description: listing.description,
    price: listing.price,
    currency: listing.currency,
    purpose: (listing.purpose as Property['purpose']) || 'rent',
    type: (listing.type as Property['type']) || 'Apartment',
    agentId: listing.agent?.id,
    location: {
      neighborhood: listing.location?.neighborhood || '',
      city: listing.location?.city || '',
      lat,
      lng,
    },
    features: {
      bedrooms: listing.beds ?? 0,
      bathrooms: listing.baths ?? 0,
      sqm: listing.sqm ?? 0,
    },
    amenities: listing.amenities,
    catalogueUrl: listing.catalogueUrl,
    isVerified: Boolean(listing.verified),
    imageUrl: image,
    images:
      listing.images && listing.images.length > 0
        ? listing.images.map((img) => ({
            ...img,
            url: resolveApiAssetUrl(img.url) || fallbackImage,
          }))
        : [{ url: image }],
    agent: {
      name: listing.agent?.name || 'Agent',
      image: listingThumbUrl(resolveApiAssetUrl(listing.agent?.image)) || fallbackImage,
    },
  };
}

export function PropertyListingsPage() {
  const navigate = useNavigate();
  const { isAuthed, user } = useAuth();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isMapOpen, setIsMapOpen] = useState(false); // For mobile toggle
  /**
   * The home page and the neighbourhood pages link here with `q` and `purpose`
   * in the query string, so those are the source of truth for the initial
   * search — otherwise arriving from a search box showed unfiltered results.
   */
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get('q') ?? '';
  const urlPurpose = searchParams.get('purpose');
  const categoryParam = searchParams.get('category');
  const verifiedOnlyParam = searchParams.get('verifiedOnly') === 'true';

  const purpose: 'rent' | 'buy' | undefined =
    urlPurpose === 'rent' || urlPurpose === 'buy' ? urlPurpose : undefined;
  const [searchTerm, setSearchTerm] = useState(urlQuery);
  const [verifiedOnly, setVerifiedOnly] = useState(verifiedOnlyParam);

  const [filters, setFilters] = useState<SearchBarFilters>({});

  const sortParam = searchParams.get('sort');
  const sort: SortOption =
    sortParam === 'price_asc' || sortParam === 'price_desc' ? sortParam : 'newest';

  useEffect(() => {
    setSearchTerm(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    setVerifiedOnly(verifiedOnlyParam);
  }, [verifiedOnlyParam]);

  const resultsHeading = useMemo(() => {
    let what = 'All properties';
    if (categoryParam === 'new-development') what = 'New developments & construction';
    else if (categoryParam === 'recreation') what = 'Recreation villas & vacation homes';
    else if (purpose === 'buy') what = 'Homes for sale';
    else if (purpose === 'rent') what = 'Homes to rent';
    else if (verifiedOnly) what = 'Verified homes';

    const where = searchTerm.trim();
    return where ? `${what} in ${where}` : `${what} in Kenya`;
  }, [purpose, categoryParam, verifiedOnly, searchTerm]);

  useEffect(() => {
    document.title = `${resultsHeading} — Zeni`;
  }, [resultsHeading]);

  const [listings, setListings] = useState<Property[]>(DEV_FALLBACK_PROPERTIES);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const sortedListings = useMemo(() => {
    let result = [...listings];

    if (purpose) {
      result = result.filter((p) => p.purpose === purpose);
    }
    if (categoryParam === 'new-development') {
      result = result.filter(
        (p) =>
          p.category?.toLowerCase().includes('new') ||
          p.category?.toLowerCase().includes('development') ||
          p.type === 'Development'
      );
    } else if (categoryParam === 'recreation') {
      result = result.filter(
        (p) =>
          p.category?.toLowerCase().includes('recreation') ||
          p.category?.toLowerCase().includes('villa') ||
          p.type === 'Villa'
      );
    }
    if (verifiedOnly) {
      result = result.filter((p) => p.isVerified);
    }

    if (sort === 'price_asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === 'price_desc') {
      result.sort((a, b) => b.price - a.price);
    }
    return result;
  }, [listings, sort, purpose, categoryParam, verifiedOnly]);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    const softTimeout = setTimeout(() => {
      if (!cancelled) {
        controller.abort();
        setLoading(false);
        setLoadError(true);
        setListings(DEV_FALLBACK_PROPERTIES.slice(0, 50));
      }
    }, 6000);
    setLoading(true);
    setLoadError(false);

    searchListings(
      {
        q: searchTerm,
        purpose,
        minPrice: filters.priceMin,
        maxPrice: filters.priceMax,
        beds: filters.beds,
        baths: filters.baths,
        type: filters.propertyType,
        verifiedOnly: verifiedOnly || undefined,
        // Anonymous visitors get the same results as members. Registration is
        // asked for when saving, messaging or booking — not to browse.
        limit: 50,
        availabilityOnly: true,
      },
      { signal: controller.signal }
    )
      .then((res) => {
        if (cancelled) return;
        setLoadError(false);
        const converted = (res?.items || []).map(listingToProperty);
        if (converted.length) {
          setListings(converted);
        } else if (!searchTerm && !verifiedOnly) {
          setListings(DEV_FALLBACK_PROPERTIES.slice(0, 50));
        } else {
          setListings([]);
        }
      })
      .catch((err) => {
        if ((err as { name?: string })?.name === 'AbortError') return;
        console.error('Failed to load listings', err);
        if (cancelled) return;
        setLoadError(true);
        if (!searchTerm && !verifiedOnly) {
          setListings(DEV_FALLBACK_PROPERTIES.slice(0, 50));
        } else {
          setListings([]);
        }
      })
      .finally(() => {
        clearTimeout(softTimeout);
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
      controller.abort();
      clearTimeout(softTimeout);
    };
  }, [searchTerm, purpose, filters, verifiedOnly, isAuthed, refreshTrigger]);

  // Socket updates
  useEffect(() => {
    const socket = getPublicSocket(PUBLIC_FEED_KEY);
    let refreshTimer: ReturnType<typeof setTimeout> | null = null;
    const handleUpdate = () => {
      if (refreshTimer) return;
      refreshTimer = setTimeout(() => {
        refreshTimer = null;
        setRefreshTrigger((prev) => prev + 1);
      }, 750);
    };

    socket.on('listing:changed', handleUpdate);
    socket.on('listing:deleted', handleUpdate);

    return () => {
      if (refreshTimer) clearTimeout(refreshTimer);
      socket.off('listing:changed', handleUpdate);
      socket.off('listing:deleted', handleUpdate);
      disconnectPublicSocket();
    };
  }, []);

  // Scroll to selected card
  useEffect(() => {
    if (selectedId) {
      const element = document.getElementById(`card-${selectedId}`);
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }
    }
  }, [selectedId]);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    // Mirror the search into the URL so results can be shared, bookmarked, and
    // reached with the browser's back button.
    const next = new URLSearchParams(searchParams);
    if (term.trim()) next.set('q', term.trim());
    else next.delete('q');
    setSearchParams(next, { replace: true });
  };

  const handleFilter = (next: SearchBarFilters) => {
    setFilters(next);
    setVerifiedOnly(Boolean(next.verifiedOnly));
  };

  const handleSortChange = (next: SortOption) => {
    const params = new URLSearchParams(searchParams);
    if (next === 'newest') params.delete('sort');
    else params.set('sort', next);
    setSearchParams(params, { replace: true });
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 overflow-hidden">
      {/* Header / Nav */}
      <header className="bg-white/90 backdrop-blur-xl border-b border-gray-200 z-20 flex-shrink-0">
        <div className="max-w-[1920px] mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex flex-col gap-0.5">
            <Link
              to="/"
              className="w-fit text-[var(--zeni-black)] transition-opacity hover:opacity-90"
              aria-label="Zeni home"
            >
              <ZeniMark size={36} />
            </Link>
            <span className="text-[10px] sm:text-[11px] font-sans font-extralight uppercase tracking-[0.25em] text-[var(--zeni-black)]/70">
              Real Estate System
            </span>
          </div>

          {isAuthed ? (
            <div className="flex items-center gap-4">
              <button className="text-xs font-mono uppercase tracking-widest text-gray-600 hover:text-gray-900 transition-colors">
                For Rent
              </button>
              <button className="text-xs font-mono uppercase tracking-widest text-gray-600 hover:text-gray-900 transition-colors">
                For Sale
              </button>
              <div className="h-4 w-px bg-gray-300 mx-2" />
              <button
                onClick={() => navigate('/agentlogin')}
                className="text-xs font-mono uppercase tracking-widest text-emerald-600 hover:text-emerald-700 transition-colors"
              >
                List Property
              </button>
              <div className="w-9 h-9 rounded-full bg-gray-100 overflow-hidden border border-gray-200">
                <img
                  src={user?.avatarUrl || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'}
                  alt="User"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-6">
              <button
                onClick={() => navigate('/login')}
                className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-gray-700 hover:text-black transition-colors"
              >
                Login
              </button>
              <button
                onClick={() => navigate('/register')}
                className="bg-black text-white px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] hover:bg-gray-800 transition-all rounded-sm"
              >
                Create account
              </button>
            </div>
          )}
        </div>
      </header>

      {/*
        Split screen on desktop, stacked on mobile.

        This used to be `flex` at every width while the map kept `w-full`, so on
        a phone the results column was pushed to zero width — the listings were
        rendered but invisible. `flex-col` below md fixes it.
      */}
      <main className="flex-1 flex flex-col md:flex-row relative overflow-hidden">
        {/* Map Container - Left Side (Desktop) / Top (Mobile) */}
        <div
          className={`
            relative w-full md:h-auto md:w-[45%] lg:w-[50%] xl:w-[55%] flex-shrink-0
            transition-all duration-300 ease-in-out
            ${isMapOpen ? 'h-[70vh] z-30' : 'h-[40vh] md:h-auto'}
          `}
        >
          <PropertyMap
            properties={sortedListings}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />

          {/* Floating Search Bar */}
          <div className="absolute top-4 left-4 right-4 md:left-8 md:right-auto md:w-96 z-[1000]">
            <SearchBar onSearch={handleSearch} onFilter={handleFilter} />
          </div>

          {/* Mobile Map Toggle */}
          <button
            onClick={() => setIsMapOpen(!isMapOpen)}
            className="md:hidden absolute bottom-6 right-4 z-[1000] bg-gray-900 text-white px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 font-medium"
          >
            {isMapOpen ? <List className="w-4 h-4" /> : <MapIcon className="w-4 h-4" />}
            {isMapOpen ? 'Show List' : 'Show Map'}
          </button>
        </div>

        {/* Listings Container - Right Side (Desktop) / Bottom (Mobile) */}
        <div
          className={`
            flex-1 bg-gray-50 md:relative md:w-[55%] lg:w-[50%] xl:w-[45%]
            overflow-y-auto scroll-smooth
            ${isMapOpen ? 'hidden md:block' : 'block'}
          `}
        >
          <div className="p-4 md:p-6 lg:p-8 max-w-3xl mx-auto">
            {/* Quick Category Filter Bar */}
            <div className="mb-5 flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {[
                { label: 'All', to: '/explore' },
                { label: 'For sale', to: '/explore?purpose=buy' },
                { label: 'To rent', to: '/explore?purpose=rent' },
                { label: 'New developments', to: '/explore?category=new-development' },
                { label: 'Recreation & Villas', to: '/explore?category=recreation' },
                { label: '100% Verified', to: '/explore?verifiedOnly=true' },
              ].map((tab) => {
                const isActive =
                  (tab.to === '/explore' && !purpose && !categoryParam && !verifiedOnly) ||
                  (tab.to.includes('purpose=buy') && purpose === 'buy') ||
                  (tab.to.includes('purpose=rent') && purpose === 'rent') ||
                  (tab.to.includes('category=new-development') && categoryParam === 'new-development') ||
                  (tab.to.includes('category=recreation') && categoryParam === 'recreation') ||
                  (tab.to.includes('verifiedOnly=true') && verifiedOnly);

                return (
                  <Link
                    key={tab.label}
                    to={tab.to}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-ink text-white shadow-sm'
                        : 'border border-line bg-white text-[var(--color-text-secondary)] hover:bg-slate-50 hover:text-ink'
                    }`}
                  >
                    {tab.label}
                  </Link>
                );
              })}
            </div>

            <div className="mb-6 flex items-baseline justify-between">
              <div>
                <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-1">{resultsHeading}</h1>
                <p className="text-gray-500 text-xs sm:text-sm">
                  {loading ? (
                    'Searching verified Kenya homes...'
                  ) : loadError ? (
                    'Live listing data unavailable'
                  ) : (
                    <>{sortedListings.length} {sortedListings.length === 1 ? 'property' : 'properties'} available</>
                  )}
                </p>
              </div>

              <label className="sr-only" htmlFor="listings-sort">
                Sort listings
              </label>
              <select
                id="listings-sort"
                value={sort}
                onChange={(event) => handleSortChange(event.target.value as SortOption)}
                className="rounded-md border border-line bg-white p-2 text-xs sm:text-sm text-ink outline-none"
              >
                <option value="newest">Newest first</option>
                <option value="price_asc">Price: Low to high</option>
                <option value="price_desc">Price: High to low</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {sortedListings.map((property, index) => (
                <motion.div
                  key={property.id}
                  id={`card-${property.id}`}
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.3,
                    delay: index * 0.05,
                  }}
                >
                  {/* Selecting highlights the map marker; opening the listing is
                      what the card's action actually promises. */}
                  <PropertyCard
                    property={property}
                    isSelected={selectedId === property.id}
                    onClick={() => navigate(`/listing/${property.id}`)}
                    onHighlight={() => setSelectedId(property.id)}
                  />
                </motion.div>
              ))}
            </div>

            {!loading && loadError && listings.length === 0 && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-6 text-center text-sm text-amber-900">
                <p>Live listings are temporarily unavailable.</p>
                <button
                  type="button"
                  onClick={() => setRefreshTrigger((previous) => previous + 1)}
                  className="mt-3 font-semibold underline"
                >
                  Retry
                </button>
              </div>
            )}

            {!loading && !loadError && listings.length === 0 && (
              <div className="text-center py-20">
                <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapIcon className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900">No properties found</h3>
                <p className="text-gray-500 mt-1">Try adjusting your search or filters</p>
              </div>
            )}

            {/*
              An invitation, not a wall. Browsing full results and opening a
              listing needs no account; registration is asked for at the point it
              actually buys something — saving, messaging, or booking a viewing.
            */}
            {!isAuthed && listings.length > 0 && (
              <div className="mt-10 rounded-lg border border-line bg-white p-6 text-center">
                <p className="text-sm text-[var(--color-text-secondary)]">
                  Save these listings, message the agent, or book a viewing — free.
                </p>
                <div className="mt-4 flex justify-center gap-3">
                  <button
                    onClick={() => navigate('/register')}
                    className="rounded-md bg-ink px-[18px] py-2.5 text-sm font-medium text-white transition-colors hover:bg-ink-hover"
                  >
                    Create a free account
                  </button>
                  <button
                    onClick={() => navigate('/login')}
                    className="rounded-md border border-line px-[18px] py-2.5 text-sm font-medium text-ink transition-colors hover:bg-subtle"
                  >
                    Log in
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
