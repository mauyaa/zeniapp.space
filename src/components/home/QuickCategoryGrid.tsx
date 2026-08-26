import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Key, Building2, Palmtree, Calculator, UserCheck } from 'lucide-react';

const CATEGORIES = [
  {
    id: 'buy',
    title: 'Buy a Home',
    desc: 'Browse verified houses, townhomes & apartments for sale.',
    icon: Home,
    color: 'from-amber-500/10 to-orange-500/10 text-orange-600 border-orange-200/60',
    link: '/explore?purpose=buy',
    badge: 'Verified Deeds',
  },
  {
    id: 'rent',
    title: 'Rent a Home',
    desc: 'Move-in ready apartments with verified agents & clear rates.',
    icon: Key,
    color: 'from-emerald-500/10 to-teal-500/10 text-emerald-600 border-emerald-200/60',
    link: '/explore?purpose=rent',
    badge: 'No Fake Listings',
  },
  {
    id: 'new_dev',
    title: 'New Construction',
    desc: 'Off-plan developments, modern architectural designs & phase releases.',
    icon: Building2,
    color: 'from-blue-500/10 to-indigo-500/10 text-blue-600 border-blue-200/60',
    link: '/explore?category=new-development',
    badge: 'Direct from Developer',
  },
  {
    id: 'recreation',
    title: 'Recreation & Villas',
    desc: 'Holiday homes, coastal retreats, Naivasha cottages & Airbnb investments.',
    icon: Palmtree,
    color: 'from-purple-500/10 to-pink-500/10 text-purple-600 border-purple-200/60',
    link: '/explore?category=recreation',
    badge: 'Vacation & High Yield',
  },
  {
    id: 'valuation',
    title: 'Free Home Valuation',
    desc: 'Estimate current market sale value and rental yield for your property.',
    icon: Calculator,
    color: 'from-amber-500/10 to-yellow-500/10 text-amber-700 border-amber-200/60',
    link: '#tools',
    badge: 'Instant Estimate',
  },
  {
    id: 'agents',
    title: 'Certified Agent Network',
    desc: 'Find vetted neighborhood agents with verified track records in Kenya.',
    icon: UserCheck,
    color: 'from-slate-500/10 to-gray-500/10 text-slate-700 border-slate-200/60',
    link: '/agentlogin',
    badge: 'ID Checked',
  },
];

export function QuickCategoryGrid() {
  return (
    <section className="py-12 bg-white border-b border-slate-100">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              Direct Market Access
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              What are you looking to do today?
            </h2>
          </div>
          <p className="text-sm text-slate-500 max-w-md">
            Direct access to genuine inventory, market valuation tools, and certified agents across Kenya.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORIES.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                to={item.link}
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-900/5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} border transition-transform duration-200 group-hover:scale-105`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-600">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 flex items-center text-sm font-semibold text-slate-900 group-hover:text-emerald-700">
                  <span>Explore category</span>
                  <span className="ml-1.5 transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
