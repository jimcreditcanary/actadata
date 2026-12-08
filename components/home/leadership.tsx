import { Eyebrow } from "@/components/eyebrow";

/**
 * Every seat at the table. An AI transformation is sold to a leadership team,
 * not to IT, and each person in it arrives with a different question. These
 * are those questions - framing, not claims - and the point is that one layer
 * answers all of them from the same numbers.
 */
const seats = [
  { role: "Owner / CEO", q: "Where are we really making money?" },
  { role: "Finance", q: "Can month end take minutes instead of days?" },
  { role: "Operations", q: "What needs doing next, and who's on it?" },
  { role: "Risk and compliance", q: "Can we evidence customer outcomes every month, not once a year?" },
  { role: "Commercial", q: "Which customers and products are worth more effort?" },
  { role: "Board", q: "Can we trust the numbers in front of us?" },
];

export function HomeLeadership() {
  return (
    <section className="py-16 md:py-28 bg-surface-50 border-y border-ink/[0.06]">
      <div className="container">
        <div className="max-w-3xl">
          <Eyebrow accent className="mb-5">Every seat at the table</Eyebrow>
          <h2 className="font-display text-4xl md:text-5xl tracking-tight leading-[1.05]">
            Built for operators and owners,{" "}
            <span className="text-electric">not just IT.</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            We work with the whole leadership team, so each person&apos;s question is answered
            from the same numbers.
          </p>
        </div>
        <div className="mt-8 md:mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Four seats on a phone, all six from sm: the point is made by the
              spread of roles, not by the count. */}
          {seats.map((s, i) => (
            <figure
              key={s.role}
              className={`${i >= 4 ? "hidden sm:block" : ""} rounded-2xl border border-ink/[0.09] bg-background p-5 md:p-6`}
            >
              <figcaption className="font-mono text-xs text-electric">{s.role}</figcaption>
              <blockquote className="mt-3 text-lg font-semibold leading-snug tracking-tight">
                &ldquo;{s.q}&rdquo;
              </blockquote>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
