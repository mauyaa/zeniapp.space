import React from 'react';

/**
 * The Zeni mark: a house held inside a five-lobe cluster.
 *
 * Rebuilt as vector rather than shipped as a bitmap so it stays crisp at any
 * size, inherits `currentColor`, animates, and costs almost nothing to load.
 *
 * Two details make it match the original rather than merely resemble it:
 *
 * 1. The lobes meet the body with *concave* fillets, not a hard overlap. That
 *    is a metaball join, produced here by the standard blur + alpha-contrast
 *    filter: blurring merges the shapes, then the steep alpha ramp snaps the
 *    result back to a hard edge, leaving smooth necks where forms meet.
 * 2. The inner house is a true knockout via a mask, so the counter is
 *    transparent and the mark reads correctly on white, bone, ink or a photo.
 *    The mask sits outside the filter, so the house keeps a crisp edge while
 *    the outer silhouette stays gooey.
 */

const HOUSE = '60,32 90,58 90,86 30,86 30,58';

export type ZeniMarkProps = {
  /** Rendered size in px. */
  size?: number;
  /** Accessible name. Omit for decorative use — it is then hidden. */
  title?: string;
  className?: string;
};

export function ZeniMark({ size = 40, title, className }: ZeniMarkProps) {
  const uid = React.useId();
  const gooId = `goo-${uid}`;
  const maskId = `mask-${uid}`;

  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      fill="none"
    >
      <defs>
        <filter id={gooId} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
          <feColorMatrix
            in="blur"
            type="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -13"
          />
        </filter>

        <mask id={maskId}>
          {/* White shows the shape, black knocks it out. */}
          <rect width="120" height="120" fill="white" />
          <polygon
            points={HOUSE}
            fill="black"
            stroke="black"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Doorway painted back in — a tall arch, not a slot. */}
          <rect x="52" y="64" width="16" height="22" rx="8" fill="white" />
        </mask>
      </defs>

      <g mask={`url(#${maskId})`}>
        <g filter={`url(#${gooId})`} fill="currentColor">
          {/*
            Five lobes. The top one is a slight ellipse rather than a circle,
            and the lower pair hang clear of the body so the goo filter pinches
            a visible neck between them and the house — that necking is the
            defining gesture of the mark.
          */}
          <ellipse cx="60" cy="20" rx="15" ry="17" />
          <circle cx="20" cy="60" r="17" />
          <circle cx="100" cy="60" r="17" />
          <circle cx="42" cy="103" r="15" />
          <circle cx="78" cy="103" r="15" />
          {/* House body. A thinner stroke keeps the necks pinched. */}
          <polygon
            points={HOUSE}
            stroke="currentColor"
            strokeWidth="20"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </g>
      </g>
    </svg>
  );
}
