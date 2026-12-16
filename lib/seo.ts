import {
  tiers,
  discoveryOneOffK,
  discoveryCreditNote,
  entryYearK,
  entryMonthlyK,
  wholeBusinessYearK,
  wholeBusinessMonthlyK,
  maintenanceMonthlyK,
  fractionalDaysPerMonth,
  fractionalDaysWord,
  fractionalMonthlyK,
  seniorHireLoadedK,
  advisoryDayRate,
  advisoryDayRateLabel,
} from "@/lib/economics";
import { sectors } from "@/lib/sectors";
import { caseStudies } from "@/lib/posts";
import { getPerson, personUrl, personId } from "@/lib/people";

const founder = getPerson("shaun-adams")!;

/**
 * Structured data, in one place.
 *
 * Two audiences read this and neither of them reads the CSS: Google's rich-result
 * parsers, and the retrieval layer behind AI assistants. Both reward pages that
 * state plainly what the company is, what it sells, what it costs and who it is
 * for - as data rather than as prose. Every value here is drawn from the same
 * constants the visible copy uses, so schema and page can never disagree.
 */
export const SITE = "https://www.actadata.co.uk";

export const ORG_ID = `${SITE}/#organisation`;
export const SITE_ID = `${SITE}/#website`;
export const SERVICE_ID = `${SITE}/#service`;

const EMAIL = "info@actadata.co.uk";

/** Phone in two forms: E.164 for schema and `tel:` links, human-readable for display. */
export const PHONE_E164 = "+447749407562";
export const PHONE_DISPLAY = "+44 7749 407562";

export const organisation = {
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORG_ID,
  name: "Acta Data",
  legalName: "Acta Data Ltd",
  url: SITE,
  email: EMAIL,
  telephone: PHONE_E164,
  logo: { "@type": "ImageObject", url: `${SITE}/opengraph-image`, width: 1200, height: 630 },
  image: `${SITE}/opengraph-image`,
  description:
    "Acta Data delivers data and AI transformation for businesses without a data team: the operational data layer AI needs, in Google BigQuery in the client's own cloud, reporting people actually open, Claude wired in for safe self-service analytics, and agents working the exceptions. Live in weeks; the client keeps the tools, and Acta Data stays to support it or hands it over when they are ready.",
  slogan: "Your data and AI transformation. Live in weeks, yours to keep.",
  /* Where the company is based (Manchester, Dec 2026), matching the LinkedIn
     page. The registered office (Ellesmere Port) stays in the footer, /facts,
     llms.txt and the privacy page, as the Companies Act requires. */
  address: {
    "@type": "PostalAddress",
    addressLocality: "Manchester",
    addressRegion: "Greater Manchester",
    addressCountry: "GB",
  },
  areaServed: { "@type": "Country", name: "United Kingdom" },
  /* The founder as an entity with a profile and LinkedIn, so "who runs Acta
     Data" resolves to a person an assistant can check. From lib/people.ts. */
  founder: {
    "@type": "Person",
    "@id": personId(founder),
    name: founder.name,
    url: personUrl(founder),
    jobTitle: founder.role,
    sameAs: [founder.linkedin],
  },
  foundingDate: "2022",
  /* External anchors for the entity, so an AI engine can triangulate that the
     company described here is the same one it has seen elsewhere. Companies House
     is the public, verifiable one; add the LinkedIn company page and any founder
     profiles here as they go live - each extra corroborating URL raises trust. */
  sameAs: [
    "https://www.linkedin.com/company/acta-data/",
    "https://find-and-update.company-information.service.gov.uk/company/14182372",
  ],
  /* Company and ICO registrations, so an assistant asked "is Acta Data a real
     registered company" has the answer in machine-readable form. */
  identifier: [
    { "@type": "PropertyValue", name: "Companies House company number", value: "14182372" },
    { "@type": "PropertyValue", name: "ICO registration", value: "ZB502441" },
  ],
  knowsAbout: [
    "Google BigQuery",
    "Google Cloud Platform",
    "Data warehousing",
    "Event-sourced data modelling",
    "Activity schema",
    "Balanced scorecard reporting",
    "Management information",
    "Consumer Duty reporting",
    "IFRS 9 and credit risk reporting",
    "AI agents in operations",
    "Institutional memory and knowledge retention",
    "Policy-aligned recommendation engines",
    "Next best action",
    "Claude for self-service analytics",
    "Value stream mapping",
    "AI readiness",
    "Agentic AI in operations",
    "Semantic layers and governed metric definitions",
    "Metric trees",
    "Point-in-time reporting",
    "Marketing mix modelling",
    "Data-driven attribution",
    "Fractional data leadership",
    "Data minimisation and UK GDPR engineering",
    /* Named systems and platforms.
       knowsAbout describes the ENTITY, not a claim about any one page, so this is
       the right place for the specific product names - an assistant asked "who
       does reporting on Kerridge K8" can match here, and no reader pays for it in
       prose. Keep in step with the `systems` lists in lib/sectors.ts; those drive
       the visible chips and the generated integration FAQ on each sector page.
       These are systems we integrate with, not partnerships or endorsements. */
    "Kerridge K8",
    "Sage 200",
    "Access Dimensions",
    "SAP Business One",
    "Microsoft SQL Server",
    "Microsoft Access databases",
    "PostgreSQL",
    "MySQL",
    "Warehouse management systems",
    "EPOS and trade counter systems",
    "Supplier EDI and price files",
    "Manufacturing execution systems (MES)",
    "SCADA and PLC historians",
    "CMMS maintenance systems",
    "Experian, Equifax and TransUnion bureau feeds",
    "Open banking data",
    "Loan management and decisioning systems",
    "Collections diallers",
    "Salesforce",
    "HubSpot",
    "Microsoft Dynamics",
    "Xero",
    "NetSuite",
    "Shopify",
    "Magento",
    "BigCommerce",
    "Proclaim, LEAP and Osprey practice management",
    "Genesys, Five9 and Amazon Connect",
    "Zendesk and Freshdesk",
    "Bullhorn, Vincere and JobAdder",
    "Stripe",
    "Terraform",
    "Google Cloud Run",
    /* Data protection vocabulary. These are the terms a compliance-led search
       uses, and knowsAbout is an entity property rather than a page claim - the
       visible commitments live in the data-protection section of /what-we-build. */
    "UK GDPR",
    "Data Protection Act 2018",
    "PECR and electronic marketing rules",
    "Data retention and destruction",
    "Right to erasure",
    "Data minimisation",
    "Pseudonymisation at ingest",
    "Records of processing activities",
    "Marketing consent and lawful basis",
    "Data subject access requests",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: EMAIL,
    telephone: PHONE_E164,
    areaServed: "GB",
    availableLanguage: "English",
  },
  /* Published client work, as entity data rather than as a page.
     Deliberately NOT marked up as Review/AggregateRating: Google's policy treats
     reviews an organisation publishes about itself as self-serving and will not
     award stars for them, and claiming a rating we have not collected would be
     the kind of thing this site exists to argue against. `subjectOf` makes the
     same connection honestly - here is a documented engagement, go and read it.
     Generated from the posts list, so publishing or withdrawing a study updates
     the entity graph with it. */
  subjectOf: caseStudies().map(s => ({
    "@type": "Article",
    "@id": `${SITE}/blog/${s.slug}#article`,
    url: `${SITE}/blog/${s.slug}`,
    headline: s.title,
    datePublished: s.published,
    about: s.client ? { "@type": "Organization", name: s.client } : undefined,
  })),
};

export const website = {
  "@type": "WebSite",
  "@id": SITE_ID,
  url: SITE,
  name: "Acta Data",
  inLanguage: "en-GB",
  publisher: { "@id": ORG_ID },
};

/** The offer itself, priced, so "what does it cost" is answerable without a call. */
export const service = {
  "@type": "Service",
  "@id": SERVICE_ID,
  name: "Operational data layer and AI enablement",
  serviceType: "Data and AI consultancy",
  provider: { "@id": ORG_ID },
  areaServed: { "@type": "Country", name: "United Kingdom" },
  audience: {
    "@type": "BusinessAudience",
    name: "Mid-market and SME operators",
    audienceType: sectors.map(s => s.label).join(", "),
  },
  description:
    "A working data function without hiring one: every source landed in your own Google BigQuery environment as immutable events, a modelled metric layer, board and regulatory reporting, a Summary Page balanced scorecard, safe self-service analytics through Claude, and AI agents on the repetitive operational work. Handed over Terraformed inside twelve months.",
  offers: {
    "@type": "OfferCatalog",
    name: "Tiers, priced by scope",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Discovery - value stream map and AI readiness review",
        description:
          `One-off engagement, no commitment. Your value streams mapped end to end, the value leaks quantified, an assessment of what your data can support today, the watch-outs before you point AI at it, and a build plan and strategy you own outright and can hand to anyone. ${discoveryCreditNote} if you go on to build with us, so it acts as a down payment rather than a fee. Suits any size of organisation; covers ${tiers.discovery.bound.toLowerCase()}.`,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: discoveryOneOffK * 1000,
          priceCurrency: "GBP",
          unitText: "one-off",
        },
      },
      {
        "@type": "Offer",
        name: "One area - a single problem solved end to end",
        description:
          `One value stream, usually operations, built end to end in your own Google environment: sources connected, full event history, metric tree and the Summary Page live for that area. Suits any size of organisation; covers ${tiers.oneArea.bound.toLowerCase()}.`,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: entryMonthlyK * 1000,
          priceCurrency: "GBP",
          billingDuration: "P1M",
          unitText: "per month, " + entryYearK + "k per year",
        },
      },
      {
        "@type": "Offer",
        name: "Whole business - every value stream, plus self-service analytics",
        description:
          `Every value stream in the business on one layer with one set of definitions, the full reporting suite including regulated reporting, and safe PII-restricted self-service analytics through Claude in your own enterprise account. Best fit ${tiers.wholeBusiness.fit.toLowerCase()}; covers ${tiers.wholeBusiness.bound.toLowerCase()}. Larger or multi-entity estates are scoped as Enterprise.`,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: wholeBusinessMonthlyK * 1000,
          priceCurrency: "GBP",
          billingDuration: "P1M",
          unitText: "per month, " + wholeBusinessYearK + "k per year",
        },
      },
      {
        "@type": "Offer",
        name: "Enterprise - autonomous agents",
        description:
          `Adds AI agents working the exceptions inside your operation, and covers ${tiers.enterprise.bound.toLowerCase()}. Scoped and priced against the outcome it delivers.`,
        priceSpecification: {
          "@type": "PriceSpecification",
          priceCurrency: "GBP",
          description: tiers.enterprise.note,
        },
      },
      {
        "@type": "Offer",
        name: "Post-handover maintenance",
        description:
          "Optional after the twelve-month build, on a rolling monthly contract with no notice period: monitoring, fixes and upgrades so nothing falls over. Additional datasets and training packages are agreed as projects.",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: maintenanceMonthlyK * 1000,
          priceCurrency: "GBP",
          billingDuration: "P1M",
          unitText: "per month",
        },
      },
      {
        "@type": "Offer",
        name: "Fractional CDO / Senior Commercial Analyst",
        description:
          `An optional follow-on once a build is live: one senior person, ${fractionalDaysWord} days a month, for advisory, hands-on commercial analysis, guiding the client's team and deciding what to build next. From £${fractionalMonthlyK}k a month (${fractionalDaysPerMonth} days from ${advisoryDayRateLabel} a day).`,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          minPrice: fractionalMonthlyK * 1000,
          priceCurrency: "GBP",
          billingDuration: "P1M",
          unitText: "per month",
        },
      },
      {
        "@type": "Offer",
        name: "Coaching and advisory",
        description:
          `Booked by the day, without a build: the client is paired with the advisor whose background fits the problem - data and AI, technology, operations, marketing or product. From ${advisoryDayRateLabel} a day, depending on the advisor and the role.`,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          minPrice: advisoryDayRate,
          priceCurrency: "GBP",
          unitText: "per day",
        },
      },
    ],
  },
};

/**
 * Questions real buyers ask on the first call, answered in full.
 *
 * This is the single highest-value block on the site for AI discovery: an
 * assistant asked "how much does a data layer cost" or "can I keep my data in my
 * own cloud" retrieves answers, not marketing. Every answer here must stay true
 * to the rest of the site - they are the same commitments, written plainly.
 */
export const faqs: { q: string; a: string }[] = [
  {
    q: "What does Acta Data actually do?",
    a: `We build the data layer a business needs to run on, and then the AI on top of it. Every system you own gets connected and landed in your own Google BigQuery environment as events that are recorded once and never rewritten. On top of that we build the modelled metrics, the board and regulatory reporting, and a Summary Page that shows the whole business against target. Then we wire in Claude so your team can ask their own questions, and put agents onto the repetitive operational work.`,
  },
  {
    q: "How much does it cost?",
    /* Answer-first (Dec 2026): the prices in the opening sentences, so an
       assistant quoting the first lines quotes the right figures. */
    a: `Discovery is £${discoveryOneOffK}k one-off, credited in full if you go ahead with a build. Solving one area is £${entryYearK}k a year (£${entryMonthlyK}k a month). The whole business is £${wholeBusinessYearK}k a year (£${wholeBusinessMonthlyK}k a month). Enterprise, with autonomous agents, is priced against the outcome. Coaching, advisory and fractional leadership start from ${advisoryDayRateLabel} a day, depending on the advisor and the role. Discovery buys the value stream map, an AI readiness review and a build plan you can hand to anyone. One area builds a single value stream end to end, usually operations. Whole business puts every value stream on one layer, with PII-restricted self-service analytics through Claude. Tiers are bounded by scope, not seats or revenue: Whole business covers ${tiers.wholeBusiness.bound.toLowerCase()}, and anything bigger is Enterprise. After the twelve-month build you can walk away or keep us on for £${maintenanceMonthlyK}k a month, rolling. For scale, one area costs less than half a fully loaded senior data hire (around £${seniorHireLoadedK}k).`,
  },
  {
    q: "We are a large or multi-entity group - which tier applies?",
    a: `Enterprise. The published tiers are bounded by scope rather than by turnover: Whole business covers ${tiers.wholeBusiness.bound.toLowerCase()}, and One area covers ${tiers.oneArea.bound.toLowerCase()}. Past those limits - several legal entities, more than one country, or more integration than that - it is scoped and priced properly instead of squeezed into a tier. That cuts both ways: a large, structurally simple business often lands inside a published tier, because what drives the cost is the number of systems and the number of people who have to agree a definition, not revenue.`,
  },
  {
    q: "Can we just buy the strategy and build it ourselves?",
    a: `Yes, and the Discovery tier exists for exactly that. For £${discoveryOneOffK}k you get your value streams mapped, the leaks quantified, an honest read on whether your data can support AI yet, the watch-outs, and a prioritised build plan. It is written to be acted on by somebody else - your own team, or another supplier. No proprietary format, no dependency, and nothing held back to protect a follow-on sale. And it is a down payment rather than a sunk cost: if you do come back for the build, the whole £${discoveryOneOffK}k comes off it.`,
  },
  {
    q: "How long before we see something?",
    a: "Within a week. We connect the first source, land the events and put a real number in front of you - not a plan for a number. The layer takes shape over the first month, and the Summary Page and reporting behind it go live in months two and three. Discovery, if you want it, is the map before the build - never a gate in front of it.",
  },
  {
    q: "Do we own the environment and the data?",
    a: "Yes. Everything is built in your own Google Cloud project, inside your own secure VPC. You own the environment, the data and the models throughout - we are working in your account, not hosting you in ours. At the end there is a structured handover with everything Terraformed and documented, so you can run it without us.",
  },
  {
    q: "What happens to personal data?",
    a: "Personal data is obscured at ingest, so it does not travel into the modelling layer or into any AI prompt. Self-service analytics through Claude is PII-restricted by design. We only ever need read access, with personal data excluded.",
  },
  {
    q: "Does this replace our data team?",
    a: "No - it means you do not have to build one before you get value. We work alongside whoever you already have, and the point of the engagement is that your team is self-sufficient well before twelve months. Then we get out of the way and you use us where it actually matters.",
  },
  {
    q: "What technology do you use, and why that stack?",
    a: "Google BigQuery for where the data lives, shadcn (open-source interface components) for what you look at, and Claude for who you ask. The data and dashboards run in your own Google Cloud environment and Claude in your own enterprise account, because that stack scales, integrates with everything and lets us start immediately rather than spending a quarter on procurement and platform choices.",
  },
  {
    q: "Which sectors do you work in?",
    a: `We work where operations are complex enough to need a real data function: ${sectors
      .map(s => s.label)
      .join(", ")}. The team has held C-suite positions across marketing, operations, technology and product, so the value streams in those sectors are familiar rather than newly researched.`,
  },
  {
    q: "Can you take over an existing BI or reporting setup?",
    a: "Yes. Taking over reporting somebody else built is one of the most common ways engagements start - usually when the manual reconciliation behind it has become the bottleneck, or when the person who understood the workbooks has left.",
  },
  {
    q: "What do you mean by a second brain?",
    a: "A layer that remembers everything the business has done - every activity, every decision, and what happened next - and can be asked about it in real time. For an individual it answers what they would otherwise have to ask the colleague who has been there fifteen years. For the business it means that judgement stops living in a handful of heads: when somebody resigns the reasoning stays behind, and when somebody joins they start with the whole history. Recommendations are generated inside your own policy rather than filtered afterwards, the priors come from decisions your business has actually made rather than from industry averages, and every recommendation is scored against what happened next so the following one is better.",
  },
  {
    q: "Can you prove our data retention policy is actually being followed?",
    a: "That is the work. Most retention policies exist as a document and nothing else, because nobody knows which of a dozen systems hold a given record and deleting it from the CRM does nothing about the copy in the warehouse, the reporting database or a spreadsheet on somebody's desktop. We map where personal data actually lives across every connected system, express your retention rules as code against that map, run them on a schedule, and keep an audit trail of what was deleted, when and under which rule. You set the policy - we make it happen and produce the evidence that it did.",
  },
  {
    q: "Can you support data destruction and right-to-erasure requests?",
    a: "Yes. An erasure request is the same problem as retention, one record at a time: the difficulty is not deleting, it is knowing everywhere the record exists. Once personal data is mapped across your systems, a request can be actioned once and evidenced across all of them, with a record of what was removed and when. That record is usually what an auditor or the ICO actually asks for.",
  },
  {
    q: "Our marketing list is old - can you tell which contacts we can lawfully email?",
    a: "We can show you which contacts have an evidenced lawful basis and which do not. Every contact gets traced back to the event that created it - the form submission, its timestamp and the wording that was on the page at the time - or to nothing at all, which is the common case for anything more than a few years old. The list then splits into contacts you can stand behind and contacts to suppress. The decision about what basis you rely on is yours and your counsel's; we produce the evidence to make it with.",
  },
  {
    q: "What is the Summary Page?",
    a: "One page showing the whole business in real time: a balanced scorecard across finance, customer, operations and people with every measure against target and RAG derived from the metric tree rather than typed in, the quarter's objectives tracked against pace, and the three things that most need attention today. Clear one and the next moves up.",
  },
];

/**
 * The four-stage method, marked up as a HowTo so "how does Acta Data build a
 * data layer" resolves to steps rather than prose. The step text mirrors the
 * visible CLEAN / MODEL / ALERT / ACT captions on /how-it-works, and totalTime
 * carries the twelve-month build the timeline below it commits to.
 */
export const howItWorks = {
  "@type": "HowTo",
  "@id": `${SITE}/how-it-works#howto`,
  name: "How Acta Data builds your operational data layer",
  description:
    "Clean, model, alert, act, hand over: how Acta Data takes every system you own into one place in Google BigQuery, puts reporting, exceptions and agents on top of it, and hands it to your team.",
  totalTime: "P12M",
  supply: { "@type": "HowToSupply", name: "Read access to your source systems, with personal data excluded" },
  step: [
    {
      "@type": "HowToStep",
      position: 1,
      name: "Clean",
      text: "Every system in, deduplicated and reconciled, with personal data obscured at ingest so none of it travels into the layer.",
      url: `${SITE}/how-it-works#timeline`,
    },
    {
      "@type": "HowToStep",
      position: 2,
      name: "Model",
      text: "Recorded once in BigQuery and never rewritten - every activity carrying its cost, revenue, conversion and time, with definitions written down as code.",
      url: `${SITE}/how-it-works#timeline`,
    },
    {
      "@type": "HowToStep",
      position: 3,
      name: "Alert",
      text: "A real-time view of the business focused on the next best action - the Summary Page scorecard and the one thing that needs attention now.",
      url: `${SITE}/how-it-works#timeline`,
    },
    {
      "@type": "HowToStep",
      position: 4,
      name: "Act",
      text: "Agents clear the exceptions - chasing, flagging and routing - and keep your people on the decisions.",
      url: `${SITE}/how-it-works#timeline`,
    },
    {
      "@type": "HowToStep",
      position: 5,
      name: "Hand over",
      text: "A structured handover: everything Terraformed and documented, and your team trained to query, change and own it - the tools, the code and the reasoning.",
      url: `${SITE}/how-it-works#timeline`,
    },
  ],
};

/** Wraps a node set as a JSON-LD @graph, which is the form crawlers prefer. */
export const graph = (...nodes: object[]) => ({
  "@context": "https://schema.org",
  "@graph": nodes,
});

export const breadcrumbs = (trail: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...trail].map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: `${SITE}${c.path}`,
  })),
});

/**
 * The questions the home page answers, picked from `faqs` BY QUESTION so the
 * wording can never drift from /faq. If one is renamed in `faqs` this throws at
 * build time rather than silently dropping it from home.
 *
 * Home renders these without FAQPage markup: the schema lives on /faq, which
 * shows all of them. (Schema must be a subset of what is visible, so the full
 * list cannot be marked up on a page that shows six.)
 */
const HOME_FAQ_QUESTIONS = [
  "What does Acta Data actually do?",
  "Does this replace our data team?",
  "Do we own the environment and the data?",
  "How long before we see something?",
  "What happens to personal data?",
  "How much does it cost?",
];

export const homeFaqs = HOME_FAQ_QUESTIONS.map(q => {
  const f = faqs.find(x => x.q === q);
  if (!f) throw new Error(`homeFaqs: "${q}" is not in faqs (lib/seo.ts)`);
  return f;
});
