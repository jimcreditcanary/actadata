import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactFooter } from "@/components/sections/contact-footer";
import { JsonLd } from "@/components/json-ld";
import { graph, ORG_ID, SITE } from "@/lib/seo";
import { glossary } from "@/lib/glossary";

export const metadata: Metadata = {
  title: "Data and AI glossary: the terms we use, defined",
  description:
    "Plain-English definitions of the data and AI terms we use - AI readiness, data layer, event history, metric tree, AI agents, marketing mix modelling and more - with our position on each.",
  alternates: { canonical: "/glossary" },
};

/**
 * The glossary (Dec 2026). Each term leads with a one-sentence definition that
 * stands on its own - the sentence an AI assistant quotes - then our position.
 * Marked up as a DefinedTermSet so each term is addressable as an entity.
 */
export default function GlossaryPage() {
  const terms = [...glossary].sort((a, b) => a.term.localeCompare(b.term));

  return (
    <>
      <JsonLd
        data={graph({
          "@type": "DefinedTermSet",
          "@id": `${SITE}/glossary#terms`,
          name: "Acta Data - data and AI glossary",
          url: `${SITE}/glossary`,
          inLanguage: "en-GB",
          publisher: { "@id": ORG_ID },
          hasDefinedTerm: terms.map(t => ({
            "@type": "DefinedTerm",
            "@id": `${SITE}/glossary#${t.slug}`,
            name: t.term,
            description: t.short,
            url: `${SITE}/glossary#${t.slug}`,
            inDefinedTermSet: `${SITE}/glossary#terms`,
          })),
        })}
      />
      <Breadcrumbs trail={[{ name: "Glossary", path: "/glossary" }]} />
      <PageHeader
        eyebrow="Glossary"
        title="The terms we use,"
        accent="defined."
        lede="Data and AI vocabulary in plain English - one sentence that answers the question, then where we stand on it."
      >
        <nav aria-label="Terms" className="flex flex-wrap gap-2">
          {terms.map(t => (
            <a
              key={t.slug}
              href={`#${t.slug}`}
              className="rounded-full border border-ink/[0.1] bg-background/70 px-3 py-1 text-xs text-foreground/80 hover:border-electric/40 hover:text-electric"
            >
              {t.term}
            </a>
          ))}
        </nav>
      </PageHeader>

      <section className="py-14 md:py-16">
        <div className="container">
          <div className="grid gap-5 md:grid-cols-2">
            {terms.map(t => (
              <article
                key={t.slug}
                id={t.slug}
                className="scroll-mt-28 flex flex-col rounded-2xl border border-ink/[0.08] bg-card/50 p-6 md:p-7"
              >
                <h2 className="font-display text-2xl tracking-tight leading-tight">{t.term}</h2>
                <p className="mt-3 text-foreground/90 leading-relaxed font-medium">{t.short}</p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{t.long}</p>
                {t.see && (
                  <p className="mt-auto pt-5">
                    <Link href={t.see.href} className="text-sm text-electric hover:underline">
                      {t.see.label} →
                    </Link>
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactFooter />
    </>
  );
}
