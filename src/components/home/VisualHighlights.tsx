import React from 'react';
import { Link } from 'react-router-dom';
import { Section } from '../ds';

const HIGHLIGHTS = [
  {
    title: 'Work with verified agents',
    desc: 'Connect directly with identity-checked agents and vetted property managers.',
    image: '/assets/hand_holding_home.jpg',
    badge: 'Certified Agents',
    link: '/agentlogin',
    cta: 'Open agent portal',
  },
  {
    title: 'Every home inspected',
    desc: 'Inspected title deeds and verified photos before any listing appears.',
    image: '/assets/magnifying_glass_home.jpg',
    badge: '100% Verified',
    link: '/explore?verifiedOnly=true',
    cta: 'View verified listings',
  },
  {
    title: 'New developments',
    desc: 'Discover newly completed estates and modern off-plan projects.',
    image: '/assets/modern_arch_concept.jpg',
    badge: 'New Construction',
    link: '/explore?category=new-development',
    cta: 'Explore new builds',
  },
  {
    title: 'Spaces made for living',
    desc: 'Curated move-in ready homes across Nairobi with transparent pricing.',
    image: '/assets/find_your_home_card.jpg',
    badge: 'Curated Living',
    link: '/explore',
    cta: 'Browse all homes',
  },
];

export function VisualHighlights() {
  return (
    <Section id="highlights" tone="bone">
      <div className="mb-10 text-center max-w-xl mx-auto">
        <div className="eyebrow">&ldquo;WHY ZENI&rdquo;</div>
        <h2 className="mt-3 text-ink">Built for clarity and trust</h2>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          Everything you need to search, verify, and move in without scams or dead leads.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {HIGHLIGHTS.map((item) => (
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
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                  {item.desc}
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="p-5 pt-0">
              <Link
                to={item.link}
                className="inline-flex items-center text-xs font-semibold text-[var(--color-accent)] hover:text-ink transition-colors"
              >
                <span>{item.cta}</span>
                <span className="ml-1">→</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
