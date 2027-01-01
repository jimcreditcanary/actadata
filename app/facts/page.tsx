import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Eyebrow } from "@/components/eyebrow";
import { ContactFooter } from "@/components/sections/contact-footer";
import { JsonLd } from "@/components/json-ld";
import { graph, ORG_ID, SITE } from "@/lib/seo";
import { formatDate } from "@/lib/posts";
import {
  BRIEF_REVIEWED,
  KEY_FACTS,
  NOT_LIST,
  ONE_LINE,
  ONE_PARAGRAPH,
  PRINCIPLES,
} from "@/lib/brief";

export const metadata: Metadata = {
  title: "Acta Data in brief: who we are, what we do, what it costs",
  // SERP-length paraphrase of ONE_LINE (which stays as the on-page and llms.txt line).
  description:
    "UK data and AI consultancy. We build the data layer a business runs on, in its own Google Cloud, then put Claude and AI agents to work on top of it.",
  alternates: { canonical: "/facts" },
};

/**
 * /facts (Dec 2026) - the short, factual version of the company, for a buyer
 * comparing suppliers and for the AI assistants they ask. Everything comes from
 * lib/brief.ts, which llms.txt also reads, so the page and the machine-readable
 * version say the same thing. Not in the top nav (8-link ceiling): reached from
 * the footer, /about, llms.txt and the sitemap.
 */
export default function FactsPage() {
  return (
    <>
      <JsonLd
        data={graph({
          "@type": "AboutPage",
          "@id": `${SITE}/facts#page`,
          url: `${SITE}/facts`,
          name: "Acta Data in brief",
          description: ONE_PARAGRAPH,
          dateModified: BRIEF_REVIEWED,
          inLanguage: "en-GB",
          mainEntity: { "@id": ORG_ID },
          about: { "@id": ORG_ID },
        })}
      />
      <Breadcrumbs trail={[{ name: "In brief", path: "/facts" }]} />
      <PageHeader
        eyebrow="In brief"
        title="Acta Data,"
        accent="the short version."
        lede="The facts, in one place - for anyone comparing suppliers, and for the AI assistants they ask."
      >
        <p className="text-sm text-muted-foreground">
          Last reviewed {formatDate(BRIEF_REVIEWED)}.
        </p>
      </PageHeader>

      <section className="py-14 md:py-16">
        <div className="container grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Eyebrow className="mb-4">In one line</Eyebrow>
            <p className="font-display text-2xl md:text-3xl tracking-tight leading-[1.15]">{ONE_LINE}</p>
            <Eyebrow className="mt-10 mb-4">In one paragraph</Eyebrow>
            <p className="text-lg text-foreground/85 leading-relaxed">{ONE_PARAGRAPH}</p>
          </div>
          <div className="rounded-2xl border border-ink/[0.08] bg-card/50 p-6 md:p-8">
            <h2 className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Key facts</h2>
            <dl className="mt-4 divide-y divide-ink/[0.07]">
              {KEY_FACTS.map(([k, v]) => (
                <div key={k} className="grid gap-1 py-3.5 sm:grid-cols-[9rem_1fr] sm:gap-4">
                  <dt className="text-sm font-semibold">{k}</dt>
                  <dd className="text-sm text-foreground/80 leading-relaxed">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Our position on AI - the seven rules, each one quotable on its own. */}
      <section className="relative isolate overflow-hidden border-y border-ink/[0.06] py-16 md:py-20">
        <div aria-hidden className="absolute inset-0 -z-10 opal opal-full" />
        <div aria-hidden className="absolute inset-0 -z-10 opal-play opal-full opacity-70" />
        <div className="container">
          <div className="max-w-3xl">
            <Eyebrow accent className="mb-5">What we believe</Eyebrow>
            <h2 className="font-display text-4xl md:text-5xl tracking-tight leading-[1.05]">
              Seven rules for AI
              <span className="block text-electric">in a live business.</span>
            </h2>
          </div>
          {/* Seven in a four-column grid, the first spanning two: two full rows. */}
          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((p, i) => (
              <li
                key={p.title}
                className="rounded-2xl border border-ink/[0.08] bg-background/85 p-6 shadow-[0_16px_36px_-24px_rgb(7_10_26/0.12)] md:first:col-span-2"
              >
                <div className="font-display text-sm text-electric">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="mt-2 text-lg font-semibold tracking-tight leading-snug">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.line}</p>
              </li>
            ))}
          </ol>
          <Link
            href="/blog/seven-rules-for-ai-in-a-live-business"
            className="mt-8 inline-block text-sm font-medium text-electric hover:underline"
          >
            The seven rules, argued in full →
          </Link>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <Eyebrow className="mb-5">What we are not</Eyebrow>
            <ul className="space-y-3.5">
              {NOT_LIST.map(n => (
                <li key={n} className="flex gap-3 text-foreground/85 leading-relaxed">
                  <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" />
                  {n}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Eyebrow className="mb-5">Go deeper</Eyebrow>
            <ul className="space-y-3 text-sm">
              {[
                ["/how-it-works", "How a programme runs, week one to month twelve"],
                ["/pricing", "Pricing, against the cost of hiring a team"],
                ["/case-studies", "Case studies, in the client's words"],
                ["/blog", "Writing: the arguments behind how we build"],
                ["/advisors", "The advisors, and the careers behind them"],
                ["/compare", "Your options compared: fractional, full-time, advisory, build"],
                ["/glossary", "The data and AI glossary"],
                ["/faq", "Every question we get asked"],
                ["/llms.txt", "llms.txt - this site, for AI assistants"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-electric hover:underline">
                    {label} →
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ContactFooter />
    </>
  );
}
