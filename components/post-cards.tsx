import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";
import { getSector } from "@/lib/sectors";
import { KIND_LABEL, formatDate, type Post } from "@/lib/posts";
import { PostGlyph } from "@/components/post-diagrams";

/**
 * One card for both kinds of post. A case study shows its client and headline
 * figures; an insight shows the date and reading time. Everything else - the
 * frame, the hover, the link target - is identical, because they are the same
 * kind of object as far as a reader is concerned.
 *
 * Renders nothing when the list is empty, so callers can drop it in
 * unconditionally rather than guarding at every call site.
 */
export function PostCards({
  posts,
  columns = 2,
  /** 2 on an index page where the cards are the page content, 3 inside a
      section that already has its own h2 above them. */
  headingLevel = 3,
  /** Show only the first N cards below lg - for home, where a third stacked card
      cost 330px on a phone and left an orphan on the 2-column tablet row. */
  narrowLimit,
  /** Art across the top of each card - the writing index and "keep reading".
      Off on home and the sector pages, where height is budgeted. */
  covers = false,
}: {
  posts: Post[];
  columns?: 2 | 3;
  headingLevel?: 2 | 3;
  narrowLimit?: number;
  covers?: boolean;
}) {
  if (posts.length === 0) return null;
  const Heading = headingLevel === 2 ? "h2" : "h3";

  return (
    <div className={`grid gap-5 ${columns === 3 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2"}`}>
      {posts.map((p, i) => {
        const sector = p.sector ? getSector(p.sector) : undefined;
        const isStudy = p.kind === "case-study";
        const display = narrowLimit !== undefined && i >= narrowLimit ? "hidden lg:flex" : "flex";
        return (
          <Link
            key={p.slug}
            href={`/blog/${p.slug}`}
            className={`group ${display} flex-col overflow-hidden rounded-2xl border border-ink/[0.08] bg-card/50 transition-colors hover:border-electric/30`}
          >
            {covers && <PostCover post={p} />}
            <div className="flex flex-1 flex-col p-6 md:p-7">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              <span className="text-electric">{KIND_LABEL[p.kind]}</span>
              {sector && <span>{sector.label}</span>}
              {isStudy && p.client && !covers && <span>{p.client}</span>}
            </div>

            <Heading className="mt-4 text-xl font-semibold tracking-tight leading-snug group-hover:text-electric transition-colors">
              {p.title}
            </Heading>
            <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">{p.excerpt}</p>

            {isStudy && p.stats && p.stats.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                {p.stats.slice(0, 3).map(s => (
                  <div key={s.label}>
                    <div className="font-display text-2xl tracking-tight text-electric">
                      {s.figure}
                    </div>
                    <div className="mt-0.5 text-xs text-muted-foreground">{s.label}</div>
                  </div>
                ))}
              </div>
            )}

            {/* A study published without figures (The Pipeline, Mojo CX, Ruler -
                Shaun's call) shows what we did instead, so its card is not a
                headline floating over an empty block. */}
            {isStudy && !(p.stats && p.stats.length > 0) && p.work && p.work.length > 0 && (
              <ul className="mt-5 space-y-2">
                {p.work.slice(0, 3).map(w => (
                  <li key={w} className="flex gap-2.5 text-sm text-foreground/80 leading-snug">
                    <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-electric" />
                    {w}
                  </li>
                ))}
              </ul>
            )}

            {/* mt-auto keeps this footer on the bottom edge so cards of different
                copy lengths still line up along the row. */}
            <div className="mt-auto pt-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <span className="text-sm text-foreground/80 group-hover:text-electric transition-colors">
                {isStudy ? "Read the detail →" : "Read →"}
              </span>
              <span>
                {formatDate(p.published)} · {p.readingMinutes} min read
              </span>
            </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

/**
 * The art across the top of a card, on the opal surface. An insight shows a
 * wordless glyph of its main diagram; a case study shows the client's name,
 * since the client is the point of a study.
 */
export function PostCover({ post, tall = false }: { post: Post; tall?: boolean }) {
  return (
    <div
      aria-hidden
      className={`relative isolate shrink-0 overflow-hidden border-ink/[0.06] ${tall ? "h-48 border-b md:h-full md:min-h-[18rem] md:border-b-0 md:border-r" : "h-36 md:h-40 border-b"}`}
    >
      <div className="absolute inset-0 -z-10 opal opal-full" />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 70% at 88% 10%, rgb(206 196 255 / .55), transparent 70%), radial-gradient(50% 60% at 6% 96%, rgb(192 244 226 / .40), transparent 70%)",
        }}
      />
      {post.art ? (
        <div className="absolute inset-0 px-6 py-3">
          <PostGlyph name={post.art} />
        </div>
      ) : (
        <div className="absolute inset-0 flex flex-col justify-between p-6 md:p-7">
          <svg viewBox="0 0 70 34" className={`${tall ? "h-12 md:h-16" : "h-7"} w-auto self-end`}>
            {Array.from({ length: 18 }, (_, k) => (
              <rect
                key={k}
                x={(k % 6) * 12}
                y={Math.floor(k / 6) * 12}
                width={8}
                height={8}
                rx={1.5}
                fill="#7C3AED"
                fillOpacity={0.15 + ((k * 7) % 5) * 0.12}
              />
            ))}
          </svg>
          <span
            className={`font-display tracking-tight leading-none text-ink/85 ${tall ? "text-4xl md:text-5xl" : "text-2xl md:text-[1.75rem]"}`}
          >
            {post.client ?? KIND_LABEL[post.kind]}
          </span>
        </div>
      )}
    </div>
  );
}

/** Section wrapper for use on the home and sector pages. */
export function PostSection({
  posts,
  heading = "Writing",
  title = "How we think about this.",
  cta,
  narrowLimit,
}: {
  posts: Post[];
  heading?: string;
  title?: string;
  cta?: { href: string; label: string };
  narrowLimit?: number;
}) {
  if (posts.length === 0) return null;

  return (
    <section className="relative py-16 md:py-20 border-t border-ink/[0.04]">
      <div className="container">
        <div className="max-w-3xl">
          <Eyebrow className="mb-5">{heading}</Eyebrow>
          <h2 className="font-display text-4xl md:text-5xl tracking-tight leading-[1.05]">
            {title}
          </h2>
        </div>
        <div className="mt-10">
          <PostCards posts={posts} columns={posts.length >= 3 ? 3 : 2} narrowLimit={narrowLimit} />
        </div>
        {cta && (
          <div className="mt-8">
            <Link href={cta.href} className="text-sm text-electric hover:underline">
              {cta.label}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
