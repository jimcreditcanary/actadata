import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";
import { stages } from "@/lib/stages";

/**
 * How a programme runs: the five stages (lib/stages.ts, shared with the flow
 * diagram on /how-it-works), then the two things the layer gives a leadership
 * team - a metric tree and a second brain.
 *
 * The metric tree is illustrative: one goal, broken down until every number has
 * an owner. The branches are generic on purpose; a real one is built with the
 * board in Discovery.
 */
const tree = [
  { head: "Revenue", leaves: ["Conversion", "Order value", "Retention"] },
  { head: "Cost", leaves: ["Cost to serve", "Hours per task", "Supplier terms"] },
  { head: "Quality", leaves: ["Customer outcomes", "Complaints", "Errors"] },
];

const brain = [
  "Governed definitions: revenue means one thing",
  "Point-in-time history: any month-end, rebuilt",
  "Reports changed by prompt, not by ticket",
  "Personal data kept out of the AI layer",
];

export function HomeProgramme() {
  return (
    <section className="py-16 md:py-28">
      <div className="container">
        <div className="max-w-3xl">
          <Eyebrow accent className="mb-5">How a programme runs</Eyebrow>
          <h2 className="font-display text-4xl md:text-5xl tracking-tight leading-[1.05]">
            Quality data first.{" "}
            <span className="text-electric">Then agents. Then people.</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Five stages, each delivered in the time it actually takes - and designed so that one
            day you won&apos;t need us.
          </p>
        </div>

        <div className="mt-12">
          <div aria-hidden className="step-track relative h-0.5 overflow-hidden bg-ink/[0.08]">
            <span className="bg-electric" />
            <span className="bg-foreground" />
            <span className="bg-electric" />
          </div>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-5 border-l border-ink/[0.08]">
            {stages.map((s, i) => (
              <li
                key={s.n}
                className={`border-r border-b lg:border-b-0 border-ink/[0.08] p-5 md:p-6 ${
                  i === stages.length - 1 ? "bg-surface-50" : ""
                }`}
              >
                <span className="font-mono text-xs text-electric">{s.n}</span>
                <h3 className="mt-2 text-lg font-semibold tracking-tight">{s.label}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
              </li>
            ))}
          </ol>
          <Link href="/how-it-works" className="mt-5 inline-block text-sm font-medium text-electric hover:underline">
            How it works, in detail →
          </Link>
        </div>

        {/* The metric tree and second brain come off below md together: on a
            phone the five stages carry this section, the pair stacked to
            ~1,300px, and /what-we-build tells both in full. */}
        <div className="mt-14 hidden md:grid gap-5 lg:grid-cols-[1.3fr_1fr] items-stretch">
          <div className="rounded-2xl border border-ink/[0.09] bg-background p-7 md:p-9">
            <h3 className="font-display text-2xl md:text-3xl tracking-tight">A full metric tree</h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              One goal agreed with your board, broken down until every number has an owner and a
              lever someone can pull.
            </p>
            <div className="mt-8 flex flex-col items-center">
              <div className="flex items-center gap-2.5 rounded-lg bg-foreground px-5 py-3 text-sm font-semibold text-background">
                <span aria-hidden className="h-2 w-2 rounded-full bg-electric" />
                Profitable growth
              </div>
              <div aria-hidden className="h-6 w-px bg-ink/30" />
              <div aria-hidden className="h-px w-2/3 bg-ink/30" />
              <div className="grid w-full grid-cols-3 gap-2.5 sm:gap-3">
                {tree.map(b => (
                  <div key={b.head} className="flex flex-col gap-2">
                    <div aria-hidden className="mx-auto h-4 w-px bg-ink/30" />
                    <div className="rounded-lg border border-foreground px-2 py-2.5 text-center text-sm font-semibold">
                      {b.head}
                    </div>
                    {b.leaves.map(l => (
                      <div key={l} className="rounded-md border border-ink/[0.07] bg-surface-50 px-2 py-2 text-xs sm:text-[13px]">
                        {l}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative isolate overflow-hidden rounded-2xl border border-electric/25 p-7 md:p-9 flex flex-col shadow-[0_24px_48px_-28px_rgb(124_58_237/0.4)]">
            <div aria-hidden className="absolute inset-0 -z-10 opal opal-full" />
            <div aria-hidden className="absolute inset-0 -z-10 opal-play opal-full" />
            <h3 className="font-display text-2xl md:text-3xl tracking-tight">A second brain for the business</h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              A record of every activity and decision, safe to use with Claude. Ask what happened
              last time, and get recommendations grounded in your own policies and past decisions.
            </p>
            <ul className="mt-7 space-y-3.5 text-[15px] leading-snug">
              {brain.map(b => (
                <li key={b} className="flex gap-3">
                  <span aria-hidden className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-electric text-primary-foreground">
                    <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  </span>
                  <span className="text-foreground/90">{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-8 font-mono text-xs text-muted-foreground">BigQuery · Claude</div>
          </div>
        </div>
      </div>
    </section>
  );
}
