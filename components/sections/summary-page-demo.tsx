"use client";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Eyebrow } from "@/components/eyebrow";
import { SummaryScorecard } from "@/components/summary-scorecard";
import { SummaryOkrs } from "@/components/summary-okrs";
import { SummaryAlerts } from "@/components/summary-alerts";
import { SummaryTrend } from "@/components/summary-trend";
import { summaryExamples } from "@/lib/summary-examples";

/**
 * The Summary Page mock. Content lives in lib/summary-examples.ts so this file
 * stays layout, and every example carries the same four blocks in the same order:
 * scorecard (whole business), objectives (against pace), alerts (what needs you),
 * and the trend underneath.
 *
 * Every chart here is hand-rolled SVG - the sparklines in SummaryScorecard and
 * the trend in SummaryTrend. There is no charting library in the bundle at all,
 * which is worth roughly 90kB of JavaScript on this page.
 */

/**
 * The demo lives on /what-we-build only (it moved off home in the Dec 2026
 * rebuild; home's hero has a miniature instead). It used to take a `showPipelineHealth`
 * flag for /how-it-works, but carrying a second copy of a 3,637px block made that
 * page the longest on the site while saying nothing home had not said - so the
 * pipeline grid moved to its own section there instead.
 */
export function SummaryPageDemo() {
  return (
    <section id="summary" className="relative py-16 md:py-20 border-t border-ink/[0.04]">
      <div className="container">
        <div className="max-w-3xl">
          <Eyebrow accent className="mb-5">The Summary Page</Eyebrow>
          <h2 className="font-display text-4xl md:text-5xl tracking-tight leading-[1.05]">
            One page. The whole business. <span className="text-electric">In real time.</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            A balanced scorecard across finance, customer, operations and people - every
            measure against target, with RAG status derived from the metric tree rather than
            typed in by hand. Underneath it, objectives tracked against pace, and the three
            things that actually need you today. Clear one and the next moves up.
          </p>
        </div>

        <div className="mt-10">
          <Tabs defaultValue={summaryExamples[0].id} className="w-full">
            <TabsList className="flex-wrap h-auto">
              {summaryExamples.map(v => (
                <TabsTrigger key={v.id} value={v.id} className="px-4">{v.label}</TabsTrigger>
              ))}
            </TabsList>

            {summaryExamples.map(v => (
              <TabsContent key={v.id} value={v.id}>
                {/* A white product-screen card (navy until Dec 2026). The RAG
                    colours are the light-theme set - 600 fills, 700 text - so the
                    greens and ambers pass contrast on white (the old navy-tuned
                    300/400 shades do not - don't bring them back). */}
                <div className="rounded-2xl border border-ink/[0.08] bg-background p-5 shadow-[0_24px_48px_-28px_rgb(7_10_26/0.25)] md:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-ink/[0.06]">
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="text-sm text-foreground/90 font-medium">
                        {v.label} · Summary Page
                      </div>
                      <div className="text-xs text-muted-foreground hidden sm:block">
                        {v.caption}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="text-[11px] uppercase tracking-[0.16em]">Illustrative</span>
                      <span>Live · updated continuously</span>
                    </div>
                  </div>

                  {/* Whole-business coverage before anything else */}
                  <div className="mt-5">
                    <SummaryScorecard metrics={v.scorecard} />
                  </div>

                  {/* The OKR card is naturally about half the height of the alert
                      queue, which left 322px of dead space beside it. Stacking the
                      trend under the objectives fills the left column so both
                      sides land within a few pixels of each other. */}
                  <div className="mt-3 grid gap-3 lg:grid-cols-3 items-stretch">
                    {/* Below md this column comes off: stacked on a phone the demo
                        was 3,306px, the tallest block on home by a distance. The
                        scorecard and the alert queue are the two halves of the
                        argument - whole business, and what needs you - so they
                        stay; objectives and trend are the detail. */}
                    <div className="hidden md:flex lg:col-span-2 flex-col gap-3">
                      <SummaryOkrs okrs={v.okrs} />
                      <SummaryTrend data={v.trend} label={v.trendLabel} />
                    </div>
                    <SummaryAlerts alerts={v.alerts} queued={v.queued} persona={v.persona} />
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>

          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <span>Demo data shown. Live versions are wired straight to your warehouse.</span>
            <span>
              Also built for credit unions, B2B services, wholesale, customer service and
              recruitment - {" "}
              <Link href="/sectors" className="text-electric hover:underline">
                every sector
              </Link>
              .
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
