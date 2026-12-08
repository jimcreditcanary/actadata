import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";
import { getPost } from "@/lib/posts";

/**
 * Why owners call us. The "AI transformation" promise in the hero is only
 * credible once this is said: the blocker is the data, not the AI.
 *
 * Each card is the short form of an argument the site makes at length, and
 * links to it. A card whose post has been removed does not render.
 */
const problems = [
  {
    slug: "your-data-team-is-a-folder",
    title: "Your data team is a folder",
    body: "Spreadsheets on a shared drive, each with its own version of revenue. Nobody trusts the numbers, so every meeting starts with an argument about them.",
    icon: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />,
  },
  {
    slug: "drowning-in-reconciliation",
    title: "Drowning in reconciliation",
    body: "Month end means days of matching systems by hand. By the time the pack is ready, the month it describes is long gone.",
    icon: (
      <>
        <path d="M4 4v6h6M20 20v-6h-6" />
        <path d="M20 10a8 8 0 0 0-14-4L4 10M4 14a8 8 0 0 0 14 4l2-4" />
      </>
    ),
  },
  {
    slug: "quality-data-before-agents",
    title: "AI pilots with nothing to stand on",
    body: "Chat tools pointed at messy data give confident wrong answers. Without governed definitions, AI just makes the confusion faster.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9 9h.01M15 9h.01M8 15h8" />
      </>
    ),
  },
];

export function HomeProblem() {
  const cards = problems.filter(p => getPost(p.slug));
  return (
    <section className="py-16 md:py-28">
      <div className="container">
        <div className="max-w-3xl">
          <Eyebrow accent className="mb-5">Why owners call us</Eyebrow>
          <h2 className="font-display text-4xl md:text-5xl tracking-tight leading-[1.05]">
            AI is only as good as{" "}
            <span className="text-electric">the data underneath it.</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Most businesses don&apos;t have an AI problem. They have a data problem: figures
            rebuilt by hand every month, no history, and no single version of what happened.
          </p>
        </div>
        <div className="mt-8 md:mt-12 grid gap-4 md:gap-5 md:grid-cols-3">
          {cards.map(p => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="group flex flex-col rounded-2xl border border-ink/[0.09] bg-background p-6 md:p-7transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-ink/[0.16] hover:shadow-[0_20px_40px_-20px_rgb(7_10_26/0.25)]"
            >
              <span aria-hidden className="hidden md:flex h-10 w-10 items-center justify-center rounded-lg border border-ink/[0.09] bg-surface-50">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {p.icon}
                </svg>
              </span>
              <h3 className="md:mt-5 text-xl font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{p.body}</p>
              <span className="mt-auto pt-4 md:pt-6 text-sm font-medium text-electric">
                Read the argument <span aria-hidden>→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
