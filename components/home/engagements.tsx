import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";
import { plans } from "@/components/sections/pricing";
import { tiers, advisoryDayRateLabel } from "@/lib/economics";

/**
 * The three priced ways in, on the home page.
 *
 * Everything here - names, prices, features, scope boundaries - is read from
 * `plans` in components/sections/pricing.tsx (itself built on lib/economics.ts),
 * so home and /pricing cannot quote different things. Home shows the first four
 * features of each; /pricing has the rest and the fourth tier.
 *
 * The featured tier is an opal card with a violet edge: the whole-business
 * programme is the one this page is selling. (It was a navy `band` card until
 * Dec 2026, when Shaun asked for the light scale throughout.)
 */
const Tick = () => (
  <span aria-hidden className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-electric text-primary-foreground">
    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12l5 5L20 7" />
    </svg>
  </span>
);

export function HomeEngagements() {
  const priced = plans.filter(p => p.priceK !== undefined).slice(0, 3);

  return (
    <section className="py-16 md:py-28 bg-surface-50 border-y border-ink/[0.06]">
      <div className="container">
        <div className="max-w-3xl">
          <Eyebrow accent className="mb-5">Ways to work with us</Eyebrow>
          <h2 className="font-display text-4xl md:text-5xl tracking-tight leading-[1.05]">
            Start with a map.{" "}
            <span className="text-electric">Grow into the whole business.</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Every engagement can start with Discovery, credited in full if you go ahead.{" "}
            {/* Hidden on phones (mobile height budget): each card's scope line
                below already says what the price covers. */}
            <span className="hidden sm:inline">
              Price depends on how much of the business is in scope - source systems and entities -
              not on seats.
            </span>
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3 items-stretch">
          {priced.map((p, i) => (
            <div
              key={p.name}
              className={`flex flex-col rounded-2xl p-7 md:p-8 ${
                p.featured
                  ? "relative isolate overflow-hidden border border-electric/30 shadow-[0_24px_48px_-28px_rgb(124_58_237/0.4)]"
                  : "border border-ink/[0.09] bg-background"
              }`}
            >
              {p.featured && (
                <>
                  <div aria-hidden className="absolute inset-0 -z-10 opal opal-full" />
                  <div aria-hidden className="absolute inset-0 -z-10 opal-play opal-full" />
                </>
              )}
              <div className="flex items-center justify-between">
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    p.featured
                      ? "bg-electric text-primary-foreground"
                      : "border border-ink/[0.1] text-foreground/80"
                  }`}
                >
                  {p.audience}
                </span>
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
              </div>
              <h3 className="mt-6 font-display text-3xl tracking-tight">{p.name}</h3>
              <p className="mt-2 text-muted-foreground">
                <strong className="font-display text-2xl tracking-tight text-foreground">£{p.priceK}k</strong>{" "}
                {p.monthlyK ? `a year (£${p.monthlyK}k a month)` : "one-off, credited in full if you go ahead"}
              </p>
              <p className="mt-4 text-sm text-foreground/85 leading-relaxed">{p.summary}</p>
              <ul className="mt-6 space-y-3 text-[15px] leading-snug">
                {/* Two features each on a phone, four from md - the stacked cards
                    were the second-tallest block on mobile home, and /pricing is
                    one tap away with the full list. */}
                {p.features.slice(0, 4).map((f, fi) => (
                  <li key={f} className={`${fi >= 2 ? "hidden md:flex" : "flex"} gap-3`}>
                    <Tick />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-7">
                <div className="border-t border-ink/[0.08] pt-4 text-xs text-muted-foreground">
                  {p.bound}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* The way in without a build, kept to one strip: the full section
            (components/sections/advisory.tsx) is ~1,470px on a phone and home
            has a mobile height budget, so this links to the /advisory page. */}
        <div className="relative isolate mt-5 overflow-hidden rounded-2xl border border-ink/[0.08] p-5 md:p-8">
          <div aria-hidden className="absolute inset-0 -z-10 opal opal-full" />
          <div aria-hidden className="absolute inset-0 -z-10 opal-play opal-full" />
          <div aria-hidden className="absolute inset-0 -z-10 opal-sheen opal-full" />
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-10">
            <div className="max-w-2xl">
              <Eyebrow accent className="mb-3">Coaching and advisory</Eyebrow>
              <h3 className="font-display text-2xl md:text-3xl tracking-tight leading-tight">
                Not ready for a build?{" "}
                <span className="text-electric">{advisoryDayRateLabel} a day, flat.</span>
              </h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                Tell us the problem and we pair you with the advisor whose background fits it.
              </p>
            </div>
            <Link
              href="/advisory"
              className="shrink-0 text-sm font-medium text-electric hover:underline md:inline-flex md:items-center md:justify-center md:rounded-lg md:border md:border-ink/[0.12] md:bg-background/80 md:px-5 md:py-3 md:text-foreground md:no-underline md:hover:border-electric/40 md:hover:text-electric md:transition-colors"
            >
              How advisory works →
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
          <p className="text-muted-foreground">
            {tiers.enterprise.fit}: <span className="text-foreground">Enterprise</span>, with
            autonomous agents, priced against the outcome.
          </p>
          <Link href="/pricing" className="font-medium text-electric hover:underline">
            Full pricing and what&apos;s included →
          </Link>
        </div>
      </div>
    </section>
  );
}
