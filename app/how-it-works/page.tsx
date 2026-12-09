import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Button } from "@/components/ui/button";
import { FlowDiagram } from "@/components/flow-diagram";
import { Stack } from "@/components/sections/stack";
import { PipelineGrid } from "@/components/pipeline-grid";
import { SpreadsheetTrap } from "@/components/sections/spreadsheet-trap";
import { ValueStream } from "@/components/sections/value-stream";
import { EngagementTimeline } from "@/components/sections/engagement-timeline";
import { Testimonial } from "@/components/sections/testimonial";
import { ContactFooter } from "@/components/sections/contact-footer";
import { JsonLd } from "@/components/json-ld";
import { stages } from "@/lib/stages";
import { graph, howItWorks } from "@/lib/seo";

export const metadata: Metadata = {
  title: "How it works: a BigQuery data layer in weeks",
  description:
    "Clean, model, alert, act, hand over. Every system you own in one place, reporting and agents on top, then handed to your team to run.",
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorksPage() {
  return (
    <>
      <Breadcrumbs trail={[{name: "How it works",path: "/how-it-works"}]} />
      <JsonLd data={graph(howItWorks)} />
      <PageHeader
        eyebrow="How it works"
        title="Clean. Model. Alert. Act."
        accent="Hand over."
        lede="We are an operations business, not a dashboard business. We map how value moves through your company end to end, record the cost, revenue, conversion and time of every activity along it, and then show you where effort returns most."
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="electric" size="lg">
            <Link href="/contact">Book a 30-minute call →</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/what-we-build">What we build</Link>
          </Button>
        </div>
      </PageHeader>

      <SpreadsheetTrap />

      <section className="py-14 md:py-16">
        <div className="container">
          <FlowDiagram />
          {/* The diagram draws four stages; the fifth is not a machine, it is
              your team owning the machine - so it sits under the picture as a
              line of its own rather than as a fifth column in the drawing. */}
          {stages.slice(4).map(s => (
            <div
              key={s.n}
              className="mt-5 flex flex-col gap-2 rounded-xl border border-electric/25 bg-electric/[0.05] px-5 py-4 md:flex-row md:items-center md:gap-5"
            >
              <span className="flex items-baseline gap-2.5 shrink-0">
                <span className="font-display text-sm tabular-nums text-electric">{s.n}</span>
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-electric">{s.label}</span>
              </span>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      <ValueStream />
      <Stack />
      {/* Sequence last: by this point the reader knows what we build, and the
          only open question is when they get it. */}
      {/* The only block on the site that evidences the real-time claim rather
          than asserting it: one cell per source per day. It came off the Summary
          demo when that moved to home only, and it belongs here anyway - this is
          the page where the plumbing is the subject. */}
      <section className="py-14 md:py-16 border-t border-ink/[0.04]">
        <div className="container">
          <PipelineGrid />
        </div>
      </section>

      <EngagementTimeline />
      {/* The timeline above claims a few months. This is the client saying it
          took three - which is the only kind of evidence that claim can have. */}
      <Testimonial eyebrow="Three months, in practice" />
      <ContactFooter />
    </>
  );
}
