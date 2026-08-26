import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export type Purpose = 'buy' | 'rent' | 'new_construction' | 'recreation';

const TABS: { value: Purpose; label: string }[] = [
  { value: 'buy', label: 'For sale' },
  { value: 'rent', label: 'For rent' },
  { value: 'new_construction', label: 'New construction' },
  { value: 'recreation', label: 'Recreation' },
];

export function HomeHero() {
  const navigate = useNavigate();
  const [purpose, setPurpose] = useState<Purpose>('buy');
  const [place, setPlace] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams();

    if (purpose === 'buy') {
      params.set('purpose', 'buy');
    } else if (purpose === 'rent') {
      params.set('purpose', 'rent');
    } else if (purpose === 'new_construction') {
      params.set('category', 'new-development');
      params.set('purpose', 'buy');
    } else if (purpose === 'recreation') {
      params.set('category', 'recreation');
    }

    const trimmed = place.trim();
    if (trimmed) params.set('q', trimmed);
    navigate(`/explore?${params.toString()}`);
  };

  return (
    <section id="intro" className="surface-bone grain border-b border-[var(--color-bone-border)] py-8 md:py-14">
      <div className="mx-auto grid max-w-container items-center gap-8 px-6 lg:grid-cols-[1.1fr,0.9fr] lg:gap-12">
        
        {/* Left Column: Direct Search & Headline */}
        <div>
          <div className="eyebrow">&ldquo;FIND A HOME&rdquo;</div>

          <h1 className="mt-3 text-ink">
            A home in Kenya you can actually move into
          </h1>

          <p className="mt-3 max-w-xl text-base text-[var(--color-text-secondary)]">
            Every agent is identity-checked and every listing is reviewed before it goes live.
            Searching is free.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 max-w-xl">
            <div className="flex gap-1 overflow-x-auto no-scrollbar">
              {TABS.map((tab) => {
                const active = tab.value === purpose;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPurpose(tab.value)}
                    className={`min-h-[40px] whitespace-nowrap rounded-t-md px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                      active
                        ? 'bg-white text-ink shadow-sm'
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
                Where do you want to live?
              </label>
              <input
                id="home-hero-place"
                type="text"
                value={place}
                onChange={(event) => setPlace(event.target.value)}
                placeholder="Where do you want to live? Try Kilimani, Westlands"
                autoComplete="address-level2"
                className="flex-1 rounded-md bg-transparent px-3.5 py-3 text-base text-ink outline-none placeholder:text-[var(--color-text-muted)] focus:shadow-[0_0_0_1.5px_var(--color-accent)]"
              />
              <button
                type="submit"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-ink px-6 text-sm font-medium text-white transition-all duration-200 hover:bg-ink-hover"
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
            </div>
          </form>

          <div className="mt-4">
            <Link
              to="/map"
              className="inline-flex items-center text-sm font-medium text-[var(--color-accent)] underline-offset-4 hover:text-ink hover:underline"
            >
              Or search on the map →
            </Link>
          </div>
        </div>

        {/* Right Column: Clean Framed House Visual GIF */}
        <div className="flex justify-center lg:justify-end">
          <div className="w-full max-w-[480px] overflow-hidden rounded-xl border border-line bg-white shadow-sm">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink">
              <img
                src="/assets/hero_banner.gif"
                alt="Zeni Property Portal"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
