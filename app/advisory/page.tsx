import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/eyebrow";
import { ContactFooter } from "@/components/sections/contact-footer";
import {
  advisoryDisciplines,
  AdvisorySteps,
  AdvisoryUses,
} from "@/components/sections/advisory";
import { advisoryDayRateLabel, discoveryOneOffK, discoveryCreditNote } from "@/lib/economics";
import { getPost } from "@/lib/posts";
import { people } from "@/lib/people";

export const metadata: Metadata = {
  title: `Data and AI advisors and fractional leadership, from ${advisoryDayRateLabel} a day`,
  description: `Data and AI coaching and advisory by the day. Tell us the problem and we pair you with the advisor whose background fits it - data and AI, technology, operations, marketing or product - as advisory days or fractional leadership. From ${advisoryDayRateLabel} a day, depending on the advisor and the role.`,
  alternates: { canonical: "/advisory" },
};

/**
 * The landing page for coaching and advisory (Dec 2026) - a URL to put in a
 * post, an email or an ad. Not in the top nav (the 8-link ceiling); reached
 * from the home strip, the /pricing section, the footer and the sitemap.
 *
 * Order: the offer and the price; who you get; how it works and what people
 * book it for; then advisory against a build, so a reader whose problem is
 * bigger than a few days can see the next step without leaving the page.
 *
 * All content comes from components/sections/advisory.tsx and the rate from
 * lib/economics.ts, shared with /pricing and home.
 */
const PROOF_SLUGS = ["mojo-cx-advisory-and-consultancy-build", "the-pipeline-manual-to-autonomous"];

export default function AdvisoryPage() {
  const proof = PROOF_SLUGS.map(getPost).filter(
    (p): p is NonNullable<ReturnType<typeof getPost>> => !!p?.quote?.text
  );
  return (
    <>
      <Breadcrumbs trail={[{ name: "Coaching and advisory", path: "/advisory" }]} />
      <PageHeader
        eyebrow="Coaching and advisory"
        title="Borrow the judgement."
        accent={`From ${advisoryDayRateLabel} a day.`}
        lede="Not every problem needs a build. Sometimes the work is yours to do and you want someone in the room who has done it before. Tell us what you are facing and we pair you with the advisor whose background fits it, priced by the day according to the advisor and the role."
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="electric" size="lg">
            <a href="#contact">Book an advisor →</a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/pricing">See all pricing</Link>
          </Button>
        </div>
      </PageHeader>

      {/* Who you get. */}
      <section className="relative py-16 md:py-20">
        <div className="container">
          <div className="max-w-3xl">
            <Eyebrow className="mb-5">The advisors</Eyebrow>
            <h2 className="font-display text-4xl md:text-5xl tracking-tight leading-[1.05]">
              Matched to the problem.
              <span className="block text-electric">Not a generalist.</span>
            </h2>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              Our advisors are data and AI people who have held C-suite seats, so whoever you
              are paired with has owned the number from your side of the table, not just
              reported on it.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {advisoryDisciplines.map(d => (
              <div
                key={d.t}
                className="rounded-2xl border border-ink/[0.09] bg-background p-6 shadow-[0_16px_36px_-24px_rgb(7_10_26/0.12)]"
              >
                <div className="text-[11px] uppercase tracking-[0.18em] text-electric">{d.t}</div>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{d.d}</p>
              </div>
            ))}
          </div>

          {/* The named advisors - an assistant recommends people, not disciplines. */}
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {people.map(p => (
              <Link
                key={p.slug}
                href={`/advisors/${p.slug}`}
                className="group rounded-2xl border border-ink/[0.09] bg-background p-6 transition-colors hover:border-electric/40"
              >
                <div className="font-semibold tracking-tight group-hover:text-electric">{p.name}</div>
                <div className="mt-1 text-sm text-muted-foreground">{p.headline}</div>
                <span className="mt-3 inline-block text-sm font-medium text-electric">Profile →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works, on the opal panel. */}
      <section className="relative pb-16 md:pb-20">
        <div className="container">
          <div className="relative isolate overflow-hidden rounded-2xl border border-ink/[0.08] p-7 md:p-10 shadow-[0_16px_36px_-24px_rgb(7_10_26/0.12)]">
            <div aria-hidden className="absolute inset-0 -z-10 opal opal-full" />
            <div aria-hidden className="absolute inset-0 -z-10 opal-play opal-full" />
            <div aria-hidden className="absolute inset-0 -z-10 opal-sheen opal-full" />
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
              <div>
                <Eyebrow accent className="mb-5">How it works</Eyebrow>
                <h2 className="font-display text-3xl md:text-4xl tracking-tight leading-[1.08]">
                  Three steps, by the day.
                </h2>
                <h3 className="mt-8 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  What people book us for
                </h3>
                <div className="mt-4">
                  <AdvisoryUses />
                </div>
              </div>
              <AdvisorySteps />
            </div>
          </div>
        </div>
      </section>

      {/* What clients say - both quotes in full, read from the case studies in
          lib/posts.ts so the page and the studies can never quote differently.
          Mojo CX first: it is the advisory engagement. */}
      {proof.length > 0 && (
        <section className="relative pb-16 md:pb-20">
          <div className="container">
            <div className="max-w-3xl">
              <Eyebrow className="mb-5">What clients say</Eyebrow>
              <h2 className="font-display text-4xl md:text-5xl tracking-tight leading-[1.05]">
                Strategy, and the detail.
                <span className="block text-electric">In the same person.</span>
              </h2>
            </div>
            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              {proof.map(p => (
                <figure
                  key={p.slug}
                  className="flex flex-col rounded-2xl border border-ink/[0.09] bg-background p-7 md:p-8 shadow-[0_16px_36px_-24px_rgb(7_10_26/0.12)]"
                >
                  <span aria-hidden className="font-display text-5xl leading-none text-electric">
                    &ldquo;
                  </span>
                  <blockquote className="mt-2 mb-6 text-foreground/90 leading-relaxed">
                    {p.quote!.text}
                  </blockquote>
                  <figcaption className="mt-auto pt-6 flex flex-wrap items-end justify-between gap-3 border-t border-ink/[0.06]">
                    <span>
                      <span className="block font-semibold">{p.quote!.name}</span>
                      <span className="block text-sm text-muted-foreground">{p.quote!.role}</span>
                    </span>
                    <Link
                      href={`/blog/${p.slug}`}
                      className="text-sm font-medium text-electric hover:underline"
                    >
                      Read the {p.client} story →
                    </Link>
                  </figcaption>
                </figure>
              ))}
            </div>
            {/* Advisory work with no quote to show - linked, never paraphrased into one. */}
            <p className="mt-6 text-sm text-muted-foreground">
              Also as fractional leadership:{" "}
              <Link href="/blog/ruler-analytics-fractional-cdo" className="font-medium text-electric hover:underline">
                Ruler Analytics, fractional CDO - a Smart grant won, then MMM and data-driven attribution →
              </Link>
            </p>
          </div>
        </section>
      )}

      {/* Advisory against a build - the breakout alongside the pricing. */}
      <section className="relative py-16 md:py-20 border-t border-ink/[0.04]">
        <div className="container">
          <div className="max-w-3xl">
            <Eyebrow className="mb-5">Advisory or a build?</Eyebrow>
            <h2 className="font-display text-4xl md:text-5xl tracking-tight leading-[1.05]">
              You do the work,
              <span className="block text-electric">or we do it for you.</span>
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-electric/30 bg-electric/[0.05] p-7 md:p-8">
              <div className="text-[11px] uppercase tracking-[0.18em] text-electric">
                Coaching and advisory
              </div>
              <div className="mt-3 font-display text-3xl tracking-tight">
                <span className="font-sans text-base font-normal text-muted-foreground">from</span>{" "}
                {advisoryDayRateLabel}{" "}
                <span className="font-sans text-base font-normal text-muted-foreground">a day</span>
              </div>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Your team does the work; we bring the judgement. Right when you have the people
                and need someone who has done it before in the room.
              </p>
            </div>
            <div className="rounded-2xl border border-ink/[0.09] bg-background p-7 md:p-8">
              <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                A build
              </div>
              <div className="mt-3 font-display text-3xl tracking-tight">
                From £{discoveryOneOffK}k{" "}
                <span className="font-sans text-base font-normal text-muted-foreground">
                  to start
                </span>
              </div>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                We do the work and hand you everything we build. It starts with Discovery, the map
                and the plan. {discoveryCreditNote}.
              </p>
              <Link
                href="/pricing"
                className="mt-5 inline-block text-sm font-medium text-electric hover:underline"
              >
                See the build tiers →
              </Link>
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-2 text-sm sm:flex-row sm:flex-wrap sm:gap-x-6">
            <Link href="/compare/advisory-vs-build" className="font-medium text-electric hover:underline">
              Advisory or a build, compared →
            </Link>
            <Link href="/compare/fractional-cdo-vs-full-time-hire" className="font-medium text-electric hover:underline">
              Fractional CDO or a full-time hire? →
            </Link>
          </div>
        </div>
      </section>

      <ContactFooter />
    </>
  );
}
