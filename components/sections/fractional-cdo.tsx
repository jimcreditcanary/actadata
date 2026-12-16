import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/eyebrow";
import {
  advisoryDayRateLabel,
  fractionalDaysPerMonth,
  fractionalDaysWord,
  fractionalMonthlyK,
} from "@/lib/economics";

/**
 * The follow-on to a set-up package (Dec 2026): a fractional CDO and senior
 * commercial analyst in one seat, two days a month. Sits under the "After 12
 * months" options on /pricing.
 *
 * It must read as different from "Keep it running", which starts at a similar
 * price: that looks after the platform, this is a person working on what the
 * platform tells you. The price is derived from the day rate, so always "from".
 */
export const FRACTIONAL_ROLE = "Fractional CDO / Senior Commercial Analyst";

const twoDays = [
  {
    t: "Advisory",
    d: "In the room for the decisions that matter, with the numbers to back them.",
  },
  {
    t: "Analysis",
    d: "Hands-on commercial work in your own data: margin, pricing, customers and cost to serve.",
  },
  {
    t: "Guiding your team",
    d: "Coaching your people to ask better questions and get more out of what we built.",
  },
  {
    t: "What comes next",
    d: "Spotting the next thing worth building, and making the case for it.",
  },
];

export function FractionalCdo() {
  return (
    <div
      id="fractional-cdo"
      className="relative isolate mt-5 scroll-mt-24 overflow-hidden rounded-2xl border border-electric/30 p-7 md:p-9"
    >
      <div aria-hidden className="absolute inset-0 -z-10 opal opal-full" />
      <div aria-hidden className="absolute inset-0 -z-10 opal-play opal-full opacity-60" />

      <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <Eyebrow accent className="mb-4">Once you&apos;re up and running</Eyebrow>
          <h3 className="text-2xl md:text-3xl font-semibold tracking-tight leading-tight">
            Keep pushing what&apos;s possible.
          </h3>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            The build gives you the answers. This gives you someone senior to act on them: a
            fractional CDO and senior commercial analyst in one person, hands-on with your
            data and your team {fractionalDaysWord} days a month.
          </p>

          <div className="mt-6 text-[11px] uppercase tracking-[0.18em] text-electric">
            {FRACTIONAL_ROLE}
          </div>
          <div className="mt-2 font-display text-4xl tracking-tight">
            <span className="font-sans text-base font-normal text-muted-foreground">from</span>{" "}
            £{fractionalMonthlyK}k{" "}
            <span className="font-sans text-base font-normal text-muted-foreground">a month</span>
          </div>
          <div className="mt-1 text-xs text-muted-foreground">
            {fractionalDaysPerMonth} days a month, from {advisoryDayRateLabel} a day
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button asChild variant="electric">
              <a href="#contact">Book a 30-minute call →</a>
            </Button>
            <Link
              href="/compare/fractional-cdo-vs-full-time-hire"
              className="text-sm font-medium text-electric hover:underline"
            >
              Compare with a full-time hire →
            </Link>
          </div>
        </div>

        <div>
          <ul className="space-y-3">
            {twoDays.map(x => (
              <li
                key={x.t}
                className="flex gap-3 rounded-xl border border-ink/[0.08] bg-background/80 p-4"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-electric" aria-hidden />
                <div>
                  <div className="text-sm font-semibold tracking-tight">{x.t}</div>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{x.d}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
            Optional, and separate from &ldquo;Keep it running&rdquo;: that looks after the
            platform, this is about what you do with it. Take either, both or neither.
          </p>
        </div>
      </div>
    </div>
  );
}
