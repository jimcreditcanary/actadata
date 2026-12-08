import { Eyebrow } from "@/components/eyebrow";

/**
 * Shared header for interior pages, so every route opens the same way and no
 * page has to reinvent its own spacing. Sits under the fixed nav.
 */
export function PageHeader({
  eyebrow,
  title,
  accent,
  lede,
  children,
}: {
  eyebrow: string;
  title: string;
  /** Second half of the headline, in the accent colour. */
  accent?: string;
  lede?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-ink/[0.04]">
      {/* Same opal surface as the home hero (globals.css), so every page opens
          on the one material. */}
      <div aria-hidden className="absolute inset-0 opal pointer-events-none" />
      <div aria-hidden className="absolute inset-0 opal-play pointer-events-none" />
      <div aria-hidden className="absolute inset-0 opal-sheen pointer-events-none" />
      <div className="absolute inset-0 bg-terminal-grid opacity-[0.10] pointer-events-none [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />

      <div className="container relative pt-28 pb-12 md:pt-32 md:pb-14">
        <Eyebrow accent className="mb-5">{eyebrow}</Eyebrow>
        <h1 className="font-display max-w-4xl text-4xl md:text-6xl tracking-tight leading-[1.06]">
          {title}
          {accent && (
            <>
              {" "}
              <span className="text-electric">{accent}</span>
            </>
          )}
        </h1>
        {lede && (
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">{lede}</p>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
