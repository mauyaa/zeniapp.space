import React from 'react';
import { SiteHeader } from '../components/home/SiteHeader';
import { SiteFooter } from '../components/home/SiteFooter';
import { HomeHero } from '../components/home/HomeHero';
import { FeaturedListings } from '../components/home/FeaturedListings';
import { VisualHighlights } from '../components/home/VisualHighlights';
import { ClosingCta } from '../components/home/ClosingCta';

export function ZeniHome() {
  return (
    <div className="min-h-screen bg-white">
      <SiteHeader />
      <main>
        <HomeHero />
        <FeaturedListings />
        <VisualHighlights />
        <ClosingCta />
      </main>
      <SiteFooter />
    </div>
  );
}

export default ZeniHome;
