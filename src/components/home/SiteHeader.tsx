import React, { useEffect, useState } from 'react';
import { ZeniMark } from '../brand/ZeniMark';
import { Link } from 'react-router-dom';

/** Primary Funda-style navigation links */
const NAV = [
  { label: 'Buy', to: '/explore?purpose=buy' },
  { label: 'Rent', to: '/explore?purpose=rent' },
  { label: 'New Construction', to: '/explore?category=new-development' },
  { label: 'Recreation', to: '/explore?category=recreation' },
  { label: 'Map', to: '/map' },
  { label: 'For Agents', to: '/agentlogin' },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur-[12px] transition-colors duration-200 ${
        scrolled ? 'border-b border-line' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[73px] max-w-container items-center justify-between px-6">
        <Link
          to="/"
          aria-label="Zeni home"
          className="inline-flex min-h-[44px] items-center text-xl font-semibold tracking-[-0.02em]"
        >
          <ZeniMark size={30} className="text-ink" />
          <span className="text-ink">ZENI</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="text-sm font-medium text-[var(--color-text-secondary)] transition-colors duration-200 hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Link
            to="/login"
            className="text-sm font-medium text-[var(--color-text-secondary)] transition-colors duration-200 hover:text-ink"
          >
            Log in
          </Link>
          <Link
            to="/register"
            className="rounded-md bg-ink px-[18px] py-2.5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-px hover:bg-ink-hover hover:shadow-sm"
          >
            Create a free account
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="-mr-2 flex h-11 w-11 items-center justify-center md:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6 text-ink"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            aria-hidden="true"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-white px-6 py-5 md:hidden">
          <nav className="flex flex-col gap-4" aria-label="Mobile">
            {NAV.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setOpen(false)}
                className="py-1 text-sm font-medium text-[var(--color-text-secondary)]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="py-1 text-sm font-medium text-[var(--color-text-secondary)]"
            >
              Log in
            </Link>
            <Link
              to="/register"
              onClick={() => setOpen(false)}
              className="rounded-md bg-ink px-[18px] py-3 text-center text-sm font-medium text-white"
            >
              Create a free account
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
