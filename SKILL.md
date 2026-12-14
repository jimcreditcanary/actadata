---
name: acta-data-website
description: |
  Use this skill for ANY work on the Acta Data marketing website — building new pages, fixing existing pages, tweaking layout/design, updating copy, or deploying changes. Trigger whenever the user mentions "Acta Data", "actadata", "the Acta site", "the data consultancy site", or any page/component name that's part of this site (page.tsx, hero, summary page demo, etc.). Also trigger when the user pastes a Vercel preview URL for the actadata project, references the GitHub repo jimcreditcanary/actadata, or mentions "Acta Data Ltd" or the trading-pack/Summary Page concept. This skill contains the repo details, design system, standing rules, and a handoff log so Claude can pick up exactly where the last session left off.
---

# Acta Data Website

You're working on the Acta Data Ltd marketing website — a consultancy proposition site aimed at C-suite buyers (CEO / COO / CFO / CDO) at consumer businesses. Acta builds the entire data function: integrations, cloud warehouse, ETL, metric trees, board-grade reporting, and LLM readiness.

**Brand position:** confident challenger, anti-bloated-internal-team, immediate start, high-potency outputs. Premium but direct — Bloomberg terminal meets boutique strategy firm.

This skill contains everything you need to clone, edit, build, and deploy without the user having to re-explain context each time.

## First Steps — Every Session

1. **Read the handoff log** at the bottom of this file. It tells you what was last worked on, what's done, and what's outstanding.
2. **Clone the repo** (see connection details below).
3. **`npm install`** then make changes.
4. **`npm run build`** locally to catch TS/import errors before pushing.
5. **Commit and push** when the work is done.
6. **Update the handoff log** at the bottom of this file before finishing.

## Connection Details

- **Live site:** Vercel auto-deploys on push to `main`. Ask Jim for the current preview URL if needed.
- **GitHub:** https://github.com/jimcreditcanary/actadata
- **Clone with auth:**
  ```
  git clone https://jimcreditcanary:<GH_TOKEN>@github.com/jimcreditcanary/actadata.git
  ```
- **Push with auth:**
  ```
  git push https://jimcreditcanary:<GH_TOKEN>@github.com/jimcreditcanary/actadata.git main
  ```
- **Auth token:** the real PAT is not committed (GitHub secret scanning blocks it). It's stored in the user's `acta-data-website-SKILL.md` on `~/Desktop/acta/` and in the installed skill at `~/.claude/skills/acta-data-website/SKILL.md`. Replace `<GH_TOKEN>` in commands above with that value.
- **Legal entity:** the registered company is **Braemar Brook & New Limited**, trading as **ActaData**. Footer copyright must read `© YYYY Braemar Brook & New Limited T/A ActaData. All rights reserved.` Brand-facing copy elsewhere uses "Acta Data" / "Acta".
- **Git config:** `user.email "jim@creditcanary.co.uk"` / `user.name "Jim"`
- **Source brand assets** (legacy logos, founder photos) live in `~/Desktop/acta` and in the repo's `legacy/` folder.

## Tech Stack

- **Framework:** Next.js 14 (App Router) with TypeScript
- **UI:** shadcn/ui primitives (inlined under `components/ui/`)
- **Styling:** Tailwind CSS with custom navy + electric-blue palette (`tailwind.config.ts`)
- **Charts:** Recharts (used in the Summary Page demo)
- **Fonts:** Geist Sans + Geist Mono via `geist` package
- **Icons:** lucide-react
- **Build/deploy:** Vercel auto-detects Next.js. No special config needed.

## Project Layout

```
app/
  layout.tsx        — root layout, fonts, nav
  page.tsx          — composes all sections in order
  globals.css       — Tailwind base + design tokens
components/
  ui/               — shadcn primitives (button, card, badge, tabs, table)
  sections/         — one file per landing-page section
  nav.tsx, logo.tsx — chrome
lib/utils.ts        — cn() helper
tailwind.config.ts  — design tokens (navy, electric)
legacy/             — old static-HTML version, kept for reference
```

## Page Section Order (always)

1.  `Hero`              — headline + CTA + trust strip
2.  `LogoStrip`         — auto-marquee of past-client logos (placeholders until real SVGs land)
3.  `Problem`           — internal team cost vs Acta
4.  `WhatWeBuild`       — six capability tiles
5.  `SummaryPageDemo`   — **the centrepiece** — tabbed dashboard mock
6.  `Quote`             — single big pullout testimonial (one only — never more than one)
7.  `EngagementModels`  — six engagement cards
8.  `Verticals`         — Retail / Credit / Legal / Services tabs
9.  `WhyActa`           — four reasons
10. `PricingAnchor`     — £120k vs £350k+
11. `ContactFooter`     — CTA + footer

## Standing Design Rules

These apply to **every section** added. Don't deviate without explicit instruction.

### Colour palette

Defined in `tailwind.config.ts` and `app/globals.css`. Use these — no new accents.

```
navy DEFAULT   #070A1A   — page background (slight purple-warm shift)
navy 50        #0C1428   — card surface
navy 100       #121C36   — elevated surface
navy 200/300/400        — borders, hover states
electric DEFAULT #A855F7 — PRIMARY brand accent (violet). Class name `electric` is legacy — colour is now PURPLE, not blue.
electric dim   #7C3AED   — deep violet
electric glow  #C084FC   — light violet, used on hover and glow effects
sky DEFAULT    #A78BFA   — SECONDARY accent (lavender). Class name `sky` is legacy — colour is now PURPLE, not blue. Pairs with electric for gradients.
sky soft       #C4B5FD
```

> **Brand colour pivot (2026-04):** the palette moved from a blue duo (cyan + sky-blue) to a purple duo (violet + lavender). Tailwind class names `electric` and `sky` were retained for backwards compatibility — too many components reference them — but they now point at purple values. Hardcoded hex codes anywhere in the codebase MUST use `#A855F7` / `#7C3AED` / `#C084FC` / `#A78BFA` / `#C4B5FD`. Do not introduce blue accents (`#3DDBFF`, `#7AA8FF`, etc.). Do not introduce magenta — that brand was retired earlier.

White is `text-foreground` (`#E6EEF8` via HSL). Muted text is `text-muted-foreground`.

### Typography

- **Display headings** (Hero H1, all section H2s): **Archivo Black** via `font-display` class. Loaded as a Google Font through `next/font/google` in `app/layout.tsx`. Single weight (400 — the face is intrinsically heavy). This was chosen specifically to mirror the chunky geometric letterforms of the ACTA DATA wordmark / SVG logo. **No italic** — Archivo Black has no italic style. Accent phrases in headings use `<span className="text-electric">…</span>` for a colour highlight (no `italic` class).
- **Sans body / sub-headings**: Geist Sans for everything else — paragraphs, H3s, KPI labels, badges, buttons.
- **Numerics**: `tabular-nums` on all stat tiles and KPIs.
- Standard H1 class string (Hero only): `font-display max-w-5xl text-5xl md:text-7xl lg:text-[88px] tracking-tight leading-[1.04]`.
- Standard H2 class string (use this exact combo): `font-display text-4xl md:text-5xl tracking-tight leading-[1.05]`.
- H3: `text-lg font-semibold tracking-tight` (still Geist).
- Eyebrow pattern: `Badge` (`muted` or `electric`) above each H2.

### Layout

- All sections use `<section className="container py-24 md:py-32 ...">`.
- Section dividers: `border-t border-white/[0.04]` between sections.
- Cards: use `Card` from `components/ui/card.tsx`. Padding `p-5` or `p-6`.
- Featured card pattern: `border-electric/30 bg-gradient-to-b from-electric/[0.06] to-transparent` and apply `glow-ring` utility.
- Buttons: prefer `variant="electric"` for primary CTAs, `variant="outline"` for secondary.
- Always render a `Badge` eyebrow above section H2s.
- Background atmospherics — use sparingly: `bg-terminal-grid`, `bg-grid-fade`, `bg-scan` are defined as utilities for that "trading terminal" feel.

### Navigation

`components/nav.tsx` is a **client component**. From page load, the header bar (`bg-navy/70` + `backdrop-blur` + bottom border), the **logo** (left), and the **CTA buttons** "Talk to us" + "Book a call →" (right) are all ALWAYS visible. The only element that changes on scroll is the **centered link list** (Why now / What we build / The Summary Page / Engagements / Verticals) — it's hidden on load and fades + slides in once `window.scrollY > window.innerHeight * 0.7` (i.e. past the hero). Rationale: keep the hero text clean of nav-link clutter, but never hide the brand or remove the user's path to a CTA. Do not hide the logo or the CTAs on scroll. Do not change the threshold without a reason.

### Logo

The `Logo` component (`components/logo.tsx`) renders the official ACTA/DATA wordmark as **inlined SVG** — path data byte-identical to the uploaded `actalogo.svg` (also stored at `/public/logo.svg` for OG cards / external use). Eight letterform paths, white at `fillOpacity="0.5"`. **Never edit the path "d" strings or fill values** — Jim cares about pixel fidelity here. **Never re-introduce magenta** — that brand was retired. The favicon (`/public/favicon.ico` + `favicon.svg`) is built from the same `A` letterform path, electric-blue on a navy rounded square.

### Voice and copy rules

- Audience: **C-suite at consumer businesses** (CEO / COO / CFO / CDO). Lead with commercial outcomes, decisions, ROI — not engineering specs.
- Tone: punchy, confident, commercial. Management consultancy meets modern SaaS. No jargon.
- Headline pattern Jim likes: "Your entire data function. Built, handed over, done." / "Stop hiring. Start knowing."
- The four engagement-model labels are fixed: **Build & Hand Over**, **Build & Manage**, **Build & Embed**, **Fractional Data Team**, **Audit & Rescue**, **AI Readiness Sprint**. Build & Hand Over is featured.
- Six capabilities are fixed and in order: Integrations & Data Sources → Cloud Warehouse & ETL → Business Mapping & Metric Trees → Core Reporting Suite → **The Summary Page (hero output)** → LLM Readiness.
- Verticals are fixed and in order: Retail → Consumer Credit → Legal → Consumer Services.
- The flagship pricing is **12 months × £10k = £120k**, contrasted against ~£350k+ for an internal team.
- Logo strip: only past-client logos (or anonymised stand-ins) sit there. Never invented brand names. Strip is auto-marquee with a soft mask on each edge. Copy must read "Senior team experience across…" until ActaData itself has shipped engagements.
- Quote section: at most ONE quote on the homepage. Use real attribution (name, title, company). If no real quote yet, the section ships with placeholder copy clearly labelled in code as `Placeholder` — never publish placeholder copy as real attribution.
- Avoid: "synergy", "leverage", "unlock", "transformation journey", "data-driven" (overused).

### The Summary Page demo

This is the single most important visual on the site. Standing rules:

- Lives in `components/sections/summary-page-demo.tsx` and is a **client component** (Recharts needs the DOM).
- Tabs follow the verticals order: Retail / Consumer Credit / Legal / Consumer Services.
- Each tab shows: a header strip ("Trading Pack vN, last refresh"), 6 KPI tiles (each with label, big number, period delta, sparkline), then one main `AreaChart` with current vs prior series.
- Number formatting uses `tabular-nums`.
- Mock data is generated inline with deterministic seed functions — keep it deterministic so the page is SSR-safe.
- Demo data caveat sits below the dashboard: "Demo data shown. Live versions are wired straight to your warehouse."
- For metrics where lower-is-better (return rate, churn, CAC payback, etc.), invert the colour signal — list those metric names in `goodWhenDown` inside the file.

### Footer

Single thin row: `Logo` left, copyright + positioning line right. Border-top.

## Updating the Handoff Log

At the end of every session, **append** a new entry below. Format:

```
### YYYY-MM-DD — [what was worked on]
**Done:** [bullet list of completed items]
**Outstanding:** [bullet list of what's left / next steps]
```

---

## Handoff Log

### 2026-04-26 — Initial vanilla-HTML site
**Done:**
- Single-file `index.html` / `actadata-proposition.html` landing page in magenta brand.
- Repo + Vercel project initialised. Skill written.

**Outstanding (now mostly superseded by the Next.js rebuild below):**
- Vercel preview URL not yet captured here.

### 2026-04-27 — Full Next.js + shadcn rebuild (brand pivot to navy/electric)
**Done:**
- **Brand fully pivoted** from magenta "Data made human" to deep navy + electric blue, dark-mode default. Magenta retired.
- **Repo restructured** as a Next.js 14 App Router project with TypeScript, Tailwind, shadcn primitives (Button, Card, Badge, Tabs, Table), Recharts, Geist font.
- Old static HTML moved to `legacy/` (kept for reference).
- All nine sections built per the brief: `Hero`, `Problem`, `WhatWeBuild`, `SummaryPageDemo`, `EngagementModels`, `Verticals`, `WhyActa`, `PricingAnchor`, `ContactFooter`.
- **Summary Page demo** (`summary-page-demo.tsx`) — tabbed by vertical, 6 KPI tiles per tab with sparklines, Recharts area-chart bottom, deterministic mock data.
- `npm run build` passes cleanly (verified before push). Vercel will redeploy on push to `main`.
- This skill rewritten for the new stack. Magenta-era rules deleted.

**Outstanding:**
- Confirm Vercel preview URL with Jim and add to "Connection Details".
- Wire `mailto:hello@actadata.io` to the actual contact inbox once confirmed.
- "Schedule via calendar" CTA still points to `#` — needs real Cal.com/Calendly link.
- No favicon yet (`app/icon.tsx` or `public/favicon.ico` not added).
- No analytics — decide between Vercel Web Analytics (one-line drop-in) or Plausible.
- No `/insights` or `/case-studies` routes yet — single-page site for now.
- The Activity Schema concept is mentioned (Why Acta + What We Build); a deeper page on it might be worth building once Jim has the explainer copy.
- KPI mock data is plausible but generic — could be tuned per real client conversation.

### 2026-04-27 — Patch: Next.js bump, real logo, favicon, legal entity wired in
**Done:**
- Bumped Next.js `14.2.15 → 14.2.35` to clear the security advisory in the Vercel deploy log.
- Replaced the placeholder logo with the uploaded `actalogo.svg`. After a render bug on Vercel where `<img src="/logo.svg">` rendered as alt text, switched to **inlined SVG** in `components/logo.tsx` — paths byte-identical to the source, `fillOpacity="0.5"` preserved.
- Built `/favicon.ico` (multi-res 16/32/48) + `/favicon.svg` from the `A` path of the uploaded logo, electric-blue on navy. Wired into `app/layout.tsx` via `metadata.icons`.
- Updated legal entity references: footer copyright now reads "© YYYY Braemar Brook & New Limited T/A ActaData. All rights reserved." Removed legal entity from the hero badge (now just "Data & AI consultancy").
- Build verified clean before each push.

**Outstanding:**
- Vercel preview URL still not captured here.
- Calendar CTA still `#`.
- No analytics yet.

### 2026-04-27 — Scytale-flavoured polish: nav-after-hero, logo strip, pullout quote, palette tweak
**Done:**
- Reviewed scytale.ai's site (Montserrat type, indigo/sky-blue accents, deep purple-tinted dark surface) and lifted three things that fit ActaData's brief without diluting brand: secondary `sky` accent (`#7AA8FF`), slight purple-warmth on the navy surface, and the auto-marquee logo strip pattern.
- Added `components/sections/logo-strip.tsx` — full-bleed auto-scrolling marquee, edge mask, pause-on-hover, 8 placeholder client tiles. Sits directly under the hero. Visibly placeholder until real client SVGs are dropped in.
- Added `components/sections/quote.tsx` — single big pullout quote with oversized opening mark, dual-glow background, placeholder attribution. Sits between `SummaryPageDemo` and `EngagementModels` so it lands right after the wow moment.
- `components/nav.tsx` is now a **client component** that reveals only after `window.scrollY > 0.7 * viewportHeight` — past the hero. Smooth opacity + translate transition.
- Tailwind palette updated: `navy.DEFAULT` warmed slightly toward purple (`#070A1A`), new `sky` accent added. `globals.css` background gradients now use both electric and sky tones.
- Section order updated to 11 sections (LogoStrip + Quote inserted). Skill rules updated for nav behaviour, palette, logo strip, and quote.
- Build verified clean.

**Outstanding:**
- **Real client logos** — drop SVGs into `public/clients/` and replace `clients[]` array in `logo-strip.tsx`. Eight ideal, six minimum.
- **Real quote** — text + name + title + company in `quote.tsx`. One quote only.
- Vercel preview URL still not captured here.
- Calendar CTA still `#`.
- No analytics yet.

### 2026-04-27b — Logo always visible at top
**Done:**
- Reworked `components/nav.tsx` so the **logo is always visible** at the top, regardless of scroll position. The previous behaviour (entire nav hidden over the hero) was wrong — the brand should never be absent from the viewport.
- Bar is transparent above the hero, then transitions to `bg-navy/70 backdrop-blur` after the 70%-viewport scroll threshold.
- Link list + CTA buttons keep the same reveal-after-hero behaviour (fade + slide in).
- Skill rule under "Navigation" rewritten to lock this in. Build verified clean.

**Outstanding:**
- Real client logos for `LogoStrip`.
- Real quote text + attribution for `Quote`.
- Vercel preview URL.
- Calendar CTA target.
- Analytics.

### 2026-04-27c — Nav bar back on load; only the centered links wait for scroll
**Done:**
- Reworked `components/nav.tsx` again. The bar (translucent navy + backdrop-blur + bottom border) is always present from page load. Logo always visible (left). CTA buttons "Talk to us" + "Book a call" always visible (right).
- The only thing that hides above the hero is the centered link list — it fades + slides in once the user scrolls past ~70% of the viewport height.
- Skill rule under "Navigation" rewritten to reflect this. Build verified clean.

**Outstanding:**
- Real client logos for `LogoStrip`.
- Real quote text + attribution for `Quote`.
- Vercel preview URL.
- Calendar CTA target.
- Analytics.

### 2026-04-27d — Serif display font + abstract aurora hero background
**Done:**
- Loaded **Instrument Serif** (Google Fonts, weight 400, italic enabled) via `next/font/google` and exposed as `--font-instrument-serif` / Tailwind `font-display`.
- Applied `font-display font-normal text-4xl md:text-6xl tracking-[-0.02em] leading-[1.05]` to all 8 section H2s. Hero H1 uses the same family at 5xl/7xl/[88px] sizes. Geist remains the sans body font.
- Hero gets a real abstract background: layered aurora gradient blobs (electric + sky) with `mix-blend-screen` and three independent slow-drift keyframe animations; an SVG of warped concentric arcs evoking topography / data wavefronts; soft terminal-grid; and an SVG-noise grain at low opacity for tactile depth. Honors `prefers-reduced-motion`.
- The hero accent phrase "Built, handed over, done." is now serif italic in electric blue — small editorial moment.
- Skill typography rules rewritten. Build verified clean.

**Outstanding:**
- Real client logos for `LogoStrip`.
- Real quote text + attribution for `Quote`.
- Vercel preview URL.
- Calendar CTA target.
- Analytics.

### 2026-04-27e — Brand palette pivot: blue → purple
**Done:**
- Repainted the entire site from blue tones to purple tones. Primary `#3DDBFF` → `#A855F7` (violet); secondary `#7AA8FF` → `#A78BFA` (lavender). Supporting tones updated: `dim` `#1FB8DF` → `#7C3AED`, `glow` `#7CE7FF` → `#C084FC`, `sky.soft` `#A9C4FF` → `#C4B5FD`.
- Updated `tailwind.config.ts` (palette + bg-grid-fade/bg-scan rgba), `app/globals.css` (HSL `--primary`/`--accent`/`--ring` from `190 100% 62%` to `270 91% 65%`, plus all rgba aurora/grid/glow values), every component file with hardcoded hex codes (hero topo SVG gradient, summary-page-demo Recharts colours, button electric variant shadow, tabs active-state ring, favicon.svg).
- Rebuilt `public/favicon.ico` from the new violet `favicon.svg` (multi-res 16/32/48 ICO regenerated via ImageMagick).
- Tailwind class names `electric` and `sky` retained for legacy reasons — hex values changed only. Skill palette block updated with a clear pivot note.
- Build verified clean. Verified no residual blue hex codes anywhere outside `legacy/`.

**Outstanding:**
- Real client logos for `LogoStrip`.
- Real quote text + attribution for `Quote`.
- Vercel preview URL.
- Calendar CTA target.
- Analytics.

### 2026-04-27f — Headings: Instrument Serif → Archivo Black (logo-matching display sans)
**Done:**
- Swapped `font-display` from Instrument Serif (elegant editorial serif) to **Archivo Black** — heavy geometric display sans that mirrors the chunky letterforms of the uploaded ACTA DATA SVG logo.
- Loaded via `next/font/google` as `--font-archivo-black`. Single weight 400 (face is intrinsically heavy). No italic.
- Updated Hero H1 class string: dropped `font-normal`, switched to `tracking-tight` (looser than the serif version), `leading-[1.04]`. Removed the `italic` keyword from the "Built, handed over, done." accent span — Archivo Black has no italic, so the accent is now colour-only (electric/violet).
- Updated all 8 section H2 class strings: standard now `font-display text-4xl md:text-5xl tracking-tight leading-[1.05]`. Capped at `md:text-5xl` (down from `md:text-6xl`) because Archivo Black's heavier face would overwhelm at 6xl.
- `globals.css` `.font-display` rules rewritten: removed Instrument Serif's `ss01/ss02` features, added a baseline `line-height: 1.05` hint.
- Skill typography section rewritten with new H1/H2 class strings. Build verified clean.

**Outstanding:**
- Real client logos for `LogoStrip`.
- Real quote text + attribution for `Quote`.
- Vercel preview URL.
- Calendar CTA target.
- Analytics.

### 2026-12-14 — Server-side Sentry for the DevOps agent hub
**Done:**
- `@sentry/nextjs` 11 added, server-side only: `instrumentation.ts` (root) loads `sentry.server.config.ts` / `sentry.edge.config.ts` and exports `onRequestError`. No browser SDK, no `instrumentation-client.ts`, no `global-error.tsx`: the privacy notice promises no third-party scripts or hosts from the page, and that stays true.
- `app/api/lead/route.ts` reports a failed lead alert (error), a failed auto-reply (warning) and a missing Postmark token to Sentry. `lib/sentry-scrub.ts` strips emails, phone numbers, request bodies, headers, cookies and any user object in `beforeSend`.
- `next.config.mjs` wrapped in `withSentryConfig`; source maps upload only on production builds with `SENTRY_AUTH_TOKEN`. Telemetry off.
- Privacy page: Sentry added as a third processor (server error reports, personal details removed). `.env.example` added.
- Vercel needs `SENTRY_DSN` (Production + Preview) and, for source maps, `SENTRY_ORG=creditcanaryltd`, `SENTRY_PROJECT=actadata`, `SENTRY_AUTH_TOKEN` (Production). Without them the SDK is a no-op.
- The site is watched by the DevOps agent hub (`jimcreditcanary/devops-agent`, registry entry `projects/actadata.json`). Agent PRs use the `devops-agent/` branch prefix; its journal is the issue labelled `devops-agent:journal`.

**Outstanding:**
- Real client logos for `LogoStrip`.
- Real quote text + attribution for `Quote`.
- Calendar CTA target.
