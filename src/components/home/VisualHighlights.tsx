import React from 'react';
import { Section } from '../ds';

const TRUST_PILLARS = [
  {
    badge: 'Agent Verification',
    title: 'Identity-Checked Agents',
    desc: 'Every agent passes national ID and agency registration checks before listing properties on Zeni.',
    image: '/assets/hand_holding_home.jpg',
  },
  {
    badge: 'Deed Verification',
    title: 'Title Deed Authenticity',
    desc: 'Ownership records and cadastral boundaries are reviewed to protect buyers from double-allocation scams.',
    image: '/assets/magnifying_glass_home.jpg',
  },
  {
    badge: 'New Developments',
    title: 'Approved Building Plans',
    desc: 'Verify architectural blueprints, NCA compliance, and developer delivery records on off-plan projects.',
    image: '/assets/modern_arch_concept.jpg',
  },
  {
    badge: 'Safe Viewings',
    title: 'Recorded Tour Scheduling',
    desc: 'Book physical visits directly in-app with verified timestamp records and zero upfront booking fees.',
    image: '/assets/find_your_home_card.jpg',
  },
];

export function VisualHighlights() {
  return (
    <Section id="highlights" tone="bone">
      <div className="mb-10 text-center max-w-xl mx-auto">
        <div className="eyebrow">THE ZENI STANDARD</div>
        <h2 className="mt-3 text-ink">Built for genuine trust in Kenya</h2>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          Real property data, verified agents, and transparent verification before you travel for viewings.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {TRUST_PILLARS.map((item) => (
          <div
            key={item.title}
            className="flex flex-col justify-between overflow-hidden rounded-xl border border-line bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
          >
            <div>
              {/* Card Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-subtle">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-white/95 backdrop-blur-sm px-2.5 py-1 text-[11px] font-semibold text-ink shadow-sm">
                  {item.badge}
                </span>
              </div>

              {/* Text */}
              <div className="p-5">
                <h3 className="text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                  {item.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
