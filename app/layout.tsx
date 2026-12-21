import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Archivo_Black } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { Nav } from "@/components/nav";
import { JsonLd } from "@/components/json-ld";
import { graph, organisation, website, service } from "@/lib/seo";

/** Google Tag Manager container. The GA4 tag itself is configured inside GTM. */
const GTM_ID = "GTM-TQD78P59";

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-archivo-black",
  display: "swap",
});

export const metadata: Metadata = {
  /* Interior pages set their own title; this template keeps the brand on the end
     of every one of them without each page repeating it. */
  title: {
    /* Kept under ~60 characters so it renders in full in the SERP rather than
       truncating - the fuller "Live in weeks, yours to keep." line lives in the OG
       and Twitter titles below, where length is not clipped. */
    default: "Data and AI transformation, yours to keep | Acta Data",
    template: "%s | Acta Data",
  },
  description:
    "Data and AI transformation for businesses without a data team: one trusted data layer in your own Google Cloud, a live view of the business, and agents.",
  metadataBase: new URL("https://www.actadata.co.uk"),
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: "Acta Data - Your data and AI transformation. Live in weeks, yours to keep.",
    description:
      "One trusted data layer in your own Google Cloud, one live view of the business, and agents working the exceptions. Then we hand it over.",
    url: "/",
    siteName: "Acta Data",
    locale: "en_GB",
    type: "website",
  },
  /* Explicitly ask for full snippets and large image previews. Without these,
     Google is free to truncate, and truncation is what stops a page being the
     answer rather than a link. */
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  authors: [{ name: "Acta Data Ltd", url: "https://www.actadata.co.uk" }],
  creator: "Acta Data Ltd",
  publisher: "Acta Data Ltd",
  category: "Data and AI consultancy",
  twitter: {
    card: "summary_large_image",
    title: "Acta Data - Your data and AI transformation. Live in weeks, yours to keep.",
    description:
      "One trusted data layer in your own Google Cloud, one live view of the business, and agents working the exceptions. Then we hand it over.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-GB"
      className={`${GeistSans.variable} ${GeistMono.variable} ${archivoBlack.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh bg-background font-sans">
        {/* Google Tag Manager noscript fallback — must sit immediately after the
            opening <body>. */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        {/* Google Tag Manager — dataLayer init then the async container loader.
            afterInteractive keeps it off the critical path; the GA4 tag lives in
            the GTM container, not here. */}
        <Script id="gtm-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        <Script
          id="gtm-loader"
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        />
        {/* Who we are, what the site is, and what we sell - on every page, so no
            crawler has to find the right one to learn it. */}
        <JsonLd data={graph(organisation, website, service)} />
        <Nav />
        <main>{children}</main>
        {/* Vercel Web Analytics - privacy-friendly, cookieless page + event
            analytics. Only sends data on Vercel; a no-op in local dev. Enable
            Web Analytics for the project in the Vercel dashboard to collect. */}
        <Analytics />
      </body>
    </html>
  );
}
