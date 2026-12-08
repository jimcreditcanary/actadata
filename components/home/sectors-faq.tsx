import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";
import { sectors } from "@/lib/sectors";
import { homeFaqs } from "@/lib/seo";

/**
 * Two short closing sections for home.
 *
 * Sectors: every sector, as chips - a visitor should see their own industry
 * named and click straight to a page written for them.
 *
 * FAQ: six questions picked from lib/seo.ts `faqs` by question (homeFaqs), so
 * the answers are word for word the ones on /faq. Native <details>, so it works
 * without JavaScript and is keyboard-accessible by default.
 */
export function HomeSectors() {
  return (
    <section className="py-16 md:py-28">
      <div className="container grid gap-8 md:gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16 items-start">
        <div>
          <Eyebrow accent className="mb-5">Sectors</Eyebrow>
          <h2 className="font-display text-4xl md:text-5xl tracking-tight leading-[1.05]">
            For businesses without{" "}
            <span className="text-electric">a data team.</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            If your numbers live in spreadsheets and your systems don&apos;t talk, the starting
            point is the same, whatever you sell. We already know the value streams.
          </p>
          <Link href="/sectors" className="mt-6 inline-block text-sm font-medium text-electric hover:underline">
            All sectors, in detail →
          </Link>
        </div>
        <ul className="flex flex-wrap gap-2.5">
          {sectors.map(s => (
            <li key={s.slug}>
              <Link
                href={`/sectors/${s.slug}`}
                className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/[0.12] bg-background px-4 py-2 text-[15px] font-semibold transition-colors hover:border-electric/50 hover:text-electric"
              >
                {s.label}
                <span aria-hidden className="text-muted-foreground group-hover:text-electric">↗</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function HomeFaq() {
  return (
    <section className="py-16 md:py-28 bg-surface-50 border-t border-ink/[0.06]">
      <div className="container grid gap-8 md:gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16 items-start">
        <div>
          <Eyebrow accent className="mb-5">Questions</Eyebrow>
          <h2 className="font-display text-4xl md:text-5xl tracking-tight leading-[1.05]">
            What owners{" "}
            <span className="text-electric">ask us first.</span>
          </h2>
          <Link href="/faq" className="mt-6 inline-block text-sm font-medium text-electric hover:underline">
            Every question we get asked →
          </Link>
        </div>
        <div className="border-t border-ink/[0.1]">
          {homeFaqs.map(f => (
            <details key={f.q} className="group border-b border-ink/[0.1]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-ink/[0.12] text-xl transition-colors group-open:bg-foreground group-open:text-background"
                >
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="pb-6 pr-12 text-muted-foreground leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
