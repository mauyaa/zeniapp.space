import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Pill } from '../ds';

type Purpose = 'rent' | 'buy';

const TABS: { value: Purpose; label: string }[] = [
  { value: 'rent', label: 'For rent' },
  { value: 'buy', label: 'For sale' },
];

/** The three fastest objections, answered before they are asked. */
const TRUST_POINTS = [
  'Title deeds and property papers checked',
  'Every agent ID-verified before posting',
  'Free — buyers and renters never pay us',
];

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
    <section id="intro" className="border-b border-line bg-white pb-16 pt-16 md:pb-24 md:pt-24">
      <div className="mx-auto max-w-narrow px-6 text-center">
        <Pill>Free for buyers and renters</Pill>

        <h1 className="mt-6 text-ink">Verified homes for rent and sale in Nairobi</h1>

        <p className="mx-auto mt-5 max-w-prose text-[var(--color-text-secondary)]">
          We check the title deed and the agent&apos;s ID before a listing goes live, so the home
          you travel to see is the home that was advertised.
        </p>

        <form onSubmit={handleSubmit} className="mx-auto mt-10 max-w-2xl text-left">
          <div className="flex gap-1" role="group" aria-label="Rent or buy">
            {TABS.map((tab) => {
              const active = tab.value === purpose;
              return (
                <button
                  key={tab.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setPurpose(tab.value)}
                  className={`min-h-[44px] rounded-t-md px-5 py-3 text-sm font-medium transition-colors duration-200 ${
                    active
                      ? 'border border-b-0 border-line bg-white text-ink'
                      : 'text-[var(--color-text-secondary)] hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2 rounded-lg rounded-tl-none border border-line bg-white p-2 shadow-sm sm:flex-row">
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
              className="flex-1 rounded-md bg-transparent px-4 py-3 text-base text-ink outline-none transition-shadow placeholder:text-[var(--color-text-muted)] focus:shadow-[0_0_0_1.5px_var(--color-success)]"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-ink px-6 py-3 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-px hover:bg-ink-hover hover:shadow-sm"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
              </svg>
              Search
            </button>
          </div>
        </form>

        <div className="mt-5">
          <Link
            to="/map"
            className="inline-flex min-h-[44px] items-center md:min-h-0 text-sm font-medium text-[var(--color-accent)] transition-colors hover:text-ink"
          >
            Search on map →
          </Link>
        </div>

        <ul className="mx-auto mt-12 flex max-w-3xl flex-col gap-3 sm:flex-row sm:justify-center sm:gap-8">
          {TRUST_POINTS.map((point) => (
            <li
              key={point}
              className="flex items-center justify-center gap-2 text-sm text-[var(--color-text-secondary)]"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 flex-shrink-0 text-[var(--color-accent)]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M5 12l4 4L19 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
