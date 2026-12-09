import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { Eyebrow } from "@/components/eyebrow";
import { Button } from "@/components/ui/button";
import { ContactFooter } from "@/components/sections/contact-footer";
import { JsonLd } from "@/components/json-ld";
import { graph, breadcrumbs, ORG_ID } from "@/lib/seo";
import { posts } from "@/lib/posts";
import { advisoryDayRateLabel } from "@/lib/economics";
import { people, getPerson, personSchema, personUrl, personId, type Person } from "@/lib/people";

export function generateStaticParams() {
  return people.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPerson(slug);
  if (!p) return {};
  return {
    title: `${p.name}: ${p.role}, Acta Data`,
    description: p.bio,
    alternates: { canonical: `/advisors/${p.slug}` },
  };
}

const initials = (p: Person) => p.name.split(" ").map(w => w[0]).join("");

/**
 * An advisor's profile (Dec 2026). The point is citability: a named person, a
 * career an assistant can check against LinkedIn, and what to book them for.
 * Content lives in lib/people.ts; the ProfilePage/Person schema is built from
 * the same entry, so the page and the markup cannot disagree.
 */
export default async function AdvisorPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPerson(slug);
  if (!p) notFound();
  const writing = posts.filter(post => post.author === p.name);
  const others = people.filter(o => o.slug !== p.slug);

  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "ProfilePage",
            "@id": `${personUrl(p)}#page`,
            url: personUrl(p),
            name: `${p.name} - ${p.role}, Acta Data`,
            inLanguage: "en-GB",
            mainEntity: { "@id": personId(p) },
          },
          personSchema(p, ORG_ID),
          breadcrumbs([
            { name: "Advisors", path: "/advisors" },
            { name: p.name, path: `/advisors/${p.slug}` },
          ])
        )}
      />

      <PageHeader eyebrow="Advisor" title={p.name} lede={p.headline}>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="electric" size="lg">
            <a href="#contact">Talk to {p.name.split(" ")[0]} →</a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <a href={p.linkedin} rel="me noopener" target="_blank">
              LinkedIn profile ↗
            </a>
          </Button>
        </div>
      </PageHeader>

      <section className="py-14 md:py-20">
        <div className="container grid gap-10 lg:grid-cols-[20rem_1fr] lg:gap-16">
          {/* Portrait (or initials until there is one) and the quick facts. */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative isolate aspect-[4/5] max-w-[16rem] overflow-hidden rounded-2xl border border-ink/[0.08] shadow-[0_24px_48px_-28px_rgb(124_58_237/0.4)] lg:max-w-none">
              {p.photo ? (
                <Image
                  src={p.photo}
                  alt={`${p.name}, ${p.role} at Acta Data`}
                  fill
                  sizes="(min-width: 1024px) 20rem, 16rem"
                  className="object-cover"
                  priority
                />
              ) : (
                <>
                  <div aria-hidden className="absolute inset-0 -z-10 opal opal-full" />
                  <div aria-hidden className="absolute inset-0 -z-10 opal-play opal-full" />
                  <div className="grid h-full place-items-center font-display text-7xl tracking-tight text-electric">
                    <span aria-hidden>{initials(p)}</span>
                  </div>
                </>
              )}
            </div>
            <dl className="mt-6 space-y-3 text-sm">
              <div>
                <dt className="text-muted-foreground">Role</dt>
                <dd className="font-semibold">{p.role}, Acta Data</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Based in</dt>
                <dd>{p.location}</dd>
              </div>
              {p.education && (
                <div>
                  <dt className="text-muted-foreground">Education</dt>
                  <dd>
                    {p.education.detail}, {p.education.name}
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-muted-foreground">Book by the day</dt>
                <dd>
                  <Link href="/advisory" className="text-electric hover:underline">
                    {advisoryDayRateLabel} a day, flat →
                  </Link>
                </dd>
              </div>
            </dl>
          </aside>

          <div className="max-w-3xl">
            <div className="space-y-5 text-lg leading-relaxed text-foreground/85">
              {p.summary.map(para => (
                <p key={para.slice(0, 40)}>{para}</p>
              ))}
            </div>

            <h2 className="mt-14 font-display text-3xl tracking-tight">What to book {p.name.split(" ")[0]} for</h2>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {p.expertise.map(e => (
                <li
                  key={e}
                  className="rounded-full border border-ink/[0.1] bg-background px-3.5 py-1.5 text-sm text-foreground/85"
                >
                  {e}
                </li>
              ))}
            </ul>

            <h2 className="mt-14 font-display text-3xl tracking-tight">Career</h2>
            <ol className="mt-6 border-l border-ink/[0.1]">
              {p.career.map(c => (
                <li key={`${c.org}-${c.years}`} className="relative pb-8 pl-6 last:pb-0">
                  <span aria-hidden className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-electric" />
                  <div className="text-sm text-muted-foreground tabular-nums">{c.years}</div>
                  <h3 className="mt-1 font-semibold tracking-tight">
                    {c.role} <span className="font-normal text-muted-foreground">·</span> {c.org}
                  </h3>
                  {c.note && <p className="mt-2 leading-relaxed text-foreground/80">{c.note}</p>}
                </li>
              ))}
            </ol>

            {p.beyond && p.beyond.length > 0 && (
              <>
                <h2 className="mt-14 font-display text-3xl tracking-tight">Beyond the day job</h2>
                <ul className="mt-6 space-y-3">
                  {p.beyond.map(b => (
                    <li key={b} className="flex gap-3 leading-relaxed text-foreground/85">
                      <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" />
                      {b}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {writing.length > 0 && (
              <>
                <h2 className="mt-14 font-display text-3xl tracking-tight">Writing</h2>
                <ul className="mt-6 space-y-3">
                  {writing.map(post => (
                    <li key={post.slug}>
                      <Link href={`/blog/${post.slug}`} className="text-electric hover:underline">
                        {post.title} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {others.length > 0 && (
              <p className="mt-14 text-sm text-muted-foreground">
                Also advising:{" "}
                {others.map((o, i) => (
                  <span key={o.slug}>
                    {i > 0 && ", "}
                    <Link href={`/advisors/${o.slug}`} className="text-electric hover:underline">
                      {o.name}
                    </Link>
                  </span>
                ))}
                .{" "}
                <Link href="/advisors" className="text-electric hover:underline">
                  All advisors →
                </Link>
              </p>
            )}
          </div>
        </div>
      </section>

      <ContactFooter />
    </>
  );
}
