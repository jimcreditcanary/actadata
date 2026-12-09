import type { Metadata } from "next";
import { AdvisorCard } from "@/components/advisor-card";
import { PageHeader } from "@/components/page-header";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactFooter } from "@/components/sections/contact-footer";
import { JsonLd } from "@/components/json-ld";
import { graph, ORG_ID, SITE } from "@/lib/seo";
import { advisoryDayRateLabel } from "@/lib/economics";
import { people, personSchema } from "@/lib/people";

export const metadata: Metadata = {
  title: "Data, AI and operations advisors: the people behind Acta Data",
  description: `Acta Data's advisors - data and AI, technology, operations and strategy - with the careers behind them. Book any of them by the day, from ${advisoryDayRateLabel}, or as fractional leadership.`,
  alternates: { canonical: "/advisors" },
};

/**
 * /advisors (Dec 2026) - who you actually get. Not in the top nav (8-link
 * ceiling): reached from /advisory, /about, the footer, post author boxes,
 * llms.txt and the sitemap. Every entry comes from lib/people.ts.
 */
export default function AdvisorsIndex() {
  return (
    <>
      <JsonLd
        data={graph({
          "@type": "CollectionPage",
          "@id": `${SITE}/advisors#page`,
          url: `${SITE}/advisors`,
          name: "Acta Data advisors",
          inLanguage: "en-GB",
          about: { "@id": ORG_ID },
          hasPart: people.map(p => personSchema(p, ORG_ID)),
        })}
      />
      <Breadcrumbs trail={[{ name: "Advisors", path: "/advisors" }]} />
      <PageHeader
        eyebrow="Advisors"
        title="The people"
        accent="you actually get."
        lede={`Operators who have owned the number, not just reported it. Book any of them by the day (from ${advisoryDayRateLabel}), as fractional leadership, or alongside a build.`}
      />

      <section className="py-14 md:py-20">
        <div className="container grid gap-5 md:grid-cols-2">
          {people.map(p => (
            <AdvisorCard key={p.slug} p={p} />
          ))}
        </div>
      </section>

      <ContactFooter />
    </>
  );
}
