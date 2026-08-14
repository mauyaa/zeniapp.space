import React, { useState } from 'react';
import { SiteHeader } from '../components/home/SiteHeader';
import { SiteFooter } from '../components/home/SiteFooter';
import { HomeHero } from '../components/home/HomeHero';
import { FeaturedListings } from '../components/home/FeaturedListings';
import { HowItWorks } from '../components/home/HowItWorks';
import { Comparison } from '../components/home/Comparison';
import { TrustBand } from '../components/home/TrustBand';
import { Segments } from '../components/home/Segments';
import { PopularAreas } from '../components/home/PopularAreas';
import { ClosingCta } from '../components/home/ClosingCta';
import { Section, EyebrowNumbered } from '../components/ds';
import { FAQS } from './constants';

/** Single-open accordion; the chevron rotates rather than the row jumping. */
function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="faq" width="narrow" tone="bone">
      <EyebrowNumbered index="07">FAQ</EyebrowNumbered>
      <h2 className="mt-4">Common questions</h2>

      <dl className="mt-10 border-t border-line">
        {FAQS.map((faq, index) => {
          const open = openIndex === index;
          return (
            <div key={faq.q} className="border-b border-line">
              <dt>
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : index)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span className="text-base font-medium text-ink">{faq.q}</span>
                  <svg
                    viewBox="0 0 24 24"
                    className={`h-4 w-4 flex-shrink-0 text-[var(--color-text-muted)] transition-transform duration-200 ${
                      open ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    aria-hidden="true"
                  >
                    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </dt>
              {open && (
                <dd className="max-w-prose pb-6 text-base leading-normal text-[var(--color-text-secondary)]">
                  {faq.a}
                </dd>
              )}
            </div>
          );
        })}
      </dl>
    </Section>
  );
}

/**
 * Public home page.
 *
 * Ordered as a journey rather than a brochure: search first, then real
 * inventory, then each objection in the order a visitor hits it — how it
 * works, how it compares to what they use today, why it is safe, who it is
 * for — and finally the areas index and the closing call to action.
 */
export function ZeniHome() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <HomeHero />
        <FeaturedListings />
        <HowItWorks />
        <Comparison />
        <TrustBand />
        <Segments />
        <PopularAreas />
        <Faq />
        <ClosingCta />
      </main>
      <SiteFooter />
    </div>
  );
}

export default ZeniHome;
