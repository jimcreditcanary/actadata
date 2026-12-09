import { cn } from "@/lib/utils";

/**
 * Wordmark / logomark inlined verbatim from the uploaded actalogo.svg.
 * Path data is byte-identical to the source; do not modify the "d" strings.
 * The fill was white at 50% opacity; since the Dec 2026 light rebuild it is
 * currentColor, set from the theme, so the same mark works on white and navy.
 *
 * The same SVG also lives at /public/logo.svg for external consumers
 * (OG cards, etc.).
 */
export function Logo({
  className,
  /** Prefix for the shimmer's SVG ids. The logo renders twice on a page (nav
      and footer), so each placement passes its own to keep ids unique. */
  id = "logo",
}: {
  className?: string;
  id?: string;
}) {
  const uid = `${id}-sheen`;
  return (
    <span className={cn("inline-flex items-center select-none", className)}>
      {/* The accessible name lives on the SVG itself (role="img" + aria-label):
          aria-label is prohibited on a roleless <span>, which failed Lighthouse's
          "prohibited ARIA attributes" and "accessibility tree not well-formed"
          audits on every page the nav/footer logo appears. */}
      <svg
        viewBox="0 0 1542 857"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        className="h-9 w-auto"
        /* Colour from the theme: solid navy on white, and the original 50%
           white inside a navy band (.dark/.band in globals.css). */
        style={{ color: "rgb(var(--logo))", opacity: "var(--logo-opacity)" }}
        role="img"
        aria-label="Acta Data"
      >
        <defs>
          {/* The shimmer: an opal band of light (lilac, white, ice, mint) that
              sweeps across the letters, then rests - about a quarter of the
              cycle moving, the rest still. Masked to the glyphs, so it only
              ever lights the mark itself.
              The band is a rect that RESTS OFF THE LEFT EDGE (x -800) and is
              moved by a CSS animation (.logo-sheen-band in globals.css). It was
              a SMIL <animateTransform> on the gradient until Dec 2026: where SMIL
              did not start, the band sat frozen over "AC" and "D". Now, if the
              animation never runs, the logo is simply plain. The gradient is in
              the band's own box, so it travels with it. */}
          <linearGradient id={`${uid}-grad`} gradientUnits="objectBoundingBox" x1="0" y1="0" x2="1" y2="0.25">
            <stop offset="0" stopColor="#C4B5FD" stopOpacity="0" />
            <stop offset="0.3" stopColor="#C4B5FD" stopOpacity="0.75" />
            <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="0.68" stopColor="#BAE6FD" stopOpacity="0.75" />
            <stop offset="0.82" stopColor="#A7F3D0" stopOpacity="0.5" />
            <stop offset="1" stopColor="#A7F3D0" stopOpacity="0" />
          </linearGradient>
          <mask id={`${uid}-mask`} maskUnits="userSpaceOnUse" x="0" y="0" width="1542" height="857">
            <use href={`#${uid}-glyphs`} style={{ color: "#fff" }} />
          </mask>
        </defs>
        <g id={`${uid}-glyphs`}>
        <path d="M448.5 33.5L482 0H686.5L719.5 33.5L753 66V132H646V99H517V265H646V237.5H753V301.5L719.5 333.5L686.5 367H482L448.5 333.5L415 301.5V69L448.5 33.5Z" fill="currentColor"/>
        <path d="M817 0H1140V99H1034.5V367H935V99H817V0Z" fill="currentColor"/>
        <path d="M817 490H1140V589H1034.5V857H935V589H817V490Z" fill="currentColor"/>
        <path d="M264 557.34L323 615V857H0V490H193L264 557.34ZM92 594V763H224V669L187 631.399L153 594H92Z" fill="currentColor"/>
        <path d="M738 857H643.5V797H517V857H415V628L481.5 556.5L542.5 490H738V857ZM582.423 587L545.107 628L517 660V694H643V587H582.423Z" fill="currentColor"/>
        <path d="M1542 857H1447.5V797H1321V857H1219V628L1285.5 556.5L1346.5 490H1542V857ZM1386.42 587L1349.11 628L1321 660V694H1447V587H1386.42Z" fill="currentColor"/>
        <path d="M1542 367H1447.5V307H1321V367H1219V138L1285.5 66.5L1346.5 0H1542V367ZM1386.42 97L1349.11 138L1321 170V204H1447V97H1386.42Z" fill="currentColor"/>
        <path d="M323 367H228.5V307H102V367H0V138L66.5 66.5L127.5 0H323V367ZM167.423 97L130.107 138L102 170V204H228V97H167.423Z" fill="currentColor"/>
        </g>
        <g className="logo-sheen" mask={`url(#${uid}-mask)`}>
          <rect className="logo-sheen-band" x="-800" y="0" width="800" height="857" fill={`url(#${uid}-grad)`} />
        </g>
      </svg>
    </span>
  );
}
