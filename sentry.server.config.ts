// Sentry, Node.js runtime only: route handlers (the lead form, llms.txt, OG images)
// and page rendering. Loaded by instrumentation.ts. A no-op without SENTRY_DSN.
//
// Server-side on purpose. The privacy notice promises that the page loads no
// third-party scripts and requests no third-party hosts, so there is no browser
// SDK here. Error reports are scrubbed of emails, phone numbers, headers, cookies
// and request bodies before they are sent.
import * as Sentry from "@sentry/nextjs";
import { scrubEvent } from "@/lib/sentry-scrub";

const dsn = process.env.SENTRY_DSN;

if (dsn) {
  Sentry.init({
    dsn,
    environment: process.env.VERCEL_ENV ?? "development",
    sampleRate: 1.0,
    // Errors only. This is a marketing site; performance tracing adds nothing here.
    tracesSampleRate: 0,
    beforeSend: (event) => scrubEvent(event),
  });
}
