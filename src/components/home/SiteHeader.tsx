import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const NAV = [
  { label: 'For rent', to: '/explore?purpose=rent' },
  { label: 'For sale', to: '/explore?purpose=buy' },
  { label: 'Map', to: '/map' },
  { label: 'Areas', to: '/#areas' },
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
      className={`sticky top-0 z-50 transition-colors ${
        scrolled
          ? 'border-b border-[var(--zeni-black)]/10 bg-white/95 backdrop-blur'
          : 'border-b border-transparent bg-white'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link to="/" aria-label="Zeni home" className="text-2xl font-bold tracking-tight">
          <span className="text-[var(--zeni-black)]">ZENI</span>
          <span className="text-[var(--zeni-green)]">.</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="text-sm text-[var(--zeni-black)]/70 transition-colors hover:text-[var(--zeni-black)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/login"
            className="text-sm text-[var(--zeni-black)]/70 transition-colors hover:text-[var(--zeni-black)]"
          >
            Log in
          </Link>
          <Link
            to="/register"
            className="rounded-lg bg-[var(--zeni-green)] px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            Sign up free
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label="Toggle menu"
          className="md:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6 text-[var(--zeni-black)]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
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
        <div className="border-t border-[var(--zeni-black)]/10 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            {NAV.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setOpen(false)}
                className="text-sm text-[var(--zeni-black)]/75"
              >
                {item.label}
              </Link>
            ))}
            <Link to="/login" onClick={() => setOpen(false)} className="text-sm">
              Log in
            </Link>
            <Link
              to="/register"
              onClick={() => setOpen(false)}
              className="rounded-lg bg-[var(--zeni-green)] px-4 py-2.5 text-center text-sm font-medium text-white"
            >
              Sign up free
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
