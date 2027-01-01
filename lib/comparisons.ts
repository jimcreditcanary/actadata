/**
 * Comparison pages (Dec 2026) - /compare and /compare/[slug].
 *
 * Why they exist: people ask AI assistants comparison questions ("fractional CDO
 * or a full-time hire?", "should I use a big consultancy?"), and assistants lean
 * on pages that answer the question in the first sentence, lay the options side
 * by side, and say honestly when the OTHER option is the right one. So every page
 * here opens with `answer`, carries a table, and has a "choose them if" column
 * that is meant sincerely - a comparison that always wins is an advert, and gets
 * cited like one.
 *
 * One source for the pages, their FAQPage schema, llms.txt and llms-full.txt.
 * Every price is derived from lib/economics.ts - never type a figure in here.
 * No competitor is named, and nothing here quotes another firm's prices.
 */
import {
  advisoryDayRate,
  advisoryDayRateLabel,
  discoveryOneOffK,
  entryMonthlyK,
  entryYearK,
  wholeBusinessMonthlyK,
  wholeBusinessYearK,
  maintenanceMonthlyK,
  inHouseTeam,
  inHouseYearOneK,
  baseSalaryK,
  seniorHireLoadedK,
  headcountWord,
  inHouseTimeToFirstOutput,
  loadingMultiplier,
} from "@/lib/economics";

/** Bump when the comparisons are re-checked. Shown on each page and in the schema. */
export const COMPARISONS_REVIEWED = "2026-12-09";

export type Comparison = {
  slug: string;
  /** The question, as a person would ask it. The H1. */
  title: string;
  /** <title> - the question plus the hook, kept SERP-length. */
  seoTitle: string;
  /** The lede under the H1, and the meta description unless `metaDescription` is set. */
  description: string;
  /** SERP-length (<=160 chars) meta description, when `description` runs long. */
  metaDescription?: string;
  /** Answer-first: the paragraph an assistant should be able to quote whole. */
  answer: string;
  /** Column heads. `ours` marks the option Acta Data provides, if either. */
  options: [{ name: string; ours?: boolean }, { name: string; ours?: boolean }];
  rows: { dimension: string; a: string; b: string }[];
  chooseA: string[];
  chooseB: string[];
  faqs: { q: string; a: string }[];
  next: { href: string; label: string }[];
};

const day = advisoryDayRateLabel;
/** Illustrative fractional load: days a month, and the year that implies. */
const fractionalYearK = (daysPerMonth: number) => (advisoryDayRate * daysPerMonth * 12) / 1000;
const onCostsPct = Math.round((loadingMultiplier - 1) * 100);
const dataLead = inHouseTeam[0];

export const comparisons: Comparison[] = [
  {
    slug: "fractional-cdo-vs-full-time-hire",
    title: "Fractional CDO or a full-time hire?",
    seoTitle: "Fractional CDO vs full-time Chief Data Officer: cost and fit",
    description: `When a fractional Chief Data Officer is the right call, when a full-time hire is, and what each costs - from ${day} a day against about £${seniorHireLoadedK}k a year fully loaded.`,
    metaDescription: `When a fractional CDO is the right call, when a full-time hire is, and what each costs: from ${day} a day against about £${seniorHireLoadedK}k a year fully loaded.`,
    answer: `Hire a full-time Chief Data Officer once there is a data team to lead and the work is steady. Before that, a fractional CDO gives you the same senior judgement for a few days a month. From ${day} a day, two days a month starts at £${fractionalYearK(2)}k a year - against about £${seniorHireLoadedK}k a year for a senior data leader hired full-time, fully loaded, before they have hired anyone.`,
    options: [{ name: "Fractional CDO", ours: true }, { name: "Full-time hire" }],
    rows: [
      {
        dimension: "Cost",
        a: `Booked by the day, from ${day} depending on the role. Two days a month starts at £${fractionalYearK(2)}k a year; four at £${fractionalYearK(4)}k.`,
        b: `About £${seniorHireLoadedK}k a year for a senior data lead: £${dataLead.salaryK}k salary plus around ${onCostsPct}% for NI, pension, recruitment and tooling.`,
      },
      {
        dimension: "Time to start",
        a: "Days. No search, no notice period.",
        b: "Months: a senior search, a notice period, then time to learn the business.",
      },
      {
        dimension: "Commitment",
        a: "Rolling. Scale the days up for a hiring round or a funding case, down when it is quiet.",
        b: "A permanent role, with notice periods both ways.",
      },
      {
        dimension: "Experience",
        a: "Someone who has done it in several businesses and sectors, and seen what fails.",
        b: "Deep, sustained focus on one business.",
      },
      {
        dimension: "Best at",
        a: "Setting the agenda, the plan and the first hires; tool and vendor decisions; board and funding cases.",
        b: "Running a team day to day once there is one.",
      },
      {
        dimension: "Availability",
        a: "The days you book - not on hand every day.",
        b: "Every day, in every meeting.",
      },
      {
        dimension: "The end state",
        a: "Built to hand over: success is the day you hire full-time, or no longer need it.",
        b: "Ongoing.",
      },
    ],
    chooseA: [
      "Nobody owns the data agenda, and somebody needs to.",
      "There is no data team yet, or a small one without a leader.",
      "You need a plan, a funding case or the first hires designed - not a permanent salary.",
      "You want to test what senior data leadership is worth before committing six figures to it.",
    ],
    chooseB: [
      "There is a team of several people to lead, day to day.",
      "Data is the product, and the work is steady state rather than a build.",
      "You need the role in every meeting, every day.",
    ],
    faqs: [
      {
        q: "How much does a fractional CDO cost in the UK?",
        a: `Fractional leadership is booked by the day rather than salaried, from ${day} a day at Acta Data, depending on the role and how senior it needs to be. As a guide, two days a month starts at £${fractionalYearK(2)}k a year and four at £${fractionalYearK(4)}k - against about £${seniorHireLoadedK}k a year, fully loaded, for a senior data lead hired full-time.`,
      },
      {
        q: "What does a fractional Chief Data Officer actually do?",
        a: "Owns the data agenda: decides what the business should measure and why, sets the plan, designs the first hires, makes the tool and vendor decisions, takes the case to the board or investors, and oversees the build - whether your own team or a partner does it. At Ruler Analytics that meant supporting the design and win of an Innovate UK Smart grant, then the implementation of a Marketing Mix Model and data-driven attribution.",
      },
      {
        q: "How many days a month does a fractional CDO need?",
        a: "It depends on the stage, not the size of the business. A few days a month is enough to set direction and make the decisions; more during a hiring round, a funding case or a build. Because it is booked by the day, the load can follow the work.",
      },
      {
        q: "When should a fractional CDO become a full-time hire?",
        a: "When there is a team to lead day to day and the work has moved from building to running. Good fractional leadership works towards that day - it should help write the job description and run the hire.",
      },
    ],
    next: [
      { href: "/blog/ruler-analytics-fractional-cdo", label: "Case study: fractional CDO at Ruler Analytics" },
      { href: "/blog/data-leader-before-data-team", label: "Why you need a data leader before a data team" },
      { href: "/advisory", label: `Coaching and advisory, from ${day} a day` },
    ],
  },
  {
    slug: "data-advisor-vs-big-consultancy",
    title: "A specialist data and AI advisor, or a big consultancy?",
    seoTitle: "Specialist data and AI advisor vs a big consultancy: how to choose",
    description:
      "When a large consultancy is the right choice for data and AI work, when a specialist advisor fits better, and the five questions to ask either.",
    answer: `Choose a large consultancy for a multi-country programme that needs many people at once, or when a board, regulator or investor wants a name they recognise. For a business of 20 to 250 people, a specialist usually fits better: the person you meet is the person who does the work, something is live in the first week rather than after a report, the code and the environment are yours, and the price is published - advisory from ${day} a day, builds from £${entryYearK}k a year.`,
    options: [{ name: "Specialist advisor", ours: true }, { name: "Large consultancy" }],
    rows: [
      {
        dimension: "Who does the work",
        a: "The senior person you speak to.",
        b: "Usually a team mixing senior and junior staff, led by a partner.",
      },
      {
        dimension: "What arrives first",
        a: "A live output in week one, or a decision on the day.",
        b: "Often a discovery phase and a recommendations report before anything is built.",
      },
      {
        dimension: "Pricing",
        a: `Published: advisory from ${day} a day; builds £${entryYearK}k-£${wholeBusinessYearK}k a year.`,
        b: "Usually quoted per engagement, by grade and day.",
      },
      {
        dimension: "Scale",
        a: "Small and senior - one business, or one programme.",
        b: "Many people across several workstreams and countries at once.",
      },
      {
        dimension: "Ownership",
        a: "Built in your own cloud and accounts; the code and the reasoning are handed over.",
        b: "Varies by contract - check who owns the code, the models and the environment.",
      },
      {
        dimension: "Recognition",
        a: "A specialist name, judged on its case studies.",
        b: "A name a board, regulator or investor knows instantly.",
      },
    ],
    chooseA: [
      "You are a business of roughly 20 to 250 people.",
      "You want something working this quarter, not a plan for next year.",
      "You want to own what is built, and be able to run it without the supplier.",
      "The problem is one decision, one area or one programme.",
    ],
    chooseB: [
      "It is a multi-country, multi-entity transformation.",
      "You need dozens of people on it at once.",
      "A board, regulator or investor requires a firm they recognise.",
      "The work is audit or formal assurance.",
    ],
    faqs: [
      {
        q: "How do I choose a data and AI consultant?",
        a: "Ask five questions of anyone, large or small. Who will actually do the work? What will be live in the first month? Who owns the code, the models and the environment? Does personal data ever reach the AI? And what happens when the engagement ends? The answers separate a partner from a dependency.",
      },
      {
        q: "Is a small data consultancy a risk?",
        a: "The risks worth checking are continuity and ownership. Acta Data builds in the client's own Google Cloud and Claude account, with infrastructure as code, so if we stopped tomorrow the client would keep the environment, the data and the code. Ask any supplier the same question.",
      },
      {
        q: "Do I need a consultancy to use AI at all?",
        a: "Not always. If your data is already in one governed place, your own team can often start with Claude directly. If it is spread across systems that disagree with each other, fix that first - that is where outside help pays for itself.",
      },
    ],
    next: [
      { href: "/facts", label: "Acta Data in brief" },
      { href: "/case-studies", label: "Case studies, in the client's words" },
      { href: "/blog/seven-rules-for-ai-in-a-live-business", label: "Seven rules for AI in a live business" },
    ],
  },
  {
    slug: "advisory-vs-build",
    title: "Advisory by the day, or a build?",
    seoTitle: `Data and AI advisory (from ${day} a day) or a full build: which you need`,
    description: `Advisory from ${day} a day when your team can do the work; a build from £${entryYearK}k a year when nobody can. How to tell which you need.`,
    answer: `Book advisory if you have people who can do the work and want senior judgement alongside them: from ${day} a day, with no commitment beyond the days you book. Choose a build if nobody in the business can build the data layer: we build it in your own Google Cloud - £${entryYearK}k a year for one area, £${wholeBusinessYearK}k for the whole business - and hand it over. Not sure which? Discovery (£${discoveryOneOffK}k, credited in full against a build) gives you the map either way.`,
    options: [{ name: "Advisory", ours: true }, { name: "A build", ours: true }],
    rows: [
      {
        dimension: "Who does the work",
        a: "Your team. The advisor coaches, reviews and decides alongside them.",
        b: "We do, in your environment, with your team alongside.",
      },
      {
        dimension: "Cost",
        a: `From ${day} a day, depending on the advisor, booked as you need it.`,
        b: `One area £${entryYearK}k a year (£${entryMonthlyK}k a month); whole business £${wholeBusinessYearK}k (£${wholeBusinessMonthlyK}k a month).`,
      },
      {
        dimension: "Commitment",
        a: "None beyond the days you book.",
        b: `A twelve-month programme, billed monthly. Then walk away, or keep support at £${maintenanceMonthlyK}k a month, rolling.`,
      },
      {
        dimension: "What you get",
        a: "Decisions, plans, reviews, and a team that has been coached through its own build.",
        b: "A working data layer, reporting, self-service with Claude and AI agents - the first live output in week one.",
      },
      {
        dimension: "Right when",
        a: "You have the capacity but not the experience.",
        b: "You have the need but not the people.",
      },
    ],
    chooseA: [
      "You have analysts or engineers who can build, and want someone who has done it before.",
      "You need a second opinion on a plan before you commit the budget.",
      "The decision is a tool, a vendor, a hire or a board case.",
    ],
    chooseB: [
      "Nobody in the business can build the data layer.",
      "Reporting is hand-built in spreadsheets every month.",
      "You want something live in weeks, and to own it at the end.",
    ],
    faqs: [
      {
        q: "Can we start with advisory and move to a build?",
        a: `Yes. Advisory is a low-commitment way to work together first. If the problem turns out to need a build, Discovery maps it, and its £${discoveryOneOffK}k comes off the build in full.`,
      },
      {
        q: "What is Discovery?",
        a: `A one-off £${discoveryOneOffK}k engagement: up to three value streams mapped, an AI-readiness review and a plan - yours to act on with or without us. Credited in full if you go on to a build.`,
      },
    ],
    next: [
      { href: "/advisory", label: "How advisory works" },
      { href: "/pricing", label: "Pricing for a build" },
      { href: "/how-it-works", label: "How a build runs, week one to month twelve" },
    ],
  },
  {
    slug: "data-team-vs-data-partner",
    title: "Hire a data team, or use a data partner?",
    seoTitle: "In-house data team vs a data and AI partner: cost and time",
    description: `A ${headcountWord}-person in-house data team costs about £${inHouseYearOneK}k in year one. What a partner costs instead, how fast each delivers, and when to hire.`,
    answer: `A ${headcountWord}-person in-house data team costs about £${inHouseYearOneK}k in year one, fully loaded, and typically takes ${inHouseTimeToFirstOutput} to produce its first output. A partner like Acta Data builds the same function for £${entryYearK}k-£${wholeBusinessYearK}k a year, live in week one, in your own cloud - then hands it over, so any team you hire later runs something that already works.`,
    options: [{ name: "In-house team" }, { name: "Data partner", ours: true }],
    rows: [
      {
        dimension: "Year-one cost",
        a: `About £${inHouseYearOneK}k: £${baseSalaryK}k in salaries for ${headcountWord} roles, plus around ${onCostsPct}% on-costs.`,
        b: `£${entryYearK}k a year for one area, £${wholeBusinessYearK}k for the whole business.`,
      },
      {
        dimension: "First output",
        a: `Typically ${inHouseTimeToFirstOutput}, after hiring and onboarding.`,
        b: "Week one.",
      },
      {
        dimension: "Hiring",
        a: `${headcountWord[0].toUpperCase() + headcountWord.slice(1)} hires to get right, led by someone who has done it before.`,
        b: "None to start. Hire later, into something that works.",
      },
      {
        dimension: "Knowledge",
        a: "Lives with the people, and leaves when they do.",
        b: "Written down as code and documentation, in your environment.",
      },
      {
        dimension: "Long term",
        a: "A permanent cost base, and the right one once data is core and steady.",
        b: `Handed over by month twelve. Then walk away, or keep support at £${maintenanceMonthlyK}k a month, rolling.`,
      },
    ],
    chooseA: [
      "Data is the product, and the work is permanent and steady.",
      "You already have a data leader who can hire and run the team.",
      "The scale justifies several full-time specialists.",
    ],
    chooseB: [
      "There is no data team yet, and no one to lead one.",
      "You want outputs this quarter, not after a hiring round.",
      "You want to hire later, into a working layer rather than a blank page.",
    ],
    faqs: [
      {
        q: "What does an in-house data team cost in the UK?",
        a: `Using our salary table: ${inHouseTeam.map(r => `${r.role.toLowerCase()} £${r.salaryK}k`).join(", ")} - £${baseSalaryK}k in salaries, about £${inHouseYearOneK}k in year one once employer NI, pension, recruitment and tooling (around ${onCostsPct}%) are added.`,
      },
      {
        q: "Does using a partner mean we never build a team?",
        a: "No. The handover is the point: by month twelve your people can query, change and own what was built, and any team you hire inherits a working data layer instead of starting from nothing.",
      },
    ],
    next: [
      { href: "/pricing", label: "Pricing, against the cost of hiring a team" },
      { href: "/how-it-works", label: "How a programme runs" },
      { href: "/blog/data-leader-before-data-team", label: "Data leadership before a data team" },
    ],
  },
];

export const getComparison = (slug: string) => comparisons.find(c => c.slug === slug);
