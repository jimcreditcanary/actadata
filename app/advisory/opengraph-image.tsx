import { ImageResponse } from "next/og";
import { OgCard, OG_SIZE, ogFonts } from "@/components/og-card";
import { advisoryDayRateLabel } from "@/lib/economics";
import { advisoryDisciplines } from "@/components/sections/advisory";

/**
 * Share card for /advisory - the landing page most likely to be posted as a
 * link, so the card carries the offer and the price on its own. The rate comes
 * from lib/economics.ts and the chips from the shared discipline list.
 */
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = `Acta Data coaching and advisory - borrow the judgement, ${advisoryDayRateLabel} a day, flat. Paired with the advisor whose background fits the problem.`;

export default function Image() {
  return new ImageResponse(
    (
      <OgCard
        kicker="Coaching and advisory"
        lines={["Borrow the judgement.", `${advisoryDayRateLabel} a day, flat.`]}
        titleSize={72}
        sub="Tell us the problem and we pair you with the advisor whose background fits it."
        chips={advisoryDisciplines.map(d => d.t)}
        /* The chips are peers (advisor disciplines), so none is the promise. */
        accentLastChip={false}
      />
    ),
    { ...size, fonts: ogFonts() }
  );
}
