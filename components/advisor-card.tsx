import Link from "next/link";
import Image from "next/image";
import type { Person } from "@/lib/people";

/**
 * One advisor as a linked card: portrait (or an initials monogram on opal until
 * headshots exist), name, headline, short bio. Used on /advisors and /about, so
 * the two never drift. `as` sets the name's heading level for the page outline.
 */
export function AdvisorCard({
  p,
  as: H = "h2",
  stacked = false,
}: {
  p: Person;
  as?: "h2" | "h3";
  /** Portrait above the text at every width - for three-across grids. */
  stacked?: boolean;
}) {
  return (
    <Link
      href={`/advisors/${p.slug}`}
      className={`group flex flex-col gap-5 rounded-2xl ${stacked ? "sm:flex-row lg:flex-col" : "sm:flex-row"} border border-ink/[0.09] bg-background p-6 transition-colors hover:border-electric/40 md:p-8`}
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
        <H className="font-display text-2xl tracking-tight group-hover:text-electric transition-colors">
          {p.name}
        </H>
        <div className="mt-1 text-sm font-medium text-foreground/80">{p.headline}</div>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.bio}</p>
        <span className="mt-4 inline-block text-sm font-medium text-electric">Full profile →</span>
      </div>
    </Link>
  );
}
