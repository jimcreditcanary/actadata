import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Crew } from "@/components/sections/crew";
import { HowWeWork } from "@/components/sections/how-we-work";
import { Testimonial } from "@/components/sections/testimonial";
import { ContactFooter } from "@/components/sections/contact-footer";
import { AdvisorCard } from "@/components/advisor-card";
import { Eyebrow } from "@/components/eyebrow";
import { people } from "@/lib/people";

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
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {people.map(p => (
              <AdvisorCard key={p.slug} p={p} as="h3" />
            ))}
          </div>
          <a href="/advisors" className="mt-6 inline-block text-sm font-medium text-electric hover:underline">
            All advisors →
          </a>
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
