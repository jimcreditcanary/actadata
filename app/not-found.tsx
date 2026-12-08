import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";

/**
 * The site's own 404.
 *
 * Without this file Next serves its default not-found page, which ships an
 * unlayered `@media (prefers-color-scheme: dark) { body { color: #fff } }` rule.
 * That beats our layered base styles, so on the light theme anyone whose OS is
 * in dark mode got white text on a white page. Having our own page removes the
 * default and its stylesheet entirely.
 */
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <PageHeader
      eyebrow="404"
      title="That page isn't here."
      accent="The rest of the site is."
      lede="The link may be old, or the page may have moved. These are the places most people are looking for."
    >
      <div className="flex flex-wrap gap-3">
        <Button asChild variant="electric" size="lg">
          <Link href="/">Home →</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/how-it-works">How it works</Link>
        </Button>
        <Button asChild variant="outline" size="lg">
          <Link href="/blog">Writing</Link>
        </Button>
      </div>
    </PageHeader>
  );
}
