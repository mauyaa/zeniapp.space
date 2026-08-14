import React from 'react';
import { Section, EyebrowNumbered } from '../ds';

const ROWS: { label: string; zeni: string; other: string }[] = [
  { label: 'Listing reviewed before it appears', zeni: 'yes', other: 'No' },
  { label: 'Agent identity checked', zeni: 'yes', other: 'No' },
  { label: 'Message the agent without giving your number', zeni: 'yes', other: 'No' },
  { label: 'Viewing booked with a written record', zeni: 'yes', other: 'No' },
  { label: 'Report a suspicious listing', zeni: 'yes', other: 'Rarely' },
  { label: 'Cost to a buyer or renter', zeni: 'Free', other: 'Often a viewing fee' },
];

function Check() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 text-[var(--color-accent)]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      role="img"
      aria-label="Yes"
    >
      <path d="M5 12l4 4L19 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Zeni against how most Kenyan property search actually happens today. */
export function Comparison() {
  return (
    <Section id="compare">
      <EyebrowNumbered index="03">Why it&apos;s different</EyebrowNumbered>
      <h2 className="mt-4">Compared with classifieds and WhatsApp groups</h2>

      <div className="mt-10 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left">
          <caption className="sr-only">
            Feature comparison between Zeni and classified sites or WhatsApp groups
          </caption>
          <thead>
            <tr className="border-b border-line">
              <th
                scope="col"
                className="py-4 pr-4 text-sm font-medium text-[var(--color-text-muted)]"
              >
                &nbsp;
              </th>
              <th scope="col" className="w-32 py-4 text-sm font-semibold text-ink">
                Zeni
              </th>
              <th
                scope="col"
                className="w-52 py-4 text-sm font-medium text-[var(--color-text-secondary)]"
              >
                Classifieds &amp; groups
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row, index) => (
              <tr
                key={row.label}
                className={`border-b border-line ${index % 2 === 1 ? 'bg-subtle' : ''}`}
              >
                <th
                  scope="row"
                  className="py-4 pr-4 text-sm font-normal text-[var(--color-text-secondary)]"
                >
                  {row.label}
                </th>
                <td className="py-4 text-sm font-medium text-ink">
                  {row.zeni === 'yes' ? <Check /> : row.zeni}
                </td>
                <td className="py-4 text-sm text-[var(--color-text-muted)]">{row.other}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}
