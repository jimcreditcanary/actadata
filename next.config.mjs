import { withSentryConfig } from "@sentry/nextjs/config";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // Inline the site's single Tailwind stylesheet as a <style> tag instead of a
    // render-blocking <link rel="stylesheet">. PSI flagged that link as the
    // render-blocking request (~130 ms est.) and the head of the network
    // dependency chain. Trade-off: the CSS is sent with every HTML response
    // rather than cached once, which is fine at this stylesheet's size.
    inlineCss: true,
  },
  async redirects() {
    return [
      {
        // /data-protection was briefly its own route before the content was folded
        // into /what-we-build as a section. It shipped, so it was crawlable and in
        // the sitemap — a 301 costs nothing and keeps any link or index entry alive.
        source: "/data-protection",
        destination: "/what-we-build#data-protection",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        // Strengthen HSTS across every response. `includeSubDomains` + `preload`
        // is what qualifies the domain for the browser preload list; once it is
        // submitted at https://hstspreload.org, browsers go straight to HTTPS and
        // the http→https hop in the redirect chain disappears, leaving the single
        // apex→www redirect Vercel manages.
        //
        // Caveat this deliberately commits to: every current and future subdomain
        // of actadata.co.uk must be served over valid HTTPS, and preload is slow
        // to reverse. That is fine for a site that is HTTPS-only today.
        source: "/(.*)",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};
// Source maps are uploaded only from production builds that have SENTRY_AUTH_TOKEN,
// so stack traces in Sentry point at source lines. Previews and local builds skip it.
const canUpload = process.env.VERCEL_ENV === "production" && Boolean(process.env.SENTRY_AUTH_TOKEN);

export default withSentryConfig(nextConfig, {
  // org, project and authToken come from SENTRY_ORG, SENTRY_PROJECT and SENTRY_AUTH_TOKEN.
  silent: !canUpload,
  telemetry: false,
  sourcemaps: { disable: !canUpload },
  widenClientFileUpload: canUpload,
});
