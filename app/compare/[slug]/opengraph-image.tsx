import { ImageResponse } from "next/og";
import { OgCard, OG_SIZE, ogFonts, splitHeadline } from "@/components/og-card";
import { comparisons, getComparison } from "@/lib/comparisons";

/** Per-comparison share cards, from the same data as the page. */
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Acta Data - data and AI options, compared";

export function generateStaticParams() {
  return comparisons.map(c => ({ slug: c.slug }));
}

export default async function CompareOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getComparison(slug) ?? comparisons[0];
  const titleSize = c.title.length > 46 ? 58 : c.title.length > 30 ? 68 : 82;

  return new ImageResponse(
    (
      <OgCard
        kicker="Compare"
        lines={splitHeadline(c.title)}
        titleSize={titleSize}
        sub={c.description}
        chips={c.options.map(o => o.name)}
        accentLastChip={false}
      />
    ),
    { ...size, fonts: ogFonts() }
  );
}
