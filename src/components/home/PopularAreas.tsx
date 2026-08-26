import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { NEIGHBORHOODS_COVERED } from '../../constants/neighborhoods';
import { ZeniMark } from '../brand/ZeniMark';
import { Section } from '../ds';
import { MapPin, TrendingUp } from 'lucide-react';

type Purpose = 'rent' | 'buy';

const TABS: { value: Purpose; label: string }[] = [
  { value: 'rent', label: 'To rent' },
  { value: 'buy', label: 'To buy' },
];

const AREA_STATS: Record<string, { rentAvg: string; buyAvg: string; tag: string }> = {
  westlands: { rentAvg: 'KES 65K/mo', buyAvg: 'KES 14M', tag: 'Vibrant & Modern' },
  kilimani: { rentAvg: 'KES 55K/mo', buyAvg: 'KES 11M', tag: 'High Rental Yield' },
  karen: { rentAvg: 'KES 180K/mo', buyAvg: 'KES 65M', tag: 'Spacious & Leafy' },
  lavington: { rentAvg: 'KES 120K/mo', buyAvg: 'KES 35M', tag: 'Prime Family Estates' },
  runda: { rentAvg: 'KES 250K/mo', buyAvg: 'KES 80M', tag: 'Diplomatic Enclave' },
  parklands: { rentAvg: 'KES 60K/mo', buyAvg: 'KES 13M', tag: 'Central & Walkable' },
};

export function PopularAreas() {
  const [purpose, setPurpose] = useState<Purpose>('rent');

  return (
    <Section id="areas" className="bg-white">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
            Nairobi Neighbourhood Guide
          </span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Where do you want to live?
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Compare median prices and verified inventory across Nairobi&apos;s prime zones.
          </p>
        </div>
        <div className="flex gap-1 bg-slate-100 p-1 rounded-xl" role="group" aria-label="Rent or buy">
          {TABS.map((tab) => {
            const active = tab.value === purpose;
            return (
              <button
                key={tab.value}
                type="button"
                aria-pressed={active}
                onClick={() => setPurpose(tab.value)}
                className={`rounded-lg px-4 py-2 text-xs font-bold transition-all ${
                  active
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {NEIGHBORHOODS_COVERED.map((area) => {
          const stats = AREA_STATS[area.slug] || { rentAvg: 'KES 50K/mo', buyAvg: 'KES 12M', tag: 'Verified Zone' };
          const priceDisplay = purpose === 'rent' ? stats.rentAvg : stats.buyAvg;
          
          return (
            <li key={area.slug}>
              <Link
                to={`/${purpose}/${area.slug}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:bg-white hover:shadow-xl hover:shadow-emerald-950/5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-slate-200/80 px-2.5 py-0.5 text-[10px] font-bold text-slate-700">
                      {stats.tag}
                    </span>
                    <ZeniMark
                      size={22}
                      className="text-slate-300 transition-colors group-hover:text-emerald-600"
                    />
                  </div>

                  <h3 className="mt-4 text-xl font-extrabold text-slate-900 group-hover:text-emerald-700 transition-colors">
                    {area.title}
                  </h3>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-600">
                      {purpose === 'rent' ? 'Median Rent' : 'Median Price'}
                    </span>
                    <p className="text-sm font-bold text-slate-900">
                      {priceDisplay}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-emerald-700 group-hover:translate-x-1 transition-transform">
                    Explore →
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

