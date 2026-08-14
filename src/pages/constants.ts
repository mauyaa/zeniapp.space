/**
 * Shared constants for Zeni landing page (menu, services, FAQ, etc.)
 */

import { NEIGHBORHOOD_NAMES } from '../constants/neighborhoods';

export const MENU_ITEMS = [
  { label: 'Home', href: '#hero', type: 'anchor' as const },
  { label: 'Listings', href: '#projects', type: 'anchor' as const },
  { label: 'Map', href: '#neighborhoods', type: 'anchor' as const },
  { label: 'Areas', href: '#areas', type: 'anchor' as const },
  { label: 'Why Zeni', href: '#about', type: 'anchor' as const },
  { label: 'Services', href: '#services', type: 'anchor' as const },
  { label: 'Insights', href: '#insights', type: 'anchor' as const },
  { label: 'FAQ', href: '#faq', type: 'anchor' as const },
  { label: 'Login', href: '/login', type: 'route' as const },
  { label: 'Sign Up', href: '/register', type: 'route' as const },
];

export const SERVICES = [
  {
    id: '01',
    title: 'Map-First Search',
    desc: 'Search on the map. Filter by KES price, beds, and amenities.',
  },
  {
    id: '02',
    title: 'Verified Agents',
    desc: 'Every agent is ID-checked before they can post. No imposters.',
  },
  {
    id: '03',
    title: 'Kenya Market Data',
    desc: 'See price trends and demand by neighbourhood before you commit.',
  },
  {
    id: '04',
    title: 'Secure Viewings',
    desc: 'Book viewings in-app. Confirmations, reminders, and a record of every visit.',
  },
];

export const TOOLBOX = [
  {
    title: 'Map-first discovery',
    desc: 'Draw your zone, compare amenities, and spot pricing clusters fast.',
  },
  {
    title: 'Verified agents',
    desc: 'Identity checks and performance history before anyone goes live.',
  },
  { title: 'Viewing wallet', desc: 'Schedule tours, share itineraries, and track confirmations.' },
  { title: 'Market signals', desc: 'Price movement, rental yield, and demand trends in one view.' },
  { title: 'Document vault', desc: 'Store leases, offers, and inspection notes in one place.' },
  {
    title: 'Offer room',
    desc: 'Compare options, counter with clarity, and close with confidence.',
  },
];

export const JOURNEYS = [
  {
    title: 'Buy a home',
    label: 'Buyers',
    steps: [
      'Set your budget and must-haves',
      'Verify listings and compare neighborhoods',
      'Schedule viewings with secure check-ins',
    ],
    cta: 'Start buying',
    href: '/register',
  },
  {
    title: 'Rent with clarity',
    label: 'Renters',
    steps: [
      'Search verified rentals',
      'Track viewings and approvals',
      'Move in with clear payment records',
    ],
    cta: 'Find rentals',
    href: '/explore',
  },
  {
    title: 'List your property',
    label: 'Owners',
    steps: [
      'Submit documents for review',
      'Get listing photography and pricing guidance',
      'Manage tenants and maintenance in one place',
    ],
    cta: 'List a property',
    href: '/register',
  },
];

/** Shared CTA link class names for landing page (avoids repeating long Tailwind strings). */
export const CTA_LINK_CLASSES = {
  outline:
    'magnetic border border-[var(--zeni-black)] px-8 py-3 font-mono text-xs uppercase tracking-widest hover:bg-[var(--zeni-green)] hover:text-white transition-colors',
  outlineLg:
    'magnetic border border-[var(--zeni-black)] px-8 py-4 text-xs font-mono uppercase tracking-widest hover:bg-[var(--zeni-green)] hover:text-white transition-all text-center',
  primary:
    'magnetic font-mono text-xs uppercase tracking-widest bg-[var(--zeni-green)] text-white px-5 py-2.5 rounded hover:opacity-90 transition-opacity',
  primaryBlock:
    'magnetic font-mono text-xs uppercase tracking-[0.15em] px-6 py-3.5 rounded-xl bg-[var(--zeni-green)] text-white hover:opacity-90 transition-opacity',
  orangeUnderline:
    'magnetic inline-block text-xs uppercase tracking-[0.2em] zeni-orange-text line-below hover:opacity-90 transition-opacity',
} as const;

export const FAQS = [
  {
    q: 'Is Zeni free?',
    a: 'Yes. Browsing, saving, messaging agents, and booking viewings cost you nothing.',
  },
  {
    q: 'How do you verify listings?',
    a: 'We check the agent’s identity before they can post, and our team reviews each listing before it goes live. We do not yet run an independent land-registry search on every property, so always view the home and see the original documents before paying anything.',
  },
  {
    q: 'What areas do you cover?',
    a: `Nairobi first — ${NEIGHBORHOOD_NAMES.join(', ')} — expanding as we verify more supply.`,
  },
  {
    q: 'How do viewings work?',
    a: 'Book in the app. You get a confirmation, a reminder, and the exact location, and the visit is tracked.',
  },
  {
    q: 'Can I get alerts for new homes?',
    a: 'Yes. Save a listing or a search and we’ll email you when prices change or matching homes appear.',
  },
  {
    q: 'How do I list my property?',
    a: 'Create an account, upload your documents and photos, and we’ll review it and help you price it.',
  },
  {
    q: 'If it’s free for me, how does Zeni make money?',
    a: 'Agents and landlords pay to promote listings. Buyers and renters are never charged, and we don’t sell your contact details.',
  },
  {
    q: 'What if a listing turns out to be fake anyway?',
    a: 'Report it from the listing page. We suspend it while we re-check the documents, and we remove the agent if the listing was misrepresented. Verification lowers the risk — it doesn’t make us infallible, so still never send money before you have viewed a property and seen the papers.',
  },
  {
    q: 'Should I pay a viewing fee?',
    a: 'No. Agents on Zeni book viewings through the app at no cost to you. Anyone asking you to send money before a viewing should be reported.',
  },
];
