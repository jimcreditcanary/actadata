import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Eyebrow } from "@/components/eyebrow";
import { Button } from "@/components/ui/button";
import { ContactFooter } from "@/components/sections/contact-footer";
import { JsonLd } from "@/components/json-ld";
import { graph, breadcrumbs, ORG_ID, SITE } from "@/lib/seo";
import { formatDate } from "@/lib/posts";
import { comparisons, getComparison, COMPARISONS_REVIEWED } from "@/lib/comparisons";

export function generateStaticParams() {
  return comparisons.map(c => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getComparison(slug);
  if (!c) return {};
  return {
    title: c.seoTitle,
    description: c.metaDescription ?? c.description,
    alternates: { canonical: `/compare/${c.slug}` },
  };
}

/**
 * One comparison (Dec 2026). Order is the order an assistant - or a buyer in a
 * hurry - wants it: the answer, the table, when to choose each, then the
 * questions. Content lives in lib/comparisons.ts; the FAQPage schema below is
 * built from the same `faqs` the page shows, so the two cannot diverge.
 */
export default async function ComparisonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getComparison(slug);
  if (!c) notFound();
  const [a, b] = c.options;
  const url = `${SITE}/compare/${c.slug}`;
  const others = comparisons.filter(o => o.slug !== c.slug);
  const cells = (r: { a: string; b: string }) => [
    { name: a.name, text: r.a },
    { name: b.name, text: r.b },
  ];
  const choose = [
    { name: a.name, list: c.chooseA },
    { name: b.name, list: c.chooseB },
  ];
  /* Sentence case for the second option mid-sentence, without flattening an
     acronym ("Fractional CDO") the way toLowerCase() would. */
  const inSentence = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "Article",
            "@id": `${url}#article`,
            headline: c.title,
            description: c.description,
            abstract: c.answer,
            url,
            datePublished: COMPARISONS_REVIEWED,
            dateModified: COMPARISONS_REVIEWED,
            inLanguage: "en-GB",
            author: { "@id": ORG_ID },
            publisher: { "@id": ORG_ID },
            about: [a.name, b.name],
          },
          {
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            mainEntity: c.faqs.map(f => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
          breadcrumbs([
            { name: "Compare", path: "/compare" },
            { name: c.title, path: `/compare/${c.slug}` },
          ])
        )}
      />

      <PageHeader eyebrow="Compare" title={c.title} lede={c.description}>
        <p className="text-sm text-muted-foreground">Last reviewed {formatDate(COMPARISONS_REVIEWED)}.</p>
      </PageHeader>

      {/* The short answer, first - the paragraph that should stand on its own. */}
      <section className="pt-12 md:pt-16">
        <div className="container">
          <div className="relative isolate max-w-4xl overflow-hidden rounded-2xl border border-electric/25 p-6 shadow-[0_24px_48px_-28px_rgb(124_58_237/0.4)] md:p-9">
            <div aria-hidden className="absolute inset-0 -z-10 opal opal-full" />
            <div aria-hidden className="absolute inset-0 -z-10 opal-play opal-full opacity-70" />
            <Eyebrow accent className="mb-4">The short answer</Eyebrow>
            <p className="text-lg md:text-xl leading-relaxed text-foreground/90">{c.answer}</p>
          </div>
        </div>
      </section>

      {/* Side by side. A real <table> (assistants and screen readers both read
          tables well); below md each row stacks with its own labels. */}
      <section className="py-14 md:py-20">
        <div className="container">
          <h2 className="font-display text-3xl md:text-4xl tracking-tight leading-[1.08]">
            {a.name} <span className="text-electric">vs</span> {inSentence(b.name)}
          </h2>
          <table className="mt-8 w-full text-left text-[15px] leading-relaxed">
            <caption className="sr-only">{`${a.name} compared with ${inSentence(b.name)}`}</caption>
            <thead className="hidden md:table-header-group">
              <tr className="border-b border-ink/[0.12]">
                <th scope="col" className="w-[18%] py-3 pr-6 text-[11px] font-normal uppercase tracking-[0.18em] text-muted-foreground">
                  &nbsp;
                </th>
                {[a, b].map(o => (
                  <th key={o.name} scope="col" className="w-[41%] py-3 pr-6 align-bottom">
                    <span className="font-semibold">{o.name}</span>
                    {o.ours && c.options.filter(x => x.ours).length === 1 && (
                      <span className="ml-2 rounded-full bg-electric/10 px-2 py-0.5 text-[11px] font-semibold text-electric">
                        what we offer
                      </span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.rows.map(r => (
                <tr
                  key={r.dimension}
                  className="block border-b border-ink/[0.08] py-4 md:table-row md:py-0"
                >
                  <th scope="row" className="block pb-2 font-semibold md:table-cell md:py-4 md:pr-6 md:align-top">
                    {r.dimension}
                  </th>
                  {cells(r).map(cell => (
                    <td
                      key={cell.name}
                      className="block pb-2 text-foreground/85 md:table-cell md:py-4 md:pr-6 md:align-top"
                    >
                      <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-electric md:hidden">
                        {cell.name}
                      </span>
                      {cell.text}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* When to choose each - meant sincerely, including the option we don't sell. */}
      <section className="border-y border-ink/[0.06] bg-surface-50 py-14 md:py-20">
        <div className="container grid gap-5 md:grid-cols-2">
          {choose.map(o => (
            <div
              key={o.name}
              className="rounded-2xl border border-ink/[0.09] bg-background p-6 md:p-8"
            >
              <Eyebrow className="mb-3">Choose this if</Eyebrow>
              <h2 className="font-display text-2xl tracking-tight">{o.name}</h2>
              <ul className="mt-5 space-y-3">
                {o.list.map(item => (
                  <li key={item} className="flex gap-3 leading-relaxed text-foreground/85">
                    <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
          <div className="max-w-3xl">
            <Eyebrow className="mb-6">Questions</Eyebrow>
            <div className="space-y-9">
              {c.faqs.map(f => (
                <div key={f.q}>
                  <h2 className="text-xl font-semibold tracking-tight">{f.q}</h2>
                  <p className="mt-3 leading-relaxed text-foreground/85">{f.a}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild variant="electric" size="lg">
                <a href="#contact">Talk it through →</a>
              </Button>
            </div>
          </div>
          <aside className="space-y-10">
            <div>
              <Eyebrow className="mb-4">Read next</Eyebrow>
              <ul className="space-y-3 text-sm">
                {c.next.map(n => (
                  <li key={n.href}>
                    <Link href={n.href} className="text-electric hover:underline">
                      {n.label} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Eyebrow className="mb-4">Other comparisons</Eyebrow>
              <ul className="space-y-3 text-sm">
                {others.map(o => (
                  <li key={o.slug}>
                    <Link href={`/compare/${o.slug}`} className="text-electric hover:underline">
                      {o.title} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <ContactFooter />
    </>
  );
}
