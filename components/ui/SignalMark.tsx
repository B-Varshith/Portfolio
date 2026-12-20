import type { SVGProps } from "react";

/**
 * Abstract Gotham signal emblem — angular winged chevron, drawn as geometry
 * rather than a literal character silhouette. Used sparingly: nav mark,
 * footer, and as a faint watermark in the hero.
 */
export function SignalMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 44" fill="currentColor" aria-hidden {...props}>
      <path d="M60 4 65.5 13.5 84 8 116 18 100 26.5 106 37 76.5 28.5 66.5 37.5 60 32.5 53.5 37.5 43.5 28.5 14 37 20 26.5 4 18 36 8 54.5 13.5Z" />
    </svg>
  );
}
