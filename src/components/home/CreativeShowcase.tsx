import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Sparkles, Compass, CheckCircle, ArrowRight } from 'lucide-react';

export function CreativeShowcase() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white via-slate-50/60 to-white border-b border-slate-200/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200/60 px-3.5 py-1 text-xs font-bold text-emerald-800 uppercase tracking-widest mb-3">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
            The Zeni Difference
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Direct, authentic, and built around your journey
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            We combined verified Kenyan land-market data with intuitive tools so you can discover, inspect, and secure property with zero stress.
          </p>
        </div>

        {/* 4 Creative Visual Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card 1: Find Your Home - Boomerang Collage */}
          <div className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-slate-300">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              <div className="order-2 sm:order-1 space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                  Curated Spaces
                </span>
                <h3 className="text-2xl font-bold text-slate-900">
                  Creating homes you want to come back to
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  From sun-drenched apartments in Kilimani to serene family villas in Karen. Every space is curated for real everyday living.
                </p>
                <div className="pt-2">
                  <Link
                    to="/explore"
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-emerald-700 hover:gap-3"
                  >
                    Browse Collections
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="order-1 sm:order-2 flex justify-center">
                <div className="relative aspect-[3/4] w-full max-w-[240px] overflow-hidden rounded-2xl bg-slate-100 shadow-md transition-transform duration-500 group-hover:scale-105">
                  <img
                    src="/assets/find_your_home_card.jpg"
                    alt="Find your home curated spaces"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute bottom-3 left-3 text-[10px] font-bold uppercase tracking-wider text-white bg-black/60 backdrop-blur-md px-2 py-0.5 rounded">
                    Living Spaces
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Magnifying Glass Scrutiny - Zero Scams */}
          <div className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-slate-300">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              <div className="order-2 sm:order-1 space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
                  Full Transparency
                </span>
                <h3 className="text-2xl font-bold text-slate-900">
                  Under the magnifying glass before going live
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Every title deed, photo set, and agent credential passes through manual and automated vetting. If it doesn’t add up, it never appears.
                </p>
                <div className="pt-2">
                  <Link
                    to="/explore?verifiedOnly=true"
                    className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-amber-700 hover:gap-3"
                  >
                    View Verified Only
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="order-1 sm:order-2 flex justify-center">
                <div className="relative aspect-square w-full max-w-[240px] overflow-hidden rounded-2xl bg-slate-100 shadow-md transition-transform duration-500 group-hover:scale-105">
                  <img
                    src="/assets/magnifying_glass_home.jpg"
                    alt="Inspected listings with magnifying glass"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-3 left-3 text-[10px] font-bold uppercase tracking-wider text-white bg-black/60 backdrop-blur-md px-2 py-0.5 rounded">
                    100% Vetted
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Hand Holding Home - In Good Hands */}
          <div className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-slate-300">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              <div className="order-2 sm:order-1 space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                  Trusted Partners
                </span>
                <h3 className="text-2xl font-bold text-slate-900">
                  Your property search in reliable hands
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Connect directly with verified local real estate agents who value punctuality, honest disclosures, and seamless viewing scheduling.
                </p>
                <div className="pt-2">
                  <Link
                    to="/agentlogin"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-all duration-200 hover:bg-slate-50 hover:border-slate-400 hover:gap-3"
                  >
                    Meet Our Agents
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="order-1 sm:order-2 flex justify-center">
                <div className="relative aspect-square w-full max-w-[240px] overflow-hidden rounded-2xl bg-slate-100 shadow-md transition-transform duration-500 group-hover:scale-105">
                  <img
                    src="/assets/hand_holding_home.jpg"
                    alt="Trusted real estate agents in your hands"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-3 left-3 text-[10px] font-bold uppercase tracking-wider text-white bg-black/60 backdrop-blur-md px-2 py-0.5 rounded">
                    Direct Dealings
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Modern Arch Concept - New Construction */}
          <div className="group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-slate-300">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              <div className="order-2 sm:order-1 space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-blue-700">
                  Next-Gen Living
                </span>
                <h3 className="text-2xl font-bold text-slate-900">
                  New developments & architectural concepts
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Discover off-plan launches, sustainable green buildings, and prime residential developments with flexible payment stages.
                </p>
                <div className="pt-2">
                  <Link
                    to="/explore?category=new-development"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-blue-700 hover:gap-3"
                  >
                    Explore Off-Plan
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="order-1 sm:order-2 flex justify-center">
                <div className="relative aspect-square w-full max-w-[240px] overflow-hidden rounded-2xl bg-slate-100 shadow-md transition-transform duration-500 group-hover:scale-105">
                  <img
                    src="/assets/modern_arch_concept.jpg"
                    alt="Modern architectural design developments"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-3 left-3 text-[10px] font-bold uppercase tracking-wider text-white bg-black/60 backdrop-blur-md px-2 py-0.5 rounded">
                    New Builds
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
