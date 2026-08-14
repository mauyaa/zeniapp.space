import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { NEIGHBORHOODS_COVERED } from '../../constants/neighborhoods';
import { Section, Eyebrow } from '../ds';

type Purpose = 'rent' | 'buy';

const TABS: { value: Purpose; label: string }[] = [
  { value: 'rent', label: 'To rent' },
  { value: 'buy', label: 'To buy' },
];

/**
 * Direct links into every neighbourhood guide we publish.
 *
 * These are real crawlable routes (/rent/:slug, /buy/:slug), so this doubles as
 * the home page's main internal-linking surface for search engines.
 */
export function PopularAreas() {
  const [purpose, setPurpose] = useState<Purpose>('rent');

  return (
    <Section id="areas">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow>Areas</Eyebrow>
          <h2 className="mt-4">Popular neighbourhoods</h2>
          <p className="mt-4 text-[var(--color-text-secondary)]">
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
                className={`min-h-[44px] rounded-md px-4 py-2.5 text-sm font-medium transition-colors duration-200 ${
                  active
                    ? 'bg-ink text-white'
                    : 'border border-line text-[var(--color-text-secondary)] hover:bg-subtle hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {NEIGHBORHOODS_COVERED.map((area) => (
          <li key={area.slug}>
            <Link
              to={`/${purpose}/${area.slug}`}
              className="block rounded-lg border border-line px-5 py-4 text-sm text-[var(--color-text-secondary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-line hover:text-ink hover:shadow-sm"
            >
              {area.title}
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
