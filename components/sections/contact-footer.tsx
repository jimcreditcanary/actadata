import Link from "next/link";
import { Logo } from "@/components/logo";
import { LeadForm } from "@/components/lead-form";
import { Eyebrow } from "@/components/eyebrow";
import { PHONE_DISPLAY, PHONE_E164 } from "@/lib/seo";

/**
 * The band every page ends on: the ask, then the legal footer. Light since
 * Dec 2026 (Shaun: keep the light scale) - the opal layers the hero uses, with
 * the form on a white card so the inputs read against the shimmer.
 *
 * `hideHeading` drops the eyebrow + headline + lede, leaving just the form.
 * Used on /contact, where the PageHeader already carries the same headline -
 * without it the visitor reads the identical line twice.
 */
const footerLinks = [
  { href: "/advisory", label: "Coaching and advisory" },
  { href: "/blog", label: "Writing" },
  { href: "/advisors", label: "Advisors" },
  { href: "/compare", label: "Compare" },
  { href: "/glossary", label: "Glossary" },
  { href: "/facts", label: "In brief" },
  { href: "/faq", label: "FAQ" },
  { href: "/what-we-build#data-protection", label: "Data protection" },
  { href: "/privacy", label: "Privacy notice" },
];

export function ContactFooter({ hideHeading = false }: { hideHeading?: boolean }) {
  return (
    <div className="relative isolate overflow-hidden border-t border-ink/[0.06]">
      <div aria-hidden className="absolute inset-0 -z-10 opal opal-full" />
      <div aria-hidden className="absolute inset-0 -z-10 opal-play opal-full opacity-70" />
      <section id="contact" className="relative py-14 md:py-28">
        <div className="container">
          {hideHeading ? (
            <div className="mx-auto max-w-2xl rounded-2xl border border-ink/[0.08] bg-background/90 p-6 md:p-8 shadow-[0_24px_48px_-28px_rgb(124_58_237/0.4)]">
              <LeadForm />
            </div>
          ) : (
            <div className="grid gap-12 lg:grid-cols-[1fr_minmax(0,34rem)] lg:gap-16 items-start">
              <div>
                <Eyebrow accent className="mb-6">Let&apos;s talk</Eyebrow>
                <h2 className="font-display text-4xl md:text-5xl tracking-tight leading-[1.05]">
                  Bring one decision your data should be helping you make.
                </h2>
                <p className="mt-5 max-w-xl text-lg text-muted-foreground">
                  30 minutes, no deck. We&apos;ll tell you on the call whether we&apos;re the right
                  partner, and exactly what we&apos;d ship in the first 30 days.
                </p>
                <div className="mt-8 flex flex-col gap-2 text-base">
                  <a
                    href="mailto:info@actadata.co.uk"
                    className="self-start py-1 font-semibold text-foreground hover:text-electric transition-colors"
                  >
                    info@actadata.co.uk
                  </a>
                  <a
                    href={`tel:${PHONE_E164}`}
                    className="self-start py-1 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>
              <div className="rounded-2xl border border-ink/[0.08] bg-background/90 p-6 text-left md:p-8 shadow-[0_24px_48px_-28px_rgb(124_58_237/0.4)]">
                <LeadForm />
              </div>
            </div>
          )}
        </div>
      </section>

      <footer className="border-t border-ink/[0.08] bg-background/60 py-10">
        <div className="container flex flex-col md:flex-row items-start justify-between gap-6 text-sm text-muted-foreground">
          <div className="flex flex-col gap-3">
            <Logo id="footer-logo" />
            <div className="text-xs">Data and AI transformation: fast, open, and yours to keep.</div>
          </div>
          <div className="md:text-right space-y-1">
            <div className="text-foreground/80">Acta Data Ltd</div>
            <div className="text-xs">
              Registered in England &amp; Wales, company no. 14182372 · ICO reg. ZB502441.
            </div>
            <div className="text-xs">
              Based in Manchester. Registered office: Chester House, Lloyd Drive, Cheshire Oaks Business Park,
              Ellesmere Port, Cheshire CH65 9HQ.
            </div>
            {/* min-h-6 + px padding keeps each link at the 24x24 WCAG 2.2
                target size; as bare text-xs they were 16px tall. */}
            <nav aria-label="Footer" className="pt-2 flex flex-wrap gap-x-2 md:justify-end text-xs">
              {footerLinks.map(l => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="inline-flex min-h-6 items-center px-1.5 hover:text-foreground transition-colors"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
