import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Button } from "@/components/ui/button";
import { Pricing } from "@/components/sections/pricing";
import { Problem } from "@/components/sections/problem";
import { TestimonialCard } from "@/components/sections/testimonial";
import { ContactFooter } from "@/components/sections/contact-footer";
import { Advisory } from "@/components/sections/advisory";
import {
  discoveryOneOffK,
  entryYearK,
  wholeBusinessYearK,
  headcountWord,
  inHouseTimeToFirstOutput,
  advisoryDayRateLabel,
} from "@/lib/economics";

export const metadata: Metadata = {
  title: `Pricing: £${discoveryOneOffK}k for the map, £${entryYearK}k to solve an area`,
  description:
    `Four tiers priced by scope: £${discoveryOneOffK}k for a Discovery map you own and can build from, £${entryYearK}k to solve one area, £${wholeBusinessYearK}k for the whole business, or from ${advisoryDayRateLabel} a day for coaching and advisory. No lock-in.`,
  alternates: { canonical: "/pricing" },
};

/**
 * Pricing opens with the decision the buyer is actually making - build a data
 * team, or have one built - and only then shows the price list. (It used to
 * open "£15k for the map. £60k to solve an area. Neither is a discount.", which
 * Shaun flagged in Dec 2026 as not making sense on its own.)
 *
 * Order: the build-vs-we-build comparison, the client saying it arrived, then
 * the tiers. The quote is the approved Digital DRA one, used once and in full.
 */
export default function PricingPage() {
  return (
    <>
      <Breadcrumbs trail={[{ name: "Pricing", path: "/pricing" }]} />
      <PageHeader
        eyebrow="Pricing"
        title="Don't hire a data team."
        accent="We get it done for you."
        lede={`Building it in-house means recruiting ${headcountWord} people and waiting ${inHouseTimeToFirstOutput} for the first output. We bring a senior team that has done it before, deliver the first live output in your first week, and hand you everything we build. Priced by how much of the business is in scope - not by seats.`}
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="electric" size="lg">
            <Link href="#tiers">See the prices</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/contact">Book a 30-minute call →</Link>
          </Button>
        </div>
      </PageHeader>

      <Problem />
      {/* Straight after the comparison: the right-hand column is our claim, and
          this is the client who paid for it saying it arrived. */}
      <section className="pb-16 md:pb-20">
        <div className="container">
          <TestimonialCard className="max-w-3xl" />
        </div>
      </section>
      <div id="tiers" className="scroll-mt-20">
        <Pricing />
      </div>
      {/* The way in without a build: the advisor, by the day. */}
      <Advisory />
      <ContactFooter />
    </>
  );
}
