import React from 'react';

const POINTS = [
  {
    title: 'Documents checked',
    body: 'We verify the title deed and property papers before a listing goes live.',
  },
  {
    title: 'Agents ID-verified',
    body: 'Every agent passes an identity check before they can post anything.',
  },
  {
    title: 'Viewings on record',
    body: 'Book in-app and get a confirmation, a reminder, and the exact location.',
  },
];

/** Compact answer to "why should I trust this listing?" — three claims, no filler. */
export function TrustBand() {
  return (
    <section
      id="trust"
      className="scroll-mt-24 border-y border-[var(--zeni-black)]/10 bg-[#FAF8F4] py-16"
    >
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="font-sans text-2xl font-semibold tracking-tight text-[var(--zeni-black)] sm:text-3xl">
          Built to stop scams before they reach you
        </h2>
        <p className="mt-2 max-w-2xl text-[var(--zeni-black)]/60">
          Most property fraud in Kenya starts with a fake listing or a fake agent. We check both.
        </p>

        <dl className="mt-10 grid gap-8 sm:grid-cols-3">
          {POINTS.map((point) => (
            <div key={point.title}>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--zeni-green)]/10 text-[var(--zeni-green)]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M5 12l4 4L19 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <dt className="mt-4 font-medium text-[var(--zeni-black)]">{point.title}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-[var(--zeni-black)]/60">
                {point.body}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
