import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { NEIGHBORHOODS_COVERED } from '../../constants/neighborhoods';

type Purpose = 'rent' | 'buy';

const TABS: { value: Purpose; label: string }[] = [
  { value: 'rent', label: 'To rent' },
  { value: 'buy', label: 'To buy' },
];

/**
 * Direct links into every neighbourhood guide we publish.
 *
 * These are real crawlable routes (/rent/:slug, /buy/:slug), so this doubles as
 * the landing page's main internal-linking surface for search engines.
 */
export function PopularAreas() {
  const [purpose, setPurpose] = useState<Purpose>('rent');

  return (
    <section
      id="areas"
      className="py-20 px-4 md:px-12 border-b border-[var(--zeni-black)]/10 bg-[var(--zeni-white)] scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="font-sans text-2xl font-semibold tracking-tight text-[var(--zeni-black)] sm:text-3xl">
              Popular neighbourhoods
            </h2>
            <p className="mt-1 text-sm text-[var(--zeni-black)]/55">
              Browse verified homes area by area.
            </p>
          </div>
          <div className="flex gap-1" role="group" aria-label="Rent or buy">
            {TABS.map((tab) => {
              const active = tab.value === purpose;
              return (
                <button
                  key={tab.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setPurpose(tab.value)}
                  className={`font-mono text-xs uppercase tracking-[0.15em] px-5 py-2.5 rounded-md transition-colors ${
                    active
                      ? 'bg-[var(--zeni-green)] text-white'
                      : 'bg-[var(--zeni-black)]/5 text-[var(--zeni-black)]/55 hover:text-[var(--zeni-black)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {NEIGHBORHOODS_COVERED.map((area) => (
            <li key={area.slug}>
              <Link
                to={`/${purpose}/${area.slug}`}
                className="block rounded-xl border border-[var(--zeni-black)]/8 px-5 py-4 text-sm text-[var(--zeni-black)]/70 hover:border-[var(--zeni-green)] hover:text-[var(--zeni-black)] transition-colors"
              >
                {area.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
