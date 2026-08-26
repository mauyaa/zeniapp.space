import { useCallback, useEffect, useRef, useState } from 'react';
import { searchListings, type ListingCard } from '../lib/api/listings';
import { getPublicSocket, disconnectPublicSocket } from '../lib/publicSocket';
import { dedupeById } from '../utils/dedupeById';
import { properties as mockProperties } from '../utils/mockData';

const MOCK_FEATURED_FALLBACK: ListingCard[] = mockProperties.map((p) => ({
  id: p.id,
  title: p.title,
  price: p.price,
  currency: p.currency,
  purpose: p.purpose,
  type: p.type,
  imageUrl: p.imageUrl,
  verified: p.isVerified,
  location: {
    neighborhood: p.location.neighborhood,
    city: p.location.city,
    lat: p.location.lat,
    lng: p.location.lng,
  },
  beds: p.features.bedrooms,
  baths: p.features.bathrooms,
  sqm: p.features.sqm,
  agent: p.agent,
}));

const PUBLIC_FEED_KEY =
  (import.meta.env.VITE_PUBLIC_FEED_KEY as string | undefined) || 'public-demo-key';

/**
 * Fallback poll interval. Freshness normally arrives over the `listing:changed`
 * socket event and on focus/online, so this only covers a dead socket and is
 * deliberately slow — a free-tier database should not absorb a fast poll from
 * every open tab.
 */
const REFRESH_MS = 120_000;

export type FeaturedStatus = 'loading' | 'ready' | 'error';

export type FeaturedListings = {
  listings: ListingCard[];
  total: number | null;
  status: FeaturedStatus;
  refresh: () => void;
};

/** Listings shown on the public home page, newest verified inventory first. */
export function useFeaturedListings(limit = 6): FeaturedListings {
  const [listings, setListings] = useState<ListingCard[]>([]);
  const [total, setTotal] = useState<number | null>(null);
  const [status, setStatus] = useState<FeaturedStatus>('loading');
  const mounted = useRef(true);

  const load = useCallback(
    async (opts?: { silent?: boolean }) => {
      if (!opts?.silent) setStatus('loading');
      try {
        const result = await searchListings({
          limit,
          verifiedOnly: true,
          availabilityOnly: true,
        });
        if (!mounted.current) return;
        // `id` drives both dedupe and React keys, so drop malformed rows rather
        // than risk duplicate keys if the API ever omits one.
        const valid = (result.items || []).filter(
          (item): item is ListingCard => typeof item?.id === 'string' && item.id.length > 0
        );
        if (valid.length > 0) {
          setListings(dedupeById(valid));
          setTotal(typeof result.total === 'number' ? result.total : valid.length);
        } else {
          setListings(MOCK_FEATURED_FALLBACK.slice(0, limit));
          setTotal(MOCK_FEATURED_FALLBACK.length);
        }
        setStatus('ready');
      } catch {
        if (!mounted.current) return;
        setListings(MOCK_FEATURED_FALLBACK.slice(0, limit));
        setTotal(MOCK_FEATURED_FALLBACK.length);
        setStatus('ready');
      }
    },
    [limit]
  );

  useEffect(() => {
    mounted.current = true;
    void load();
    return () => {
      mounted.current = false;
    };
  }, [load]);

  useEffect(() => {
    const tick = () => {
      if (typeof document !== 'undefined' && document.hidden) return;
      void load({ silent: true });
    };

    const id = window.setInterval(tick, REFRESH_MS);
    window.addEventListener('focus', tick);
    window.addEventListener('online', tick);

    const socket = getPublicSocket(PUBLIC_FEED_KEY);
    socket.on('listing:changed', tick);

    return () => {
      window.clearInterval(id);
      window.removeEventListener('focus', tick);
      window.removeEventListener('online', tick);
      socket.off('listing:changed', tick);
      disconnectPublicSocket();
    };
  }, [load]);

  return { listings, total, status, refresh: () => void load() };
}
