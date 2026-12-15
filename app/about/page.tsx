import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Crew } from "@/components/sections/crew";
import { HowWeWork } from "@/components/sections/how-we-work";
import { Testimonial } from "@/components/sections/testimonial";
import { ContactFooter } from "@/components/sections/contact-footer";
import { AdvisorCard } from "@/components/advisor-card";
import { Eyebrow } from "@/components/eyebrow";
import { people } from "@/lib/people";
import { Globe } from "lucide-react";

export const metadata: Metadata = {
  title: "About: operators first, data people second",
  description:
    "Data and AI people who have held C-suite positions across marketing, operations, technology and product - in blue-chip brands and founder-led SMEs.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs trail={[{name: "About",path: "/about"}]} />
      <PageHeader
        eyebrow="About"
        title="Operators first."
        accent="Data people second."
        lede="We have run these businesses, not just advised them. Open about what we find, at the front edge of what AI can actually do, and working towards the point where you no longer need us."
      />
      {/* Named people first: About is where a buyer checks who is behind the
          firm, and until Dec 2026 it named nobody. Cards come from lib/people.ts. */}
      <section className="py-14 md:py-20">
        <div className="container">
          <Eyebrow className="mb-5">Who you work with</Eyebrow>
          <h2 className="font-display text-3xl md:text-4xl tracking-tight leading-[1.1]">
            The people behind Acta Data.
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {people.map(p => (
              <AdvisorCard key={p.slug} p={p} as="h3" stacked />
            ))}
            {/* The third box: the wider bench. Full width on tablets so it never
                sits alone in half a row; a third column from lg. */}
            <div className="relative isolate flex flex-col gap-5 overflow-hidden rounded-2xl border border-electric/25 p-6 sm:flex-row md:col-span-2 md:p-8 lg:col-span-1 lg:flex-col">
              <div aria-hidden className="absolute inset-0 -z-10 opal opal-full opacity-60" />
              <div aria-hidden className="grid h-20 w-20 shrink-0 place-items-center rounded-xl border border-ink/[0.08] bg-background/80 text-electric">
                <Globe className="h-9 w-9" strokeWidth={1.5} />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-2xl tracking-tight">Our consultant network</h3>
                <div className="mt-1 text-sm font-medium text-foreground/80">
                  From build through to advisory
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Behind the core team is a global network of consultants we draw on for
                  each engagement, from the build through to advisory, so the work gets
                  the right specialist at every stage.
                </p>
                <Link href="/contact" className="mt-4 inline-block text-sm font-medium text-electric hover:underline">
                  Book a 30-minute call →
                </Link>
              </div>
            </div>
          </div>
          <Link href="/advisors" className="mt-6 inline-block text-sm font-medium text-electric hover:underline">
            All advisors →
          </Link>
        </div>
      </section>
      <Crew />
      <HowWeWork />
      {/* HowWeWork claims transparency and handover as principles. The quote is a
          client using the word "transparency" unprompted, which is worth more
          here than another paragraph from us saying it about ourselves. */}
      <Testimonial eyebrow="How that lands" study="the-pipeline-manual-to-autonomous" />
      <ContactFooter />
    </>
  );
}
