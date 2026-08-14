import React from 'react';
import { Link } from 'react-router-dom';
import { Section, EyebrowNumbered, Card } from '../ds';

const SEGMENTS = [
  {
    title: 'Renters',
    body: 'Find a place you can actually move into, and book the viewing without handing over your number first.',
    cta: 'Browse rentals',
    to: '/explore?purpose=rent',
  },
  {
    title: 'Buyers',
    body: 'See the title deed status before you travel, and compare asking prices by neighbourhood.',
    cta: 'Browse homes for sale',
    to: '/explore?purpose=buy',
  },
  {
    title: 'Agents & landlords',
    body: 'Get verified once, then reach people who are ready to view instead of chasing dead leads.',
    cta: 'Open agent portal',
    to: '/agentlogin',
  },
];

export function Segments() {
  return (
    <Section id="segments">
      <EyebrowNumbered index="05">Who it&apos;s for</EyebrowNumbered>
      <h2 className="mt-4">Built for both sides of the deal</h2>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {SEGMENTS.map((segment) => (
          <Card key={segment.title} interactive className="flex flex-col">
            <h3 className="text-ink">{segment.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-normal text-[var(--color-text-secondary)]">
              {segment.body}
            </p>
            <Link
              to={segment.to}
              className="mt-6 inline-flex min-h-[44px] items-center md:min-h-0 text-sm font-medium text-[var(--color-accent)] transition-colors hover:text-ink"
            >
              {segment.cta} →
            </Link>
          </Card>
        ))}
      </div>
    </Section>
  );
}
