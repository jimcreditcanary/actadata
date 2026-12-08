import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";
import { Button } from "@/components/ui/button";
import { featuredStudy } from "@/lib/posts";
import { getSector } from "@/lib/sectors";

/**
 * The proof, on the opal surface. Everything comes from the first published case
 * study in lib/posts.ts - title, excerpt, stats, the before/after rows, what was
 * built, and the client's quote - so this cannot say anything the case study
 * page does not. Renders nothing until a case study exists.
 *
 * The quote appears ONCE and in full, as the client approved it.
 */
export function HomeCaseStudy() {
  const study = featuredStudy();
  if (!study) return null;
  const sector = study.sector ? getSector(study.sector) : undefined;
  const href = `/blog/${study.slug}`;

  return (
    /* Light since Dec 2026 (Shaun: keep the light scale) - the opal surface
       rather than the navy band it used to be. */
    <section className="relative isolate overflow-hidden border-y border-ink/[0.06] py-16 md:py-28">
      <div aria-hidden className="absolute inset-0 -z-10 opal opal-full" />
      <div aria-hidden className="absolute inset-0 -z-10 opal-play opal-full opacity-80" />
      <div className="container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl">
            <Eyebrow accent className="mb-5">
              Case study · {study.client}
              {sector ? ` · ${sector.label}` : ""}
            </Eyebrow>
            <h2 className="font-display text-4xl md:text-5xl tracking-tight leading-[1.05]">
              {study.title}
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">{study.excerpt}</p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Button asChild variant="electric" size="lg">
              <Link href={href}>Read the full story</Link>
            </Button>
            {study.pdf && (
              <Button asChild variant="outline" size="lg">
                <a href={study.pdf} download>One-page PDF ↓</a>
              </Button>
            )}
          </div>
        </div>

        {study.stats && study.stats.length > 0 && (
          <dl className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-ink/[0.1] bg-ink/[0.1]">
            {study.stats.map(s => (
              <div key={s.label} className="bg-background p-5 md:p-8">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl md:text-5xl tracking-tight text-foreground">{s.figure}</dd>
                <dd className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.label}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.45fr_1fr] items-stretch">
          {study.beforeAfter && study.beforeAfter.length > 0 && (
            <div className="rounded-2xl border border-ink/[0.08] bg-background p-6 md:p-8 shadow-[0_16px_36px_-24px_rgb(7_10_26/0.12)]">
              <h3 className="text-xl font-semibold tracking-tight">Before and after</h3>
              {/* A three-column table needs ~30rem, so on a phone it would scroll
                  sideways inside a card. Below sm the same rows stack instead:
                  measure, then before → after. */}
              <dl className="mt-4 sm:hidden divide-y divide-ink/[0.08]">
                {/* First four rows on a phone; the table from sm has all six. */}
                {study.beforeAfter.slice(0, 4).map(r => (
                  <div key={r.measure} className="py-3">
                    <dt className="text-xs font-medium text-muted-foreground">{r.measure}</dt>
                    <dd className="mt-1 text-[15px] leading-snug">
                      <span className="text-muted-foreground">{r.before}</span>
                      <span aria-hidden className="text-electric"> → </span>
                      <span className="sr-only">, now </span>
                      <strong className="font-semibold">{r.after}</strong>
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 overflow-x-auto hidden sm:block">
                <table className="w-full min-w-[30rem] border-collapse text-[15px]">
                  <thead>
                    <tr className="text-left text-xs text-muted-foreground">
                      <th scope="col" className="pb-3 pr-3 font-medium">Measure</th>
                      <th scope="col" className="pb-3 px-3 font-medium">Before</th>
                      <th scope="col" className="pb-3 pl-3 font-medium">After</th>
                    </tr>
                  </thead>
                  <tbody>
                    {study.beforeAfter.map(r => (
                      <tr key={r.measure} className="border-t border-ink/[0.08]">
                        <th scope="row" className="py-3.5 pr-3 text-left font-medium">{r.measure}</th>
                        <td className="py-3.5 px-3 text-muted-foreground">{r.before}</td>
                        <td className="py-3.5 pl-3 font-semibold">{r.after}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {study.work && study.work.length > 0 && (
            /* Off below md - the full story is one tap away, and stacked on a
               phone this list alone was ~700px. */
            <div className="hidden md:block rounded-2xl border border-ink/[0.08] bg-background/70 p-6 md:p-8">
              <h3 className="text-xl font-semibold tracking-tight">What we built</h3>
              <ul className="mt-5 space-y-3.5 text-[15px] leading-relaxed text-foreground/85">
                {study.work.map(w => (
                  <li key={w} className="flex gap-3">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {study.quote && (
          <figure className="mt-6 rounded-2xl bg-electric-dim p-6 md:p-12 text-white">
            <blockquote className="max-w-4xl text-xl md:text-3xl font-semibold leading-snug tracking-tight">
              &ldquo;{study.quote.text}&rdquo;
            </blockquote>
            {(study.quote.name || study.quote.role) && (
              <figcaption className="mt-8 flex items-center gap-3">
                <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20 font-semibold">
                  {(study.quote.name ?? "")
                    .split(" ")
                    .map(w => w[0])
                    .join("")}
                </span>
                <span className="flex flex-col">
                  {study.quote.name && <span className="font-semibold">{study.quote.name}</span>}
                  {study.quote.role && <span className="text-sm text-white/85">{study.quote.role}</span>}
                </span>
              </figcaption>
            )}
          </figure>
        )}
      </div>
    </section>
  );
}
