import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MarkStage } from '../brand/MarkStage';

type Purpose = 'rent' | 'buy';

const TABS: { value: Purpose; label: string }[] = [
  { value: 'rent', label: 'For rent' },
  { value: 'buy', label: 'For sale' },
];

/**
 * Hero built from the brand mark rather than a photograph.
 *
 * Stock interiors were doing the work here, and they were generic — the same
 * borrowed apartment that appears on every property site. The animated mark is
 * ours, weighs nothing, and never looks like someone else's home.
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
    <section id="intro" className="surface-bone grain border-b border-[var(--color-bone-border)]">
      <div className="mx-auto grid max-w-container items-center gap-12 px-6 py-16 md:py-24 lg:grid-cols-[1.05fr,0.95fr] lg:gap-16">
        <div>
          {/* Meta-label: the thing, named as the thing. */}
          <div className="eyebrow">&ldquo;FIND A HOME&rdquo;</div>

          <h1 className="mt-5 text-ink">A home in Nairobi you can actually move into</h1>

          <p className="mt-5 max-w-xl text-[var(--color-text-secondary)]">
            Every agent is identity-checked and every listing is reviewed before it goes live.
            Searching is free.
          </p>

          <form onSubmit={handleSubmit} className="mt-10 max-w-2xl">
            <div className="flex gap-1">
              {TABS.map((tab) => {
                const active = tab.value === purpose;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPurpose(tab.value)}
                    className={`min-h-[44px] rounded-t-lg px-6 py-3 text-sm font-medium transition-colors duration-200 ${
                      active
                        ? 'bg-white text-ink'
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
                placeholder="Where do you want to live? Try Kilimani"
                autoComplete="address-level2"
                className="flex-1 rounded-md bg-transparent px-4 py-4 text-base text-ink outline-none placeholder:text-[var(--color-text-muted)] focus:shadow-[0_0_0_1.5px_var(--color-success)]"
              />
              <button
                type="submit"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-md bg-ink px-8 text-base font-medium text-white transition-all duration-200 ease-[var(--ease-swing)] hover:-translate-y-px hover:bg-ink-hover"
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
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--color-accent)] underline-offset-4 hover:text-ink hover:underline"
            >
              Or search on the map →
            </Link>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <MarkStage />
        </div>
      </div>
    </section>
  );
}
