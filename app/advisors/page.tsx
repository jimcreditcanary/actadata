import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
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
            <Link
              key={p.slug}
              href={`/advisors/${p.slug}`}
              className="group flex flex-col gap-5 rounded-2xl sm:flex-row border border-ink/[0.09] bg-background p-6 transition-colors hover:border-electric/40 md:p-8"
            >
              <div className="relative isolate h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-ink/[0.08]">
                {p.photo ? (
                  <Image src={p.photo} alt="" fill sizes="5rem" className="object-cover" />
                ) : (
                  <>
                    <div aria-hidden className="absolute inset-0 -z-10 opal opal-full" />
                    <div aria-hidden className="grid h-full place-items-center font-display text-2xl text-electric">
                      {p.name.split(" ").map(w => w[0]).join("")}
                    </div>
                  </>
                )}
              </div>
              <div className="min-w-0">
                <h2 className="font-display text-2xl tracking-tight group-hover:text-electric transition-colors">
                  {p.name}
                </h2>
                <div className="mt-1 text-sm font-medium text-foreground/80">{p.headline}</div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.bio}</p>
                <span className="mt-4 inline-block text-sm font-medium text-electric">Full profile →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <ContactFooter />
    </>
  );
}
