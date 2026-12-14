// Next.js server instrumentation (project root, next to app/).
// `register` runs once per server instance; `onRequestError` receives errors Next
// catches itself (server components, route handlers, proxies). Server-side only:
// see sentry.server.config.ts for why there is no browser SDK.
import * as Sentry from "@sentry/nextjs";

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    await import("./sentry.server.config");
  }
  if (process.env.NEXT_RUNTIME === "edge") {
    await import("./sentry.edge.config");
  }
}

export const onRequestError = Sentry.captureRequestError;
