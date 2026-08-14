/**
 * Neighbourhoods Zeni has a guide page for.
 *
 * Every slug here must have a matching entry in the `NEIGHBORHOODS` map in
 * `src/pages/NeighborhoodPage.tsx`, otherwise the /rent/:slug and /buy/:slug
 * routes render the "no guide yet" state. Keep the two lists in sync when
 * adding coverage.
 */
export const NEIGHBORHOODS_COVERED: { slug: string; title: string }[] = [
  { slug: 'westlands', title: 'Westlands' },
  { slug: 'kilimani', title: 'Kilimani' },
  { slug: 'karen', title: 'Karen' },
  { slug: 'lavington', title: 'Lavington' },
  { slug: 'runda', title: 'Runda' },
  { slug: 'parklands', title: 'Parklands' },
];

/** Human-readable list, e.g. for FAQ and marketing copy. */
export const NEIGHBORHOOD_NAMES = NEIGHBORHOODS_COVERED.map((area) => area.title);
