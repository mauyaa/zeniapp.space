import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

type Purpose = 'buy' | 'rent';

const PURPOSES: { value: Purpose; label: string }[] = [
  { value: 'rent', label: 'For rent' },
  { value: 'buy', label: 'For sale' },
];

/**
 * Primary entry point into the product: pick an intent, type a place, search.
 *
 * Navigates to /explore, which already reads `purpose` and `q` from the query
 * string, so this reuses the existing search rather than introducing a second
 * code path for filtering listings.
 */
export function LandingSearch() {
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
    <div className="w-full max-w-xl">
      <div className="flex gap-1" role="group" aria-label="What are you looking for?">
        {PURPOSES.map((option) => {
          const active = option.value === purpose;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              onClick={() => setPurpose(option.value)}
              className={`font-mono text-xs uppercase tracking-[0.15em] px-5 py-3 rounded-t-lg transition-colors ${
                active
                  ? 'bg-[var(--zeni-white)] text-[var(--zeni-black)] shadow-[0_-1px_0_rgba(0,0,0,0.06)]'
                  : 'bg-[var(--zeni-black)]/5 text-[var(--zeni-black)]/55 hover:text-[var(--zeni-black)]'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row gap-2 bg-[var(--zeni-white)] p-2 rounded-b-lg rounded-tr-lg shadow-lg shadow-black/5 border border-[var(--zeni-black)]/8"
      >
        <label htmlFor="landing-search-place" className="sr-only">
          City, neighbourhood, or area
        </label>
        <input
          id="landing-search-place"
          type="text"
          value={place}
          onChange={(event) => setPlace(event.target.value)}
          placeholder="City, neighbourhood, or area"
          autoComplete="address-level2"
          className="flex-1 bg-transparent px-4 py-3.5 text-base outline-none text-[var(--zeni-black)] placeholder:text-[var(--zeni-black)]/40"
        />
        <button
          type="submit"
          className="flex items-center justify-center gap-2 bg-[var(--zeni-green)] text-white px-7 py-3.5 rounded-md font-mono text-xs uppercase tracking-[0.15em] hover:opacity-90 transition-opacity"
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

      <div className="mt-3">
        <Link
          to="/map"
          className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--zeni-black)]/55 hover:text-[var(--zeni-black)] transition-colors"
        >
          Search on map →
        </Link>
      </div>
    </div>
  );
}
