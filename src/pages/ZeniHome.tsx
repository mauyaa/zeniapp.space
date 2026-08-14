import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SiteHeader } from '../components/home/SiteHeader';
import { SiteFooter } from '../components/home/SiteFooter';
import { HomeHero } from '../components/home/HomeHero';
import { FeaturedListings } from '../components/home/FeaturedListings';
import { TrustBand } from '../components/home/TrustBand';
import { PopularAreas } from '../components/landing/PopularAreas';
import { FAQS } from './constants';

const AGENT_BENEFITS = [
  'A verified badge on every listing you post.',
  'One inbox for buyers and tenants who are ready to view.',
  'Set your availability once — viewings book themselves.',
];

function AgentBand() {
  return (
    <section id="agents" className="scroll-mt-24 bg-white py-16">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="font-sans text-2xl font-semibold tracking-tight text-[var(--zeni-black)] sm:text-3xl">
            For agents who want serious leads
          </h2>
          <p className="mt-3 max-w-lg text-[var(--zeni-black)]/60">
            Get verified once, then reach buyers and renters who already trust the badge.
          </p>
          <Link
            to="/agentlogin"
            className="mt-6 inline-block rounded-lg bg-[var(--zeni-green)] px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            Open agent portal →
          </Link>
        </div>
        <ul className="space-y-4 rounded-xl border border-[var(--zeni-black)]/10 bg-[#FAF8F4] p-6">
          {AGENT_BENEFITS.map((benefit) => (
            <li key={benefit} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--zeni-green)]"
              />
              <span className="text-sm leading-relaxed text-[var(--zeni-black)]/70">{benefit}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="scroll-mt-24 border-t border-[var(--zeni-black)]/10 bg-white py-16"
    >
      <div className="mx-auto max-w-3xl px-4">
        <h2 className="font-sans text-2xl font-semibold tracking-tight text-[var(--zeni-black)] sm:text-3xl">
          Common questions
        </h2>
        <dl className="mt-8 divide-y divide-[var(--zeni-black)]/10 border-y border-[var(--zeni-black)]/10">
          {FAQS.map((faq, index) => {
            const open = openIndex === index;
            return (
              <div key={faq.q}>
                <dt>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenIndex(open ? null : index)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left"
                  >
                    <span className="font-medium text-[var(--zeni-black)]">{faq.q}</span>
                    <svg
                      viewBox="0 0 24 24"
                      className={`h-4 w-4 flex-shrink-0 text-[var(--zeni-black)]/45 transition-transform ${
                        open ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </dt>
                {open && (
                  <dd className="pb-5 text-sm leading-relaxed text-[var(--zeni-black)]/65">
                    {faq.a}
                  </dd>
                )}
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}

/**
 * Public home page.
 *
 * Structured as a property portal rather than a brochure: search first, real
 * inventory second, and everything else below that.
 */
export function ZeniHome() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <HomeHero />
        <FeaturedListings />
        <PopularAreas />
        <TrustBand />
        <AgentBand />
        <Faq />
      </main>
      <SiteFooter />
    </div>
  );
}

export default ZeniHome;
