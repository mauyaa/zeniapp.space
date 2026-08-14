import React from 'react';
import { Link } from 'react-router-dom';
import type { ListingCard } from '../../lib/api/listings';
import { formatKesPrice } from '../../utils/price';
import { resolveApiAssetUrl } from '../../lib/runtime';
import { listingThumbUrl } from '../../lib/cloudinary';
import { getFallbackHomeImage } from '../../constants/images';

function primaryImage(listing: ListingCard): string {
  const raw =
    listing.images?.find((image) => image.isPrimary)?.url ||
    listing.imageUrl ||
    listing.images?.[0]?.url;
  return listingThumbUrl(resolveApiAssetUrl(raw)) || getFallbackHomeImage();
}

function locationLabel(listing: ListingCard): string {
  const { neighborhood, city } = listing.location ?? {};
  return [neighborhood, city].filter(Boolean).join(', ') || 'Kenya';
}

type Props = { listing: ListingCard };

/** A single property in the results grid: photo, price, place, key facts. */
export function PropertyResultCard({ listing }: Props) {
  const isRental = listing.purpose === 'rent';
  const facts = [
    listing.beds ? `${listing.beds} bed` : null,
    listing.baths ? `${listing.baths} bath` : null,
    listing.sqm ? `${listing.sqm} m²` : null,
  ].filter(Boolean) as string[];

  return (
    <Link
      to={`/listing/${listing.id}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-line bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-line hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-subtle">
        <img
          src={primaryImage(listing)}
          alt={listing.title || 'Property'}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[400ms] group-hover:scale-[1.03]"
        />
        {listing.verified && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-pill border border-accent-line bg-white/95 px-3 py-1 text-xs font-medium text-ink backdrop-blur-sm">
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 text-[var(--color-accent)]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.25"
              aria-hidden="true"
            >
              <path d="M5 12l4 4L19 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Verified
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="tabular text-xl font-semibold tracking-[-0.01em] text-ink">
          {formatKesPrice(listing.price, isRental)}
        </div>
        <h3 className="mt-1.5 line-clamp-1 text-base font-medium text-ink">
          {listing.title || 'Property'}
        </h3>
        <div className="mt-1 text-sm text-[var(--color-text-muted)]">{locationLabel(listing)}</div>

        {facts.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t border-line pt-4 text-sm text-[var(--color-text-secondary)]">
            {facts.map((fact) => (
              <span key={fact}>{fact}</span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
