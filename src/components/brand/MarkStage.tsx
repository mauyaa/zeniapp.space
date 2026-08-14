import React from 'react';
import { ZeniMark } from './ZeniMark';

/**
 * The animated brand composition that stands in place of a stock photograph.
 *
 * The mark is the artwork: signal rings leave it, its five nodes wake in
 * sequence rather than in unison, and the whole thing drifts on a field of
 * industrial diagonals with quoted meta-labels — the readymade device of
 * labelling a thing with what it is.
 *
 * Everything is transform/opacity only so it stays on the compositor, and the
 * entire piece is decorative: it carries no information a screen reader needs,
 * so it is hidden from the accessibility tree.
 */

const NODES = [
  { top: '6%', left: '50%', delay: '0s', label: '"VERIFIED"' },
  { top: '42%', left: '4%', delay: '0.7s', label: '"NAIROBI"' },
  { top: '42%', left: '96%', delay: '1.4s', label: '"AGENTS"' },
  { top: '84%', left: '24%', delay: '2.1s', label: '"RENT"' },
  { top: '84%', left: '76%', delay: '2.8s', label: '"BUY"' },
];

export function MarkStage({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`relative isolate flex aspect-square w-full max-w-[520px] items-center justify-center ${className ?? ''}`}
    >
      {/* Diagonal field */}
      <div className="zeni-diagonals absolute inset-0 -z-10 rounded-lg" />

      {/* Signal rings, staggered so they read as a pulse rather than a throb */}
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="zeni-ping absolute h-[46%] w-[46%] rounded-full border border-ink/25"
          style={{ animationDelay: `${i * 1.5}s` }}
        />
      ))}

      {/* Node markers with quoted labels */}
      {NODES.map((node) => (
        <span
          key={node.label}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ top: node.top, left: node.left }}
        >
          <span
            className="zeni-node block h-2.5 w-2.5 rounded-full bg-ink"
            style={{ animationDelay: node.delay }}
          />
          <span className="mt-2 block -translate-x-1/2 whitespace-nowrap text-[10px] font-medium tracking-[0.18em] text-ink/45">
            {node.label}
          </span>
        </span>
      ))}

      <ZeniMark size={200} className="zeni-float text-ink" />
    </div>
  );
}
