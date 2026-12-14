import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow } from "@/components/eyebrow";

export const metadata: Metadata = {
  title: "Privacy notice",
  description:
    "How Acta Data Ltd handles personal data: what this website collects, what happens when you use the contact form or email us, and your rights.",
  alternates: { canonical: "/privacy" },
};

/**
 * Facts stated here are verified against the site as built (8 Dec 2026):
 *   - Vercel Web Analytics (@vercel/analytics in app/layout.tsx) - cookieless,
 *     served from this domain; no other analytics, tag manager or trackers
 *   - no Set-Cookie headers in production responses
 *   - no third-party hosts requested by the page (fonts are self-hosted)
 *   - Sentry runs server-side only (instrumentation.ts): error reports go from
 *     our server to Sentry, never from the visitor's browser, and are scrubbed
 *     of emails, phone numbers, headers, cookies and request bodies first
 *   - the contact form (components/lead-form.tsx -> app/api/lead) takes name,
 *     job title, company, work email and mobile, all required, and sends two
 *     emails through Postmark: an alert to our inbox and a reply to the sender
 * If any of that changes, this notice must change with it.
 */
const LAST_UPDATED = "8 December 2026";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold tracking-tight text-foreground">{title}</h2>
      <div className="mt-3 space-y-3 text-muted-foreground leading-relaxed">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <div className="relative">
      <div className="container pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="mx-auto max-w-3xl">
          <Eyebrow className="mb-5">Legal</Eyebrow>
          <h1 className="font-display text-4xl md:text-5xl tracking-tight leading-[1.05]">
            Privacy notice
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            This notice explains what happens to personal data when you visit this website
            or get in touch with us. It is deliberately short, because we collect very
            little.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">Last updated {LAST_UPDATED}</p>

          <Section title="Who we are">
            <p>
              Acta Data Ltd is a private limited company registered in England &amp; Wales,
              company number 14182372, with its registered office at Chester House, Lloyd
              Drive, Cheshire Oaks Business Park, Ellesmere Port, Cheshire CH65 9HQ.
            </p>
            <p>
              We are the data controller for the personal data described here, and we are
              registered with the Information Commissioner&apos;s Office under reference{" "}
              <a
                href="https://ico.org.uk/ESDWebPages/Entry/ZB502441"
                className="text-electric hover:underline"
                rel="noopener noreferrer"
                target="_blank"
              >
                ZB502441
              </a>
              . You can reach us at{" "}
              <a href="mailto:info@actadata.co.uk" className="text-electric hover:underline">
                info@actadata.co.uk
              </a>
              .
            </p>
          </Section>

          <Section title="What this website collects">
            <p>
              This site sets no cookies and loads no third-party scripts, fonts or
              trackers. It does two things that involve data about you: it counts visits,
              and it has a contact form.
            </p>
            <p>
              <strong className="font-semibold text-foreground">Visit counts.</strong> We use
              Vercel Web Analytics to see which pages are read and how people arrive at
              them - the page, the referring site, and your broad location, browser,
              operating system and device type. It uses no cookies and does not store your
              IP address or follow you across other sites; visits are counted with an
              anonymous identifier that is discarded within a day. We only ever see
              totals, never an individual visitor. Our lawful basis is legitimate
              interests - knowing which pages are useful.
            </p>
            <p>
              <strong className="font-semibold text-foreground">The contact form.</strong> If
              you fill in the form, we receive the details you enter - your name, job
              title, company, work email and mobile number. They are sent by email to our
              inbox, and an automatic reply goes back to the address you gave, proposing
              times to talk. The form does not store anything in your browser, and nothing
              is sent until you press the button.
            </p>
            <p>
              There is no cookie banner because nothing here sets a cookie or reads one
              from your device.
            </p>
          </Section>

          <Section title="Server logs">
            <p>
              The site is hosted by Vercel Inc., which processes standard server logs on our
              behalf - including your IP address, the pages requested, and your browser
              user-agent. These are used only to deliver the site and to protect it from
              abuse, and we do not combine them with anything else or use them to build a
              profile of you.
            </p>
            <p>
              Our lawful basis is legitimate interests (keeping the site available and
              secure). Vercel acts as our processor under a data-processing agreement.
            </p>
            <p>
              When something on our server fails - for example the contact form cannot
              send - a report of the error goes to Sentry (Functional Software, Inc.) so
              we can fix it. It describes the fault and the page or endpoint involved.
              Before it leaves our server, email addresses, phone numbers, request
              bodies, headers and cookies are removed from it, and nothing is sent from
              your browser.
            </p>
          </Section>

          <Section title="Who else handles your data">
            <p>
              Three service providers act as our processors, each under a data-processing
              agreement: Vercel Inc. hosts the site and provides the visit counts,
              Postmark (ActiveCampaign, LLC) sends the emails the contact form triggers,
              keeping a copy of each message for a limited period as a delivery record,
              and Sentry (Functional Software, Inc.) receives reports of server errors with
              personal details removed. All three are based in the United States, so your
              data may be processed there;
              where it is, the transfer is covered by the safeguards in their
              data-processing terms. We do not share your data with anyone else.
            </p>
          </Section>

          <Section title="When you contact us">
            <p>
              If you use the contact form or email us, we will hold your details and
              whatever you send, so that we can reply and take the conversation forward.
              Our lawful basis is
              legitimate interests - responding to someone who has asked to speak to us - 
              and, once we are working together, performance of a contract.
            </p>
            <p>
              We keep enquiry correspondence for up to 24 months from our last exchange,
              then delete it. If an enquiry becomes a client engagement, we keep records for
              as long as we need them for that engagement and for six years afterwards to
              meet our legal and accounting obligations.
            </p>
            <p>
              We do not sell your data, and we do not add you to a marketing list on the
              strength of an enquiry.
            </p>
          </Section>

          <Section title="Client data we handle during engagements">
            <p>
              When we build data platforms for clients, that work is governed by the
              contract and data-processing terms agreed with that client, not by this
              notice. In those engagements we act as a processor on the client&apos;s
              instructions, and our default is to work with non-identifying data wherever the
              task allows it.
            </p>
          </Section>

          <Section title="Your rights">
            <p>
              You have the right to ask for a copy of the personal data we hold about you, to
              have it corrected or deleted, to object to or restrict how we use it, and to
              ask us to transfer it elsewhere. Email us and we will respond within one month.
            </p>
            <p>
              If you are unhappy with how we have handled your data you can complain to the
              Information Commissioner&apos;s Office at{" "}
              <a
                href="https://ico.org.uk"
                className="text-electric hover:underline"
                rel="noopener noreferrer"
                target="_blank"
              >
                ico.org.uk
              </a>
              , or by calling 0303 123 1113. We would rather you came to us first so we can
              put it right.
            </p>
          </Section>

          <Section title="Changes to this notice">
            <p>
              If we change how we handle personal data we will update this page and change
              the date at the top.
            </p>
          </Section>

          <div className="mt-14 pt-8 border-t border-ink/[0.06]">
            <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              ← Back to actadata.co.uk
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
