const MARK_URL = '/brand/zeni-mark.png';

export type ZeniMarkProps = {
  /** Rendered square size in px. */
  size?: number;
  /** Accessible name. Omit for decorative use — it is then hidden. */
  title?: string;
  className?: string;
};

/**
 * The supplied Zeni master mark.
 *
 * The transparent PNG is used as a CSS mask so every existing consumer can
 * keep setting the mark colour with `currentColor` (for example `text-white`
 * on dark portal surfaces) without maintaining separate light/dark files.
 */
export function ZeniMark({ size = 40, title, className }: ZeniMarkProps) {
  return (
    <span
      className={`inline-block shrink-0 ${className ?? ''}`}
      style={{
        width: size,
        height: size,
        backgroundColor: 'currentColor',
        WebkitMaskImage: `url(${MARK_URL})`,
        maskImage: `url(${MARK_URL})`,
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskSize: 'contain',
        maskSize: 'contain',
      }}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    />
  );
}
