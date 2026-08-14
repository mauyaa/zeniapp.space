import { ZeniMark } from './brand/ZeniMark';

/**
 * Full-screen loading screen shown while the app or a route is loading.
 * Uses the standalone brand mark so authenticated route transitions never
 * fall back to the retired wordmark.
 */
export function ZeniLoading() {
  return (
    <div
      className="flex min-h-screen w-full items-center justify-center overflow-hidden bg-white"
      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Inter", sans-serif' }}
      role="status"
      aria-live="polite"
      aria-label="Loading"
    >
      <ZeniMark size={112} title="Zeni" className="zeni-float text-black" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
