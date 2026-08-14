import React from 'react';
import { KENYA_HOME_IMAGES } from '../../constants/images';

const POINTS = [
  {
    title: 'The agent is a real, checked person',
    body: 'Everyone who posts on Zeni passes an identity check first. No anonymous sellers, and no photos borrowed from someone else’s listing.',
  },
  {
    title: 'Someone reads the listing before you do',
    body: 'We review the details and photos an agent supplies before it goes live. If it doesn’t add up, it doesn’t appear.',
  },
  {
    title: 'You keep your number until you want to share it',
    body: 'Message in the app, agree a time, and go and see the place. Every viewing is on record.',
  },
];

/**
 * Why you can trust what you're looking at, said plainly.
 *
 * This was three bordered cards with shield icons under a "Trust & safety"
 * eyebrow — the visual language of a bank explaining its fraud policy. The
 * substance was right and the framing was wrong: the worry here is personal,
 * so it reads better as someone talking than as a compliance panel.
 */
export function TrustBand() {
  return (
    <section
      id="trust"
      className="surface-bone grain scroll-mt-24 border-y border-[var(--color-bone-border)] py-16 md:py-[120px]"
    >
      <div className="mx-auto grid max-w-container gap-12 px-6 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="overflow-hidden rounded-lg">
          <img
            src={KENYA_HOME_IMAGES[2]}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] h-full w-full object-cover"
          />
        </div>

        <div>
          <h2>Most property scams in Kenya start the same way</h2>
          <p className="mt-4 text-[var(--color-text-secondary)]">
            A listing that isn&apos;t real, or an agent who isn&apos;t who they say they are. Zeni
            is built to catch both before you travel across Nairobi to find out.
          </p>

          <dl className="mt-10 space-y-8">
            {POINTS.map((point) => (
              <div key={point.title}>
                <dt className="text-lg font-medium text-ink">{point.title}</dt>
                <dd className="mt-2 leading-normal text-[var(--color-text-secondary)]">
                  {point.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
