import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, MessageCircle, Calendar } from 'lucide-react';
import { SiteHeader } from '../components/home/SiteHeader';
import { SiteFooter } from '../components/home/SiteFooter';
import { ZeniMark } from '../components/brand/ZeniMark';

export function ForAgentsPage() {
  return (
    <div className="min-h-screen bg-[var(--color-bg-subtle)] font-sans flex flex-col">
      <SiteHeader />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-ink text-white py-16 md:py-24">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/assets/auth_bg.jpg"
            alt="Zeni Agents"
            className="h-full w-full object-cover object-center"
          />
        </div>
        <div className="relative mx-auto max-w-5xl px-6 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-sm mb-6">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Zeni Partner & Agent Network
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl mx-auto">
            List and manage verified properties across Kenya
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Connect directly with high-intent buyers and renters. No duplicate broker listings, no middleman fees, and verified inquiries.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/agentlogin"
              className="rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-ink hover:bg-slate-100 transition-all shadow-lg hover:-translate-y-0.5"
            >
              Sign In to Agent Portal
            </Link>
            <Link
              to="/register"
              className="rounded-xl border border-white/30 bg-white/10 backdrop-blur-sm px-7 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition-all"
            >
              Apply as Verified Agent
            </Link>
          </div>
        </div>
      </section>

      {/* 3 Pillars */}
      <section className="py-16 px-6 max-w-6xl mx-auto w-full">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-ink">Why top Kenyan agents partner with Zeni</h2>
          <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
            A trusted marketplace built for clarity, direct client relationships, and faster deals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="rounded-2xl border border-line bg-white p-7 shadow-sm">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <MessageCircle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-ink">Direct WhatsApp & In-App Leads</h3>
            <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-secondary)]">
              Interested buyers and renters message you directly with their verified profile and viewing requests without middlemen.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-white p-7 shadow-sm">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-ink">100% Verified Badge</h3>
            <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-secondary)]">
              Get inspected badge certification on your listings. Properties with title deed verification get 4x more viewings.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-white p-7 shadow-sm">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-ink">Automated Tour Bookings</h3>
            <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-secondary)]">
              Manage client visits with digital calendar records, confirmation timestamps, and verified client IDs.
            </p>
          </div>
        </div>

        {/* CTA Card */}
        <div className="mt-16 rounded-3xl bg-white border border-line p-8 md:p-12 text-center shadow-sm max-w-3xl mx-auto">
          <ZeniMark size={48} className="mx-auto text-ink mb-4" />
          <h3 className="text-2xl font-bold text-ink">Ready to grow your property business?</h3>
          <p className="mt-2 text-sm text-[var(--color-text-secondary)] max-w-md mx-auto">
            Join Nairobi&apos;s fastest growing verified property network today.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <Link
              to="/agentlogin"
              className="rounded-xl bg-ink px-6 py-3 text-sm font-bold text-white hover:bg-ink-hover transition-all"
            >
              Open Agent Portal →
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

export default ForAgentsPage;
