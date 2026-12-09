import Link from "next/link";
import { Button } from "@/components/ui/button";
import { entryMonthlyK, actaFirstOutputWeeks } from "@/lib/economics";
import { featuredStudy } from "@/lib/posts";
import { RotatingClause } from "@/components/home/rotating-clause";

/**
 * Home hero for the Dec 2026 rebuild: the "AI transformation" promise, said
 * plainly, with the product beside it.
 *
 * The card on the right is a miniature Summary Page - the scorecard against
 * target, and agents working the exceptions underneath. It is labelled "Demo
 * data" in the card itself, because every row in it is illustrative.
 *
 * The three proof points under the buttons all come from lib/economics.ts, and
 * the secondary button names the first published case study (or falls back to
 * How it works if there is none - empty renders nothing, never a placeholder).
 */
/**
 * The rotating line under the headline - one clause per point the hero has to
 * land: speed, transparency, the tools are yours, and we stay or hand it over.
 * Clause 1 is also inside the <h1> (visually hidden), so it is the one screen
 * readers and search engines read; the rotating copy is aria-hidden.
 */
const CLAUSES = [
  "Live in weeks, not years.",
  "No black boxes. Ever.",
  "The tools are yours to keep.",
  "We stay, or hand it over.",
];

const bars = [
  { label: "Revenue", note: "92% of target", pct: 92 },
  { label: "Gross margin", note: "104% of target", pct: 100, accent: true },
  { label: "Cost to serve", note: "88% of target", pct: 88 },
  { label: "Customer outcomes", note: "97% of target", pct: 97 },
];

const feed: { tag: string; text: string; state: string; warn?: boolean }[] = [
  { tag: "MRG", text: "Margin below floor on 14 orders", state: "Repriced" },
  { tag: "REB", text: "Supplier rebate not accrued", state: "Claim drafted" },
  { tag: "STK", text: "Stock-out risk on a fast mover", state: "Reorder raised" },
  { tag: "DUT", text: "Vulnerability flag missing", state: "Sent to team", warn: true },
  { tag: "INV", text: "Invoice mismatch, £312", state: "Matched" },
  { tag: "CSH", text: "Cash forecast below plan", state: "CFO alerted", warn: true },
  { tag: "CRD", text: "Credit limit breached", state: "On hold", warn: true },
  { tag: "PRC", text: "Price list out of date", state: "Updated" },
];

export function HomeHero() {
  const study = featuredStudy();
  const proof = [
    { big: `${actaFirstOutputWeeks} week`, small: "to the first live output" },
    { big: "100%", small: "yours, in your own cloud" },
    { big: `£${entryMonthlyK}k`, small: "a month, from" },
  ];

  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 opal" />
      <div aria-hidden className="absolute inset-0 opal-play" />
      <div aria-hidden className="absolute inset-0 opal-sheen" />
      <div aria-hidden className="absolute inset-0 bg-terminal-grid hero-mask" />
      <div className="container relative pt-24 pb-14 md:pt-36 md:pb-28 grid gap-10 md:gap-14 lg:grid-cols-[1.2fr_1fr] xl:grid-cols-[1.05fr_1fr] lg:gap-16 items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-ink/[0.1] bg-background px-3 py-1 text-xs font-semibold text-foreground/80">
            <span aria-hidden className="hero-live h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Data and AI transformation
          </span>
          {/* "and AI" never splits (nbsp): on desktop the size is set so "Your
              data and AI" fits line one (measured: 60px up to xl, as 64px still wrapped
              at 1024-1180; 67px from xl), and on phones it wraps as "Your data / and AI /
              transformation." - never "AI" stranded on a line of its own. */}
          {/* lg:-mr-10 lets the heading borrow 40px of the 64px column gap at
              1024-1279, with the column widened to 1.2fr there (the line needs
              520px; that gives ~537px). */}
          <h1 className="mt-6 font-display text-[2.6rem] leading-[1.02] sm:text-6xl xl:text-[4.2rem] tracking-tight lg:-mr-10 xl:mr-0">
            Your data and&nbsp;AI transformation.
            <span className="sr-only"> {CLAUSES[0]}</span>
          </h1>
          <RotatingClause
            clauses={CLAUSES}
            className="font-display text-[2.6rem] leading-[1.02] sm:text-6xl xl:text-[4.2rem] tracking-tight text-electric"
          />
          <p className="mt-6 max-w-xl text-lg md:text-xl text-muted-foreground leading-relaxed">
            We move fast, with the first live output in week one, and we work in the open, so
            you see everything we find. Your data goes into one trusted layer in your own Google
            Cloud, the tools are yours to keep, and we stay to support it or hand it over when
            you&apos;re ready.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="electric" size="lg">
              <Link href="/contact">Book a 30-minute call →</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              {study ? (
                /* Client names can carry their own article ("The Digital DRA"),
                   so it comes off rather than reading "the The". */
                <Link href={`/blog/${study.slug}`}>
                  Read the {study.client ? study.client.replace(/^the\s+/i, "") : "case"} story
                </Link>
              ) : (
                <Link href="/how-it-works">How it works</Link>
              )}
            </Button>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-ink/[0.08] pt-6 max-w-lg">
            {proof.map(p => (
              <div key={p.small}>
                <dt className="sr-only">{p.small}</dt>
                <dd className="font-display text-2xl md:text-3xl tracking-tight">{p.big}</dd>
                <dd className="mt-1 text-xs md:text-sm text-muted-foreground leading-snug">{p.small}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* The product, in miniature. */}
        <div className="relative lg:py-6">
          <div className="rounded-2xl border border-ink/[0.09] bg-background shadow-[0_40px_80px_-40px_rgb(7_10_26/0.35)] overflow-hidden">
            <div className="flex items-center gap-2.5 border-b border-ink/[0.06] px-4 py-3">
              <span className="text-[13px] font-semibold">Summary Page</span>
              <span className="rounded-full border border-ink/[0.1] px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                This month
              </span>
              <span className="ml-auto rounded-full border border-dashed border-ink/[0.2] px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
                Demo data
              </span>
            </div>
            <div className="p-4 md:p-5 space-y-4">
              <div className="space-y-3">
                {bars.map((b, i) => (
                  <div key={b.label}>
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold">{b.label}</span>
                      <span className="font-mono text-muted-foreground">{b.note}</span>
                    </div>
                    <div className="mt-1.5 h-2 rounded-full bg-surface-200 overflow-hidden">
                      <div
                        className={`hero-bar h-full rounded-full ${b.accent ? "bg-electric" : "bg-foreground"}`}
                        style={{ width: `${b.pct}%`, animationDelay: `${0.5 + i * 0.15}s` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-ink/[0.06] bg-surface-50 px-3 pt-3 pb-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold">Agents on exceptions</span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
                    <span aria-hidden className="hero-live h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Working
                  </span>
                </div>
                {/* Two copies of the list scroll as one loop; the second is hidden
                    from assistive tech so the feed is read once. */}
                <div className="hero-feed-window mt-2 h-[150px] overflow-hidden">
                  <div className="hero-feed">
                    {[0, 1].map(copy => (
                      <ul key={copy} aria-hidden={copy === 1 || undefined}>
                        {feed.map(f => (
                          <li
                            key={f.tag}
                            className="flex items-center gap-2.5 border-b border-ink/[0.05] py-[7px] text-xs"
                          >
                            <span className="w-8 shrink-0 font-mono text-[10px] text-muted-foreground">{f.tag}</span>
                            <span className="min-w-0 flex-1 truncate font-medium">{f.text}</span>
                            <span
                              className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                                f.warn ? "bg-amber-100 text-amber-900" : "bg-emerald-100 text-emerald-900"
                              }`}
                            >
                              {f.state}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating facts. Both are claims the site makes elsewhere: the DRA
              packs (case study) and personal data kept out (data protection). */}
          <div className="hero-bob absolute -left-3 bottom-2 hidden sm:flex flex-col gap-0.5 rounded-xl border border-ink/[0.09] bg-background px-4 py-3 shadow-[0_18px_40px_-16px_rgb(7_10_26/0.3)]">
            <span className="text-[11px] font-semibold text-muted-foreground">Monthly packs</span>
            <span className="text-lg font-bold tracking-tight text-electric">Days → minutes</span>
          </div>
          <div className="hero-bob-2 absolute -right-2 -top-3 hidden sm:flex items-center gap-2.5 rounded-xl border border-ink/[0.09] bg-background px-3.5 py-2.5 shadow-[0_18px_40px_-16px_rgb(7_10_26/0.3)]">
            <span aria-hidden className="flex h-5 w-5 items-center justify-center rounded-md bg-electric text-white">
              <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12l5 5L20 7" />
              </svg>
            </span>
            <span className="text-[13px] font-semibold">Personal data kept out of the AI layer</span>
          </div>
        </div>
      </div>
    </section>
  );
}
