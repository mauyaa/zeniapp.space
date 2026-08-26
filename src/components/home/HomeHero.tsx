import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, Map, CheckCircle2 } from 'lucide-react';

export type SearchTab = 'buy' | 'rent' | 'new_construction' | 'recreation';

const TABS: { id: SearchTab; label: string; icon: string; subtitle: string }[] = [
  { id: 'buy', label: 'Buy', icon: '🏠', subtitle: 'Verified homes for sale' },
  { id: 'rent', label: 'Rent', icon: '🔑', subtitle: 'Move-in ready rentals' },
  { id: 'new_construction', label: 'New Construction', icon: '🏗️', subtitle: 'Off-plan & new developments' },
  { id: 'recreation', label: 'Recreation', icon: '🌴', subtitle: 'Holiday homes & villas' },
];

const POPULAR_AREAS = [
  'Kilimani',
  'Westlands',
  'Karen',
  'Lavington',
  'Runda',
  'Parklands',
  'Kileleshwa',
  'Kiambu Road',
];

const RADIUS_OPTIONS = [
  { value: '0', label: '+ 0 km' },
  { value: '2', label: '+ 2 km' },
  { value: '5', label: '+ 5 km' },
  { value: '10', label: '+ 10 km' },
  { value: '25', label: '+ 25 km' },
];

const PRICE_OPTIONS: Record<SearchTab, { label: string; min?: number; max?: number }[]> = {
  buy: [
    { label: 'Any price' },
    { label: 'Under KES 10M', max: 10000000 },
    { label: 'KES 10M – 25M', min: 10000000, max: 25000000 },
    { label: 'KES 25M – 50M', min: 25000000, max: 50000000 },
    { label: 'KES 50M – 100M', min: 50000000, max: 100000000 },
    { label: 'KES 100M+', min: 100000000 },
  ],
  rent: [
    { label: 'Any price' },
    { label: 'Under KES 40K', max: 40000 },
    { label: 'KES 40K – 80K', min: 40000, max: 80000 },
    { label: 'KES 80K – 150K', min: 80000, max: 150000 },
    { label: 'KES 150K – 300K', min: 150000, max: 300000 },
    { label: 'KES 300K+', min: 300000 },
  ],
  new_construction: [
    { label: 'Any price' },
    { label: 'Under KES 8M', max: 8000000 },
    { label: 'KES 8M – 20M', min: 8000000, max: 20000000 },
    { label: 'KES 20M – 40M', min: 20000000, max: 40000000 },
    { label: 'KES 40M+', min: 40000000 },
  ],
  recreation: [
    { label: 'Any price' },
    { label: 'Under KES 15K / night', max: 15000 },
    { label: 'KES 15K – 40K / night', min: 15000, max: 40000 },
    { label: 'KES 40K+ / night', min: 40000 },
    { label: 'For Sale (From KES 15M)', min: 15000000 },
  ],
};

export function HomeHero() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<SearchTab>('buy');
  const [place, setPlace] = useState('');
  const [radius, setRadius] = useState('0');
  const [selectedPriceIndex, setSelectedPriceIndex] = useState(0);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams();

    // Map activeTab to query params
    if (activeTab === 'buy') {
      params.set('purpose', 'buy');
    } else if (activeTab === 'rent') {
      params.set('purpose', 'rent');
    } else if (activeTab === 'new_construction') {
      params.set('category', 'new-development');
      params.set('purpose', 'buy');
    } else if (activeTab === 'recreation') {
      params.set('category', 'recreation');
    }

    const trimmed = place.trim();
    if (trimmed) params.set('q', trimmed);

    if (radius !== '0') {
      params.set('radius', radius);
    }

    const priceFilter = PRICE_OPTIONS[activeTab]?.[selectedPriceIndex];
    if (priceFilter) {
      if (priceFilter.min !== undefined) params.set('minPrice', String(priceFilter.min));
      if (priceFilter.max !== undefined) params.set('maxPrice', String(priceFilter.max));
    }

    navigate(`/explore?${params.toString()}`);
  };

  const handleSelectArea = (area: string) => {
    setPlace(area);
    const params = new URLSearchParams({
      purpose: activeTab === 'rent' ? 'rent' : 'buy',
      q: area,
    });
    if (activeTab === 'new_construction') {
      params.set('category', 'new-development');
    } else if (activeTab === 'recreation') {
      params.set('category', 'recreation');
    }
    navigate(`/explore?${params.toString()}`);
  };

  return (
    <section id="hero" className="relative overflow-hidden bg-gradient-to-b from-[#f8fafc] via-[#f1f5f9]/70 to-white pb-16 pt-8 md:pb-24 md:pt-12 border-b border-gray-200/80">
      <div className="pointer-events-none absolute -left-40 top-12 h-96 w-96 rounded-full bg-emerald-500/5 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 top-24 h-96 w-96 rounded-full bg-amber-500/5 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-8 max-w-4xl text-center">
          <div className="relative mx-auto mb-6 max-w-[720px] overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xl shadow-slate-900/5 transition-all duration-300 hover:shadow-2xl">
            <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden bg-slate-900">
              <img
                src="/assets/hero_banner.gif"
                alt="Zeni Real Estate Experience"
                className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                onError={(e) => {
                  (e.target as HTMLElement).style.opacity = '0.9';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
              <div className="absolute left-4 top-4 flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-slate-900 shadow-sm backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  Live Kenya Inventory
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-md border border-white/10">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  100% Agent Verified
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-left">
                <p className="text-xs uppercase tracking-widest font-semibold text-amber-300">
                  Direct Real Estate Portal
                </p>
                <h2 className="mt-1 text-lg sm:text-2xl font-bold text-white tracking-tight drop-shadow-md">
                  Every home verified. No fake listings. No dead leads.
                </h2>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
              Find your next home <span className="text-emerald-700">with certainty</span>
            </h1>
            <p className="mx-auto max-w-2xl text-base sm:text-lg text-slate-600">
              Explore thousands of verified homes to buy, rent, invest in, or escape to across Kenya.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-4xl">
          <div className="flex flex-wrap items-center gap-1 sm:gap-2 border-b-0 px-2">
            {TABS.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSelectedPriceIndex(0);
                  }}
                  className={`group relative flex items-center gap-2 rounded-t-xl px-4 py-3 sm:px-6 sm:py-3.5 text-sm sm:text-base font-semibold transition-all duration-200 ${
                    active
                      ? 'bg-white text-slate-900 shadow-md shadow-slate-900/5 ring-1 ring-slate-200/80 -mb-[1px] z-10'
                      : 'bg-slate-200/70 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                  }`}
                >
                  <span className="text-base sm:text-lg transition-transform group-hover:scale-110">
                    {tab.icon}
                  </span>
                  <span>{tab.label}</span>
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-600" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="relative rounded-2xl rounded-tl-none bg-white p-4 sm:p-6 shadow-xl ring-1 ring-slate-200/80">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                <div className="relative sm:col-span-6">
                  <label htmlFor="hero-location" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                    Location / Neighbourhood
                  </label>
                  <div className="relative flex items-center">
                    <MapPin className="pointer-events-none absolute left-3.5 h-5 w-5 text-slate-400" />
                    <input
                      id="hero-location"
                      type="text"
                      value={place}
                      onChange={(e) => setPlace(e.target.value)}
                      placeholder="e.g. Kilimani, Westlands, Karen, Nairobi"
                      autoComplete="off"
                      className="w-full rounded-xl border border-slate-300/80 bg-slate-50/50 py-3.5 pl-11 pr-4 text-sm sm:text-base font-medium text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20 transition-all"
                    />
                    {place && (
                      <button
                        type="button"
                        onClick={() => setPlace('')}
                        className="absolute right-3 text-xs font-medium text-slate-400 hover:text-slate-600"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="hero-radius" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                    Radius
                  </label>
                  <select
                    id="hero-radius"
                    value={radius}
                    onChange={(e) => setRadius(e.target.value)}
                    className="w-full rounded-xl border border-slate-300/80 bg-slate-50/50 py-3.5 px-3 text-sm sm:text-base font-medium text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20 transition-all"
                  >
                    {RADIUS_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-4">
                  <label htmlFor="hero-price" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                    Price Range (KES)
                  </label>
                  <select
                    id="hero-price"
                    value={selectedPriceIndex}
                    onChange={(e) => setSelectedPriceIndex(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-300/80 bg-slate-50/50 py-3.5 px-3 text-sm sm:text-base font-medium text-slate-900 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20 transition-all"
                  >
                    {PRICE_OPTIONS[activeTab].map((opt, idx) => (
                      <option key={opt.label} value={idx}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-4 text-xs sm:text-sm font-medium text-slate-600">
                  <Link
                    to="/map"
                    className="inline-flex items-center gap-1.5 text-emerald-700 hover:text-emerald-800 font-semibold hover:underline"
                  >
                    <Map className="h-4 w-4" />
                    Search directly on Map →
                  </Link>
                  <span className="text-slate-300">|</span>
                  <Link
                    to="/explore"
                    className="text-slate-600 hover:text-slate-900 hover:underline"
                  >
                    All Kenya Listings
                  </Link>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 active:bg-orange-800 px-8 py-3.5 text-base font-bold text-white shadow-lg shadow-orange-600/25 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Search className="h-5 w-5" />
                  Search {TABS.find((t) => t.id === activeTab)?.label}
                </button>
              </div>
            </form>

            <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-slate-400 uppercase tracking-wider text-[11px]">
                Popular in Nairobi:
              </span>
              {POPULAR_AREAS.map((area) => (
                <button
                  key={area}
                  type="button"
                  onClick={() => handleSelectArea(area)}
                  className="rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                >
                  {area}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
