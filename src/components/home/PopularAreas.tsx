import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { NEIGHBORHOODS_COVERED } from '../../constants/neighborhoods';
import { KENYA_HOME_IMAGES } from '../../constants/images';
import { Section } from '../ds';

type Purpose = 'rent' | 'buy';

const TABS: { value: Purpose; label: string }[] = [
  { value: 'rent', label: 'To rent' },
  { value: 'buy', label: 'To buy' },
];

/**
 * Neighbourhoods as places, not as a list of links.
 *
 * These were bordered text tiles, which is what a bank's branch finder looks
 * like. Somewhere you might live deserves a picture. Each one is a real
 * crawlable route (/rent/:slug, /buy/:slug), so this is still the page's main
 * internal-linking surface.
 */
export function PopularAreas() {
  const [purpose, setPurpose] = useState<Purpose>('rent');

  return (
    <Section id="areas">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2>Where do you want to live?</h2>
          <p className="mt-3 text-[var(--color-text-secondary)]">
            Nairobi neighbourhoods, with what they actually cost.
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

      <ul className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3">
        {NEIGHBORHOODS_COVERED.map((area, index) => (
          <li key={area.slug}>
            <Link
              to={`/${purpose}/${area.slug}`}
              className="group relative block overflow-hidden rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
            >
              <div className="aspect-[4/3] overflow-hidden bg-subtle">
                <img
                  src={KENYA_HOME_IMAGES[index % KENYA_HOME_IMAGES.length]}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[600ms] ease-[var(--ease-swing)] group-hover:scale-105"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
              />
              <span className="absolute bottom-4 left-4 text-lg font-medium text-white">
                {area.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
