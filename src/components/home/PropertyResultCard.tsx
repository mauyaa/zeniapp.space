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
      className="group flex flex-col overflow-hidden rounded-xl border border-[var(--zeni-black)]/10 bg-white transition-shadow hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--zeni-green)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--zeni-black)]/5">
        <img
          src={primaryImage(listing)}
          alt={listing.title || 'Property'}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {listing.verified && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[var(--zeni-green)] shadow-sm">
            <svg
              viewBox="0 0 24 24"
              className="h-3 w-3"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              aria-hidden="true"
            >
              <path d="M5 12l4 4L19 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Verified
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="text-lg font-semibold text-[var(--zeni-black)]">
          {formatKesPrice(listing.price, isRental)}
        </div>
        <div className="mt-1 line-clamp-1 text-sm font-medium text-[var(--zeni-black)]/85">
          {listing.title || 'Property'}
        </div>
        <div className="mt-0.5 text-sm text-[var(--zeni-black)]/50">{locationLabel(listing)}</div>

        {facts.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 border-t border-[var(--zeni-black)]/8 pt-3 text-xs text-[var(--zeni-black)]/55">
            {facts.map((fact) => (
              <span key={fact}>{fact}</span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
