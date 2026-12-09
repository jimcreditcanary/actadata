import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Eyebrow } from "@/components/eyebrow";
import { PostCards, PostCover } from "@/components/post-cards";
import { ContactFooter } from "@/components/sections/contact-footer";
import { allPosts, caseStudies, featuredStudy, insights, KIND_LABEL } from "@/lib/posts";
import { getSector } from "@/lib/sectors";
import { JsonLd } from "@/components/json-ld";
import { graph, ORG_ID, SITE } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Writing: case studies and data & AI insight",
  description:
    "Case studies from delivered work, and the arguments behind how we build - operational data, attribution, data leadership and putting AI agents into a live business.",
  alternates: { canonical: "/blog" },
};

/**
 * The writing index (redesigned Dec 2026). It was one undifferentiated grid of
 * text-only cards; with seven insights and four studies it read as a list.
 *
 *   1. The lead study, large - the same one home leads with (`featured`).
 *   2. The other case studies, each card carrying the client's name as its art.
 *   3. The insights, each card carrying a glyph of the diagram inside it.
 *
 * Each section only renders when it has something in it.
 */
export default function BlogPage() {
  const all = allPosts();
  const lead = featuredStudy();
  const studies = caseStudies().filter(p => p.slug !== lead?.slug);
  const pieces = insights();
  const leadSector = lead?.sector ? getSector(lead.sector) : undefined;

  return (
    <>
      <Breadcrumbs trail={[{ name: "Writing", path: "/blog" }]} />
      {/* Blog node describing the index and its posts, so the writing surfaces
          as a collection an engine can enumerate rather than loose URLs. */}
      {all.length > 0 && (
        <JsonLd
          data={graph({
            "@type": "Blog",
            "@id": `${SITE}/blog#blog`,
            name: "Acta Data - Writing",
            description:
              "Case studies from delivered work, and the arguments behind how we build - operational data, attribution, data leadership and putting AI agents into a live business.",
            url: `${SITE}/blog`,
            publisher: { "@id": ORG_ID },
            blogPost: all.map(p => ({
              "@type": "BlogPosting",
              "@id": `${SITE}/blog/${p.slug}#post`,
              headline: p.title,
              description: p.excerpt,
              url: `${SITE}/blog/${p.slug}`,
              datePublished: p.published,
              author: { "@type": "Person", name: p.author ?? "Acta Data" },
            })),
          })}
        />
      )}
      <PageHeader
        eyebrow="Writing"
        title="What we've built,"
        accent="and what we think."
        lede="Case studies from delivered work, in the client's words where we have them - and the arguments behind how we build, with the diagrams. No gated PDFs."
      >
        {all.length > 0 && (
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {caseStudies().length > 0 && (
              <a href="#case-studies" className="text-electric hover:underline">
                {caseStudies().length} case studies ↓
              </a>
            )}
            {pieces.length > 0 && (
              <a href="#insights" className="text-electric hover:underline">
                {pieces.length} insights ↓
              </a>
            )}
          </div>
        )}
      </PageHeader>

      {all.length === 0 && (
        <section className="py-14 md:py-16">
          <div className="container max-w-2xl">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Nothing published yet. If you want the thinking before the writing catches up, ask
              on a call - we will talk you through the approach and the closest piece of work we
              are able to discuss.
            </p>
            <div className="mt-7 flex flex-wrap gap-4 text-sm">
              <Link href="/contact" className="text-electric hover:underline">
                Book a 30-minute call →
              </Link>
              <Link href="/how-it-works" className="text-electric hover:underline">
                How it works →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 1. The lead study. */}
      {lead && (
        <section id="case-studies" className="scroll-mt-24 pt-14 md:pt-16">
          <div className="container">
            <Link
              href={`/blog/${lead.slug}`}
              className="group grid overflow-hidden rounded-2xl border border-ink/[0.08] bg-card/50 shadow-[0_16px_36px_-24px_rgb(7_10_26/0.12)] transition-colors hover:border-electric/30 md:grid-cols-[1fr_1.15fr]"
            >
              <PostCover post={lead} tall />
              <div className="flex flex-col p-7 md:p-10">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  <span className="text-electric">Lead {KIND_LABEL[lead.kind].toLowerCase()}</span>
                  {leadSector && <span>{leadSector.label}</span>}
                </div>
                <h2 className="mt-4 font-display text-3xl md:text-4xl tracking-tight leading-[1.08] group-hover:text-electric transition-colors">
                  {lead.title}
                </h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">{lead.excerpt}</p>
                {lead.stats && lead.stats.length > 0 && (
                  <div className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
                    {lead.stats.slice(0, 4).map(s => (
                      <div key={s.label}>
                        <div className="font-display text-2xl tracking-tight text-electric">
                          {s.figure}
                        </div>
                        <div className="mt-1 text-xs text-muted-foreground leading-snug">{s.label}</div>
                      </div>
                    ))}
                  </div>
                )}
                <span className="mt-auto pt-8 text-sm font-medium text-foreground/80 group-hover:text-electric transition-colors">
                  Read the case study →
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      {/* 2. The other studies. */}
      {studies.length > 0 && (
        <section className="pt-12 md:pt-14">
          <div className="container">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                More case studies
              </h2>
              <Link href="/case-studies" className="text-sm text-electric hover:underline">
                All case studies →
              </Link>
            </div>
            <PostCards posts={studies} columns={studies.length % 3 === 0 ? 3 : 2} covers />
          </div>
        </section>
      )}

      {/* 3. The insights. */}
      {pieces.length > 0 && (
        <section id="insights" className="scroll-mt-24 mt-16 md:mt-20 py-16 md:py-20 border-t border-ink/[0.04]">
          <div className="container">
            <div className="max-w-3xl">
              <Eyebrow className="mb-5">Insights</Eyebrow>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight leading-[1.05]">
                The arguments behind
                <span className="block text-electric">how we build.</span>
              </h2>
              <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
                Positions we take on every engagement, argued at length - with the diagram, and
                what to do about it on Monday.
              </p>
            </div>
            <div className="mt-10">
              <PostCards posts={pieces} columns={pieces.length % 2 === 0 && pieces.length % 3 !== 0 ? 2 : 3} covers />
            </div>
          </div>
        </section>
      )}

      <ContactFooter />
    </>
  );
}
