import React from 'react';
import { Link } from 'react-router-dom';
import { NEIGHBORHOODS_COVERED } from '../../constants/neighborhoods';

const CONTACT_EMAIL =
  (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || 'zeniapp.ke@gmail.com';

export function SiteFooter() {
  return (
    <footer id="contact" className="scroll-mt-24 bg-[var(--zeni-black)] py-14 text-white">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <Link to="/" aria-label="Zeni home" className="text-2xl font-bold tracking-tight">
              ZENI<span className="text-[var(--zeni-green)]">.</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/50">
              Verified property listings across Kenya. Free for buyers and renters.
            </p>
          </div>

          <nav aria-label="Search">
            <h2 className="text-xs uppercase tracking-widest text-white/40">Search</h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/explore?purpose=rent" className="text-white/70 hover:text-white">
                  Homes for rent
                </Link>
              </li>
              <li>
                <Link to="/explore?purpose=buy" className="text-white/70 hover:text-white">
                  Homes for sale
                </Link>
              </li>
              <li>
                <Link to="/map" className="text-white/70 hover:text-white">
                  Search on map
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Areas">
            <h2 className="text-xs uppercase tracking-widest text-white/40">Areas</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {NEIGHBORHOODS_COVERED.map((area) => (
                <li key={area.slug}>
                  <Link to={`/rent/${area.slug}`} className="text-white/70 hover:text-white">
                    {area.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h2 className="text-xs uppercase tracking-widest text-white/40">Zeni</h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/agentlogin" className="text-white/70 hover:text-white">
                  For agents
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-white/70 hover:text-white">
                  Create account
                </Link>
              </li>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-white/70 hover:text-white">
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/40">
          © {new Date().getFullYear()} Zeni. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
