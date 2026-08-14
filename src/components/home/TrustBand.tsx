import React from 'react';
import { Section, EyebrowNumbered, Card } from '../ds';

const POINTS = [
  {
    title: 'Reviewed before publishing',
    body: 'Our team checks every listing against the details and photos the agent supplies before it goes live.',
  },
  {
    title: 'Agents identity-checked',
    body: 'Every agent passes an identity check before they can post. No anonymous sellers.',
  },
  {
    title: 'Viewings on record',
    body: 'Book in-app and get a confirmation, a reminder, and the exact location — with a record of who you dealt with.',
  },
];

function ShieldIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path
        d="M12 3l7 3v6c0 5-3.5 8-7 9-3.5-1-7-4-7-9V6l7-3z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TrustBand() {
  return (
    <Section id="trust" tone="bone">
      <EyebrowNumbered index="04">Trust &amp; safety</EyebrowNumbered>
      <h2 className="mt-4">Built to stop scams before they reach you</h2>
      <p className="mt-4 max-w-prose text-[var(--color-text-secondary)]">
        Most property fraud in Kenya starts with a fake listing or a fake agent. We check both.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {POINTS.map((point) => (
          <Card key={point.title}>
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-accent-wash text-[var(--color-accent)]">
              <ShieldIcon />
            </div>
            <h3 className="mt-5 text-ink">{point.title}</h3>
            <p className="mt-2 text-sm leading-normal text-[var(--color-text-secondary)]">
              {point.body}
            </p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
