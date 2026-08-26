import React, { useState } from 'react';
import { SiteHeader } from '../components/home/SiteHeader';
import { SiteFooter } from '../components/home/SiteFooter';
import { HomeHero } from '../components/home/HomeHero';
import { QuickCategoryGrid } from '../components/home/QuickCategoryGrid';
import { FeaturedListings } from '../components/home/FeaturedListings';
import { CreativeShowcase } from '../components/home/CreativeShowcase';
import { FundaTools } from '../components/home/FundaTools';
import { HowItWorks } from '../components/home/HowItWorks';
import { TrustBand } from '../components/home/TrustBand';
import { Segments } from '../components/home/Segments';
import { PopularAreas } from '../components/home/PopularAreas';
import { ClosingCta } from '../components/home/ClosingCta';
import { Section } from '../components/ds';
import { FAQS } from './constants';

/** Single-open accordion; the chevron rotates rather than the row jumping. */
function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="faq" width="narrow" tone="bone">
      <h2>Common questions</h2>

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
 * Public home page redesigned with Funda.nl direct approach:
 * - Upper-middle GIF showcase banner
 * - 4-tab search console (Buy, Rent, New Construction, Recreation)
 * - Direct quick category entrance points
 * - Live verified property grid with category filter
 * - Creative visual storytelling & verification showcase
 * - Interactive valuation & mortgage tools
 * - Neighborhood guide with median prices
 * - Trust & safety clarity
 */
export function ZeniHome() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <HomeHero />
        <QuickCategoryGrid />
        <FeaturedListings />
        <CreativeShowcase />
        <FundaTools />
        <HowItWorks />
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

