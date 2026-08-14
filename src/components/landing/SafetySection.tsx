import React from 'react';
import { Link } from 'react-router-dom';

const checks = [
  'A verified badge means we checked the documents.',
  'Report a suspicious listing from any card.',
  'Chat in-app first — share your number only when you choose.',
];

export function SafetySection() {
  return (
    <div className="rounded-2xl border border-[var(--zeni-black)]/8 bg-[var(--zeni-white)] p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-lg font-light text-[var(--zeni-black)]">
          Three things that protect you on every listing.
        </p>
        <Link
          to="/register"
          className="font-mono text-xs uppercase tracking-widest text-[var(--zeni-green)] hover:text-[var(--zeni-black)] transition-colors whitespace-nowrap"
        >
          Create free account →
        </Link>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {checks.map((check) => (
          <div key={check} className="flex items-start gap-3">
            <svg
              viewBox="0 0 24 24"
              className="mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--zeni-green)]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M5 12l4 4L19 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="text-sm text-[var(--zeni-black)]/55 font-light leading-relaxed">
              {check}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
