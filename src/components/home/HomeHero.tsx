import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { KENYA_HOME_IMAGES } from '../../constants/images';

type Purpose = 'rent' | 'buy';

const TABS: { value: Purpose; label: string }[] = [
  { value: 'rent', label: 'For rent' },
  { value: 'buy', label: 'For sale' },
];

const HERO_IMAGE = KENYA_HOME_IMAGES[0];

/**
 * The product's front door: choose intent, type a place, search.
 *
 * Submits to /explore, which already reads `purpose` and `q`, so there is no
 * second search implementation to keep in sync.
 */
export function HomeHero() {
  const navigate = useNavigate();
  const [purpose, setPurpose] = useState<Purpose>('rent');
  const [place, setPlace] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams({ purpose });
    const trimmed = place.trim();
    if (trimmed) params.set('q', trimmed);
    navigate(`/explore?${params.toString()}`);
  };

  return (
    <section id="intro" className="relative isolate">
      <img
        src={HERO_IMAGE}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-black/65 via-black/45 to-black/65"
      />

      <div className="mx-auto flex min-h-[560px] max-w-4xl flex-col items-center justify-center px-4 py-24 text-center">
        <h1 className="font-sans text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Find your next home in Nairobi
        </h1>
        <p className="mt-4 max-w-xl text-base text-white/80">
          Every listing checked. Every agent ID-verified. Free to search.
        </p>

        <div className="mt-10 w-full max-w-2xl text-left">
          <div className="flex gap-1" role="group" aria-label="Rent or buy">
            {TABS.map((tab) => {
              const active = tab.value === purpose;
              return (
                <button
                  key={tab.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setPurpose(tab.value)}
                  className={`rounded-t-lg px-6 py-3 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-white text-[var(--zeni-black)]'
                      : 'bg-black/30 text-white/80 hover:bg-black/40 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-2 rounded-b-xl rounded-tr-xl bg-white p-2 shadow-2xl sm:flex-row"
          >
            <label htmlFor="home-hero-place" className="sr-only">
              City, neighbourhood, or area
            </label>
            <input
              id="home-hero-place"
              type="text"
              value={place}
              onChange={(event) => setPlace(event.target.value)}
              placeholder="City, neighbourhood, or area"
              autoComplete="address-level2"
              className="flex-1 bg-transparent px-4 py-3.5 text-base text-[var(--zeni-black)] outline-none placeholder:text-[var(--zeni-black)]/40"
            />
            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-lg bg-[var(--zeni-green)] px-8 py-3.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
              </svg>
              Search
            </button>
          </form>

          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <Link to="/map" className="text-white/85 underline-offset-4 hover:underline">
              Search on map →
            </Link>
            <Link to="/register" className="text-white/85 underline-offset-4 hover:underline">
              Create a free account →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
