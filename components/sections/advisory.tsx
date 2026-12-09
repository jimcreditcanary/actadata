import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/eyebrow";
import { Check } from "lucide-react";
import { advisoryDayRateLabel } from "@/lib/economics";

/**
 * Coaching and advisory - the way in for a business that wants the judgement
 * without a build. Priced by the day FROM the rate in lib/economics.ts (never "flat":
 * it varies with the advisor and the role), and we pair the client
 * with the advisor whose background fits the problem.
 *
 * Three places show it, all from the lists below so they cannot drift:
 *   - /advisory            the landing page (app/advisory/page.tsx)
 *   - /pricing             this section, alongside the tiers, linking through
 *   - home                 one strip under the priced ways in
 *
 * The disciplines are the ones the site already evidences (the Crew section:
 * data and AI people who have held C-suite seats in marketing, operations,
 * technology and product). Do not add one we cannot staff.
 */
export const advisoryDisciplines = [
  {
    t: "Data and AI",
    d: "What your data can support today, where AI is safe to point, and the plan to get there.",
  },
  {
    t: "Technology",
    d: "Architecture, build versus buy, and the tool and vendor decisions that are hard to undo.",
  },
  {
    t: "Operations",
    d: "Where time and cost actually leak, and fixing the process before buying software for it.",
  },
  {
    t: "Marketing",
    d: "Acquisition, attribution and customer value - which spend and which customers earn their keep.",
  },
  {
    t: "Product",
    d: "What to build next, and how you will know whether it worked.",
  },
];

export const advisorySteps = [
  {
    n: "01",
    t: "Tell us the problem",
    d: "A plan you want pressure-tested, a team you want coached, a decision you have to make.",
  },
  {
    n: "02",
    t: "We pair you with the right advisor",
    d: "Someone who has owned that number from your side of the table, not a generalist.",
  },
  {
    n: "03",
    t: "Book the days you need",
    d: `Priced by the day, from ${advisoryDayRateLabel}, depending on the advisor and the role.`,
  },
];

export const advisoryUses = [
  "A second opinion on a data or AI plan before you commit the budget",
  "Coaching your own team while they do the build themselves",
  "Sitting in on tool, vendor and hiring decisions",
  "Getting a board or investor case for data and AI ready to present",
];

export function AdvisorySteps() {
  return (
    <ol className="space-y-3">
      {advisorySteps.map(s => (
        <li
          key={s.n}
          className="rounded-xl border border-ink/[0.08] bg-background/80 backdrop-blur p-5"
        >
          <div className="flex items-baseline gap-3">
            <span className="font-display text-sm tabular-nums text-electric">{s.n}</span>
            <span className="font-semibold tracking-tight">{s.t}</span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
        </li>
      ))}
    </ol>
  );
}

export function AdvisoryUses() {
  return (
    <ul className="space-y-2.5">
      {advisoryUses.map(u => (
        <li key={u} className="flex gap-2.5 text-sm text-muted-foreground">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-electric" aria-hidden />
          {u}
        </li>
      ))}
    </ul>
  );
}

/** The /pricing version: the whole offer on one opal panel, linking to /advisory. */
export function Advisory() {
  return (
    <section id="advisory" className="relative pb-16 md:pb-20 scroll-mt-20">
      <div className="container">
        <div className="relative isolate overflow-hidden rounded-2xl border border-ink/[0.08] p-7 md:p-10 shadow-[0_16px_36px_-24px_rgb(7_10_26/0.12)]">
          <div aria-hidden className="absolute inset-0 -z-10 opal opal-full" />
          <div aria-hidden className="absolute inset-0 -z-10 opal-play opal-full" />
          <div aria-hidden className="absolute inset-0 -z-10 opal-sheen opal-full" />

          <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-14 items-start lg:items-center">
            <div>
              <Eyebrow accent className="mb-5">Coaching and advisory</Eyebrow>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight leading-[1.05]">
                Borrow the judgement.
                <span className="block text-electric">From {advisoryDayRateLabel} a day.</span>
              </h2>
              <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
                Not every problem needs a build. Sometimes the work is yours to do and you want
                someone in the room who has done it before. Tell us what you are facing and we
                pair you with the advisor whose background fits it.
              </p>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Advisor disciplines">
                {advisoryDisciplines.map(d => (
                  <li
                    key={d.t}
                    className="rounded-full border border-ink/[0.1] bg-background/80 px-3 py-1 text-xs font-medium text-foreground/80"
                  >
                    {d.t}
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <AdvisoryUses />
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button asChild variant="electric" size="lg">
                  <a href="#contact">Book an advisor →</a>
                </Button>
                <Link href="/advisory" className="text-sm font-medium text-electric hover:underline">
                  More on coaching and advisory →
                </Link>
              </div>
            </div>

            <AdvisorySteps />
          </div>
        </div>
      </div>
    </section>
  );
}
