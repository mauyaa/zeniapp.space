import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { NEIGHBORHOODS_COVERED } from '../../constants/neighborhoods';
import { ZeniMark } from '../brand/ZeniMark';
import { Section } from '../ds';

type Purpose = 'rent' | 'buy';

const TABS: { value: Purpose; label: string }[] = [
  { value: 'rent', label: 'To rent' },
  { value: 'buy', label: 'To buy' },
];

/**
 * Neighbourhoods, in the brand's own language.
 *
 * These briefly carried stock interiors captioned "Westlands", "Karen" and so
 * on. Two problems: the library only held four distinct photographs, so tiles
 * visibly repeated, and none of them depicted the place named underneath —
 * captioning a generic apartment with a real Nairobi neighbourhood is a small
 * lie on a page whose whole argument is that the listings are real.
 *
 * Until there is genuine photography of each area, the tiles are typographic
 * and carry the mark instead. Each is a real crawlable route, so this remains
 * the page's main internal-linking surface.
 */
export function PopularAreas() {
  const [purpose, setPurpose] = useState<Purpose>('rent');

  return (
    <Section id="areas">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2>Where do you want to live?</h2>
          <p className="mt-3 text-[var(--color-text-secondary)]">
            Nairobi neighbourhoods we cover today.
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

      <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
        {NEIGHBORHOODS_COVERED.map((area) => (
          <li key={area.slug}>
            <Link
              to={`/${purpose}/${area.slug}`}
              className="group relative flex aspect-[5/3] flex-col justify-between overflow-hidden rounded-lg border border-line bg-white p-5 transition-all duration-200 ease-[var(--ease-swing)] hover:-translate-y-1 hover:border-accent-line hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
            >
              <div
                aria-hidden="true"
                className="zeni-diagonals absolute inset-0 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
              />
              <ZeniMark
                size={26}
                className="relative text-ink/15 transition-colors duration-300 group-hover:text-[var(--color-accent)]/40"
              />
              <span className="relative text-lg font-medium text-ink">{area.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
