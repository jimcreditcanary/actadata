import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactFooter } from "@/components/sections/contact-footer";
import { JsonLd } from "@/components/json-ld";
import { graph, SITE } from "@/lib/seo";
import { comparisons } from "@/lib/comparisons";

export const metadata: Metadata = {
  title: "Data and AI options, compared: fractional, full-time, advisory, build",
  description:
    "Fractional CDO or a full-time hire, a specialist or a big consultancy, advisory or a build, an in-house team or a partner - each answered in a sentence, with the costs side by side.",
  alternates: { canonical: "/compare" },
};

/**
 * /compare (Dec 2026) - the index of comparison pages. Not in the top nav (the
 * 8-link ceiling): reached from the footer, /advisory, /facts, llms.txt and the
 * sitemap. Each card leads with the question and the first line of the answer.
 */
export default function CompareIndex() {
  return (
    <>
      <JsonLd
        data={graph({
          "@type": "CollectionPage",
          "@id": `${SITE}/compare#page`,
          url: `${SITE}/compare`,
          name: "Data and AI options, compared",
          inLanguage: "en-GB",
          hasPart: comparisons.map(c => ({
            "@type": "Article",
            headline: c.title,
            url: `${SITE}/compare/${c.slug}`,
          })),
        })}
      />
      <Breadcrumbs trail={[{ name: "Compare", path: "/compare" }]} />
      <PageHeader
        eyebrow="Compare"
        title="Your options,"
        accent="side by side."
        lede="The choices people weigh before they bring in data and AI help - answered in a sentence, with the costs laid out and an honest view of when the other option is the right one."
      />

      <section className="py-14 md:py-20">
        <div className="container grid gap-5 md:grid-cols-2">
          {comparisons.map(c => (
            <Link
              key={c.slug}
              href={`/compare/${c.slug}`}
              className="group flex flex-col rounded-2xl border border-ink/[0.09] bg-background p-6 transition-colors hover:border-electric/40 md:p-8"
            >
              <h2 className="font-display text-2xl tracking-tight leading-tight group-hover:text-electric transition-colors">
                {c.title}
              </h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{c.answer.split(". ")[0]}.</p>
              <span className="mt-auto pt-6 text-sm font-medium text-electric">Compare →</span>
            </Link>
          ))}
        </div>
      </section>

      <ContactFooter />
    </>
  );
}
