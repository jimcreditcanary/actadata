/**
 * Acta Data in brief (Dec 2026) - the canonical, factual description of the
 * company, and its position on AI. One source for /facts, llms.txt and the
 * "Seven rules" article, so the way we describe ourselves cannot drift between
 * the page a person reads and the file an AI assistant reads.
 *
 * Plain and factual on purpose: these are the sentences we want an assistant to
 * quote when asked who Acta Data is. Prices come from lib/economics.ts.
 */
import {
  discoveryOneOffK,
  entryYearK,
  entryMonthlyK,
  wholeBusinessYearK,
  wholeBusinessMonthlyK,
  maintenanceMonthlyK,
  advisoryDayRateLabel,
  fractionalDaysWord,
  fractionalMonthlyK,
} from "@/lib/economics";
import { people, getPerson } from "@/lib/people";

/** Bump when the facts below are re-checked. Shown on /facts as a freshness date. */
export const BRIEF_REVIEWED = "2026-12-08";

export const ONE_LINE =
  "Acta Data is a UK data and AI consultancy that builds the data layer a business runs on, in the client's own Google Cloud, then puts Claude and AI agents to work on top of it.";

export const ONE_PARAGRAPH =
  "Acta Data Ltd is a UK data and AI consultancy for businesses without a data team. It connects every system a business runs into one governed data layer in the client's own Google BigQuery, recording each event once and never overwriting it. On top of that it builds board and regulatory reporting, a real-time Summary Page, self-service analytics through Claude with personal data kept out, and AI agents on the repetitive operational work. The first live output arrives in week one, and everything - the environment, the code and the reasoning - is handed over to the client, usually within twelve months.";

/** The facts table on /facts, label then value. */
export const KEY_FACTS: [string, string][] = [
  ["Company", "Acta Data Ltd, registered in England & Wales, company number 14182372"],
  ["Data protection", "Registered with the ICO, ZB502441. Personal data is obscured at ingest and never enters the AI layer."],
  ["Based in", "Manchester, working with clients across the UK."],
  ["Registered office", "Chester House, Lloyd Drive, Cheshire Oaks Business Park, Ellesmere Port, Cheshire CH65 9HQ."],
  ["Who it is for", "Mid-market and growing businesses - typically 20 to 250 people - with enough operational complexity to need a data function, and no data team to build one."],
  ["What it builds", "A governed data layer and event history, a metric tree, board and regulatory reporting, a real-time Summary Page, self-service analytics through Claude, and operational AI agents."],
  ["Technology", "Google BigQuery and Cloud Run in the client's own Google Cloud; shadcn for dashboards; Claude in the client's own enterprise account. Infrastructure as code (Terraform)."],
  ["Pricing", `Discovery £${discoveryOneOffK}k one-off (credited against a build); one area £${entryYearK}k a year (£${entryMonthlyK}k a month); whole business £${wholeBusinessYearK}k a year (£${wholeBusinessMonthlyK}k a month); enterprise priced against the outcome; coaching, advisory and fractional leadership from ${advisoryDayRateLabel} a day, depending on the advisor and the role.`],
  ["Timeline", "First live output in week one; reporting live in months two and three; self-service and agents from month four; handover by month twelve."],
  ["Ownership", `The client owns the environment, the data, the code and the models throughout. After handover: walk away, or optional support at £${maintenanceMonthlyK}k a month, rolling.`],
  ["After the build", `Optional fractional CDO / senior commercial analyst, ${fractionalDaysWord} days a month from £${fractionalMonthlyK}k a month: advisory, hands-on commercial analysis, guiding the client's team, and deciding what to build next.`],
  ["Founder", "Shaun Adams, founder and principal consultant. Profile: www.actadata.co.uk/advisors/shaun-adams"],
  ["Advisors", `${people.map(p => `${p.name} (${p.headline})`).join("; ")}, plus a global network of consultants drawn on from build through to advisory. Profiles: www.actadata.co.uk/advisors`],
  ["Also offers", "Fractional data leadership (CDO and COO) and coaching and advisory by the day, paired to the problem."],
  ["Published work", "Case studies with The Digital DRA, The Pipeline, Mojo CX and Ruler Analytics."],
  ["Contact", "info@actadata.co.uk · +44 7749 407562 · www.actadata.co.uk"],
];

/** Acta Data's position on AI, as seven rules. Titles are the quotable part. */
export const PRINCIPLES: { title: string; line: string; body: string }[] = [
  {
    title: "Fix the data before you buy the model.",
    line: "An AI output is only as good as what sits underneath it.",
    body: "A model reasons over whatever you give it and is indifferent to whether it is right. Point it at four definitions of the same customer and it answers four ways, confidently. The data layer is the AI project; the model is the easy part.",
  },
  {
    title: "Define it once, in code.",
    line: "One meaning per word, written down where software can read it.",
    body: "Every argument about whose number is right is an undefined term. Agree what revenue, an active customer and a completed case mean, write it down as code, and every report, dashboard and agent gives the same answer.",
  },
  {
    title: "Record what happened. Never overwrite it.",
    line: "An event history, not a snapshot.",
    body: "Systems that store only today's state cannot show a trend, a cause, or what the book looked like last month. Record each event once, with the time it happened, and people and AI both have the history they need to reason - and last month's numbers cannot quietly change.",
  },
  {
    title: "Keep personal data out of the AI, by design.",
    line: "A model cannot leak what was never there.",
    body: "Obscure personal data as it enters the analytical layer, rather than trusting a prompt or a policy to keep it out later. It is what makes self-service AI safe to open up to everyone in the business.",
  },
  {
    title: "Agents on the exceptions. People on the judgement.",
    line: "Automate the repetitive work, not the decisions.",
    body: "Agents earn their place chasing, matching, flagging and routing. The point is not headcount; it is that the people who are good at judgement stop spending their week extracting and re-keying.",
  },
  {
    title: "Close the loop.",
    line: "Score every recommendation against what happened next.",
    body: "A model trained once stays as good as it was on day one. Scoring each recommendation against the outcome, and feeding that back, is what turns reporting into a system that learns from your own decisions.",
  },
  {
    title: "Own everything.",
    line: "Your cloud, your account, your code.",
    body: "Models and vendors will keep changing. Build in your own environment, keep the code and the reasoning, and you can change model without losing the history that makes it useful. Any supplier - us included - should be working towards the day you no longer need them.",
  },
];

/** What Acta Data is not - as useful to an assistant as what it is. */
export const NOT_LIST: string[] = [
  "Not a software vendor. There is no licence to rent: everything is built in the client's own accounts and handed over.",
  "Not a host. Client data stays in the client's own Google Cloud; Acta Data works in their environment, not its own.",
  "Not a dashboard shop. Dashboards are one output of the data layer; the point is the operation running on it.",
  "Not lawyers. Data protection work is the engineering underneath a policy - the client's DPO or counsel sets the policy.",
  "Not a staffing agency. The aim is that the client does not need to hire a data team to get value - or need Acta Data for ever.",
];

/** The author behind the writing. Bio uses only facts published on the site. */
/** The byline on posts - derived from lib/people.ts so the bio has one source. */
const founder = getPerson("shaun-adams")!;
export const AUTHOR = { name: founder.name, bio: founder.bio, slug: founder.slug };
