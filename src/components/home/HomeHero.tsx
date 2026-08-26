import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export type SearchTab = 'buy' | 'rent' | 'new_construction' | 'recreation';

const TABS: { id: SearchTab; label: string }[] = [
  { id: 'buy', label: 'Buy' },
  { id: 'rent', label: 'Rent' },
  { id: 'new_construction', label: 'New construction' },
  { id: 'recreation', label: 'Recreation' },
];

const RADIUS_OPTIONS = [
  { value: '0', label: '+ 0 km' },
  { value: '2', label: '+ 2 km' },
  { value: '5', label: '+ 5 km' },
  { value: '10', label: '+ 10 km' },
  { value: '25', label: '+ 25 km' },
];

export function HomeHero() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<SearchTab>('buy');
  const [place, setPlace] = useState('');
  const [radius, setRadius] = useState('0');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams();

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
    if (radius !== '0') params.set('radius', radius);

    navigate(`/explore?${params.toString()}`);
  };

  return (
    <section className="relative bg-white">
      {/* FUNDA-STYLE HERO BANNER WITH THE USER'S GIF IN THE MIDDLE UPPER SIDE */}
      <div className="relative min-h-[360px] sm:min-h-[420px] w-full overflow-hidden bg-ink flex items-center justify-center">
        {/* GIF Hero Background Visual */}
        <img
          src="/assets/hero_banner.gif"
          alt="Zeni Real Estate"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-75"
        />

        {/* Ambient Overlay for crisp readable Funda search box */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />

        {/* Centered Search Engine Console (Funda Style) */}
        <div className="relative z-10 w-full max-w-3xl px-4 sm:px-6 py-10 text-center">
          
          <h1 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white drop-shadow-md mb-6">
            Find your next home in Kenya
          </h1>

          {/* 4 Tabs right on top of the search bar */}
          <div className="flex justify-center sm:justify-start">
            <div className="inline-flex rounded-t-lg bg-white/95 backdrop-blur-md p-1 shadow-md">
              {TABS.map((tab) => {
                const active = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-md px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-150 ${
                      active
                        ? 'bg-ink text-white shadow-sm'
                        : 'text-[var(--color-text-secondary)] hover:text-ink'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Funda Search Box */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-stretch gap-2 rounded-2xl rounded-tl-none bg-white p-2.5 shadow-2xl"
          >
            {/* Location Input */}
            <div className="relative flex-1 flex items-center">
              <svg
                viewBox="0 0 24 24"
                className="pointer-events-none absolute left-3.5 h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
              </svg>
              <input
                type="text"
                value={place}
                onChange={(e) => setPlace(e.target.value)}
                placeholder="Place, neighborhood, or street (e.g. Kilimani, Westlands, Karen)"
                autoComplete="off"
                className="w-full rounded-xl bg-transparent py-3 pl-11 pr-3 text-sm sm:text-base text-ink placeholder:text-gray-400 outline-none focus:bg-gray-50"
              />
            </div>

            {/* Radius Dropdown */}
            <div className="sm:w-32 border-t sm:border-t-0 sm:border-l border-line flex items-center">
              <select
                value={radius}
                onChange={(e) => setRadius(e.target.value)}
                className="w-full bg-transparent py-3 px-3 text-xs sm:text-sm font-medium text-ink outline-none cursor-pointer"
              >
                {RADIUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Funda Signature Orange / Accent Search CTA */}
            <button
              type="submit"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#f7a100] hover:bg-[#e29300] active:bg-[#cc8500] px-7 py-3 text-sm sm:text-base font-bold text-ink shadow-md transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 text-ink"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.25"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
              </svg>
              <span>Search</span>
            </button>
          </form>

          {/* Quick Sub-Links */}
          <div className="mt-3 flex items-center justify-between px-1 text-xs text-white/90">
            <Link
              to="/map"
              className="font-medium underline-offset-4 hover:text-white hover:underline flex items-center gap-1"
            >
              <span>Search on the interactive map</span>
              <span>→</span>
            </Link>
            <span className="hidden sm:inline text-white/70">
              Verified Kenya property portal
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
