import React from 'react';
import { ZeniMark } from '../brand/ZeniMark';
import { Link } from 'react-router-dom';
import { NEIGHBORHOODS_COVERED } from '../../constants/neighborhoods';

const CONTACT_EMAIL =
  (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || 'zeniapp.ke@gmail.com';

const SEARCH_LINKS = [
  { label: 'Homes for rent', to: '/explore?purpose=rent' },
  { label: 'Homes for sale', to: '/explore?purpose=buy' },
  { label: 'New Construction', to: '/explore?category=new-development' },
  { label: 'Recreation & Villas', to: '/explore?category=recreation' },
  { label: 'Search on map', to: '/map' },
];

const COMPANY_LINKS = [
  { label: 'For agents', to: '/agentlogin' },
  { label: 'Create a free account', to: '/register' },
  { label: 'Log in', to: '/login' },
];

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
        {title}
      </h2>
      <ul className="mt-2 md:mt-5 md:space-y-3">{children}</ul>
    </nav>
  );
}

/* min-h on small screens keeps every link a 44px tap target; desktop stays tight. */
const FOOTER_LINK_CLASSES =
  'inline-flex min-h-[44px] items-center text-sm text-[var(--color-text-secondary)] transition-colors duration-200 hover:text-ink md:min-h-0';

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <li>
      <Link to={to} className={FOOTER_LINK_CLASSES}>
        {children}
      </Link>
    </li>
  );
}

export function SiteFooter() {
  return (
    <footer id="contact" className="scroll-mt-24 border-t border-line bg-white py-16">
      <div className="mx-auto max-w-container px-6">
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            <Link
              to="/"
              aria-label="Zeni home"
              className="inline-flex min-h-[44px] items-center text-xl font-semibold tracking-[-0.02em] text-ink"
            >
              <ZeniMark size={30} className="text-ink" />
              <span>ZENI</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-normal text-[var(--color-text-secondary)]">
              Verified property listings across Kenya. Free for buyers and renters.
            </p>
          </div>

          <Column title="Search">
            {SEARCH_LINKS.map((link) => (
              <FooterLink key={link.label} to={link.to}>
                {link.label}
              </FooterLink>
            ))}
          </Column>

          <Column title="Areas">
            {NEIGHBORHOODS_COVERED.map((area) => (
              <FooterLink key={area.slug} to={`/rent/${area.slug}`}>
                {area.title}
              </FooterLink>
            ))}
          </Column>

          <Column title="Zeni">
            {COMPANY_LINKS.map((link) => (
              <FooterLink key={link.label} to={link.to}>
                {link.label}
              </FooterLink>
            ))}
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className={FOOTER_LINK_CLASSES}>
                {CONTACT_EMAIL}
              </a>
            </li>
          </Column>
        </div>

        <div className="mt-14 border-t border-line pt-6 text-sm text-[var(--color-text-muted)]">
          © {new Date().getFullYear()} Zeni. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
