/**
 * The data and AI glossary (Dec 2026) - the terms Acta Data uses, defined in
 * our own words. One source for the /glossary page, its DefinedTermSet schema
 * and llms.txt.
 *
 * Written for extraction: each `short` is one self-contained sentence that
 * answers "what is X" on its own, because that is the sentence an AI assistant
 * lifts. `long` adds our position - the part that makes it ours rather than a
 * dictionary entry. No figures and no client facts in any entry.
 */
export type GlossaryTerm = {
  slug: string;
  term: string;
  short: string;
  long: string;
  /** Where we go into it properly. */
  see?: { href: string; label: string };
};

export const glossary: GlossaryTerm[] = [
  {
    slug: "ai-readiness",
    term: "AI readiness",
    short:
      "AI readiness is whether a business's data can support AI safely: consistent definitions, a reliable history of what happened, and a clear boundary around personal data.",
    long:
      "It is a property of the data, not of the licences you have bought. A business with the best model and four meanings of “active customer” is not ready; one with a modest model and one agreed definition is. We test it with three questions: does the same question get the same answer a month apart, can you say what changed this week without rebuilding a spreadsheet, and do you know where your personal data is.",
    see: { href: "/blog/quality-data-before-agents", label: "Quality data first. Then the agents." },
  },
  {
    slug: "data-layer",
    term: "Data layer",
    short:
      "A data layer is one place where every system a business runs is connected, its activity recorded, and its definitions written down as code - so every report, dashboard and AI agent reads the same facts.",
    long:
      "It replaces the folder of spreadsheets that each answer one question. We build it in the client's own Google BigQuery, so it belongs to them, and we build it before any AI - because it is the part that makes the AI trustworthy, and the part that keeps paying off when the model changes.",
    see: { href: "/blog/your-data-team-is-a-folder", label: "Your data team is a folder on a shared drive" },
  },
  {
    slug: "event-history",
    term: "Event history",
    short:
      "An event history is a record of everything that happened in a business - each order, payment, call or decision - stored once, with the time it happened, and never overwritten.",
    long:
      "Most operational systems store only the current state: today's balance, today's status. An event history keeps how it got there. That is what turns an argument about whose number is right into a query, and what lets an AI reason about cause rather than guess from a snapshot.",
    see: { href: "/blog/drowning-in-reconciliation", label: "Drowning in reconciliation" },
  },
  {
    slug: "point-in-time-reporting",
    term: "Point-in-time reporting",
    short:
      "Point-in-time reporting is the ability to reproduce any figure exactly as it stood at a past date - last month-end, last quarter - rather than only as it stands today.",
    long:
      "Without it, nothing can be trended, and every regulatory or board question about the past starts with a rebuild. Where a system only holds today's position, we reconstruct the history from its events, so trends exist where before there was only a snapshot.",
    see: { href: "/blog/point-in-time-reporting-in-three-months", label: "The Digital DRA case study" },
  },
  {
    slug: "governed-definitions",
    term: "Governed definitions",
    short:
      "Governed definitions are business terms - revenue, an active customer, a completed case - defined once, in code, and used by every report and every AI tool that touches the data.",
    long:
      "Often called a semantic layer. The engineering is simple; the hard part is the meeting where sales, finance and operations agree what a word means. Once it is written down, two people can still disagree about what to do, but no longer about what happened.",
  },
  {
    slug: "metric-tree",
    term: "Metric tree",
    short:
      "A metric tree is one business goal broken down, level by level, into the measures that drive it, until every number has an owner and a lever someone can pull.",
    long:
      "It is the agreed map of how every number rolls up - profitable growth into revenue, cost and quality, and each of those into the operational measures beneath. A dashboard without one shows numbers; with one, it shows which number to change.",
    see: { href: "/what-we-build", label: "What we build" },
  },
  {
    slug: "value-stream-mapping",
    term: "Value stream mapping",
    short:
      "Value stream mapping traces how value moves through a business end to end - from the first contact to the cash collected - and records what each step costs, earns, converts and how long it takes.",
    long:
      "Departmental reports are each right about their own stage, and the value leaks in the hand-offs between them. Mapping the whole stream is how those leaks become visible, and how you put a value on fixing each one before committing anybody to it.",
    see: { href: "/blog/cost-revenue-conversion-time", label: "Cost, revenue, conversion, time" },
  },
  {
    slug: "four-atomic-units",
    term: "The four atomic units",
    short:
      "Cost, revenue, conversion and time: the four measures that, recorded against every activity in a business, are enough to describe almost any operation and show where its value leaks.",
    long:
      "Everything else - channel, product, region, team - is context layered on top. Measure all four on the same activities, in the same units, and the whole business can be cut the same way with the totals still agreeing.",
    see: { href: "/blog/cost-revenue-conversion-time", label: "Cost, revenue, conversion, time" },
  },
  {
    slug: "ai-agent",
    term: "AI agent (in operations)",
    short:
      "An operational AI agent is software that does a repetitive piece of operational work - chasing, flagging, matching, routing - on top of governed data, and hands the exceptions that need judgement to a person.",
    long:
      "Agents are the last step, not the first. On a well-defined event history they are reasoning over facts and are genuinely useful; on unchecked data they guess confidently, and every output needs a person to check it - which is the cost they were meant to remove.",
    see: { href: "/blog/quality-data-before-agents", label: "Quality data first. Then the agents." },
  },
  {
    slug: "second-brain",
    term: "Second brain (for a business)",
    short:
      "A business's second brain is a data layer that remembers every activity, every decision and what happened next, and can be asked about it in plain English.",
    long:
      "It keeps institutional judgement when people leave, and gives new joiners the whole history rather than a handover document. Its recommendations are generated inside the business's own policy, learned from decisions it has actually made, and scored against what happened next - so it improves.",
    see: { href: "/what-we-build", label: "What we build" },
  },
  {
    slug: "next-best-action",
    term: "Next best action",
    short:
      "Next best action is a recommendation, made while a decision is still live, of what to do next for a given customer, case or account - drawn from what has worked before.",
    long:
      "A monthly pack tells you what you should have done. A next best action arrives while the case is still open and the customer still on the phone - and is only safe when it is generated inside your policy rather than filtered after the fact.",
  },
  {
    slug: "pii-at-ingest",
    term: "Personal data obscured at ingest",
    short:
      "Obscuring personal data at ingest means names, contact details and other identifiers are removed or masked as data enters the analytical layer, so they never reach reports or AI prompts.",
    long:
      "Data minimisation built into the architecture rather than configured on top. It is what makes self-service AI analytics safe to open up: a model cannot leak what was never there. It is also why read access with personal data excluded is all we ever ask for.",
  },
  {
    slug: "self-service-analytics",
    term: "Self-service analytics with Claude",
    short:
      "Self-service analytics with Claude lets anyone in a business ask a question about its data in plain English and get an answer from the governed data layer, without an analyst or a ticket.",
    long:
      "It only works on governed definitions - otherwise the same question gets different answers. We run it in the client's own Claude enterprise account, with personal data kept out and limits a risk team can sign off.",
  },
  {
    slug: "marketing-mix-modelling",
    term: "Marketing mix modelling (MMM)",
    short:
      "Marketing mix modelling is a statistical method that estimates how much of an outcome, such as revenue, each channel's spend explains over time - including channels that never produce a click.",
    long:
      "It accounts for carryover (spend that keeps working for weeks) and saturation (each extra pound doing less), and answers the budget question attribution cannot: if we move money from here to there, what happens to the number?",
    see: { href: "/blog/attribution-versus-marketing-mix-modelling", label: "Attribution vs marketing mix modelling" },
  },
  {
    slug: "data-driven-attribution",
    term: "Data-driven attribution (DDA)",
    short:
      "Data-driven attribution shares the credit for each conversion among the tracked touchpoints that preceded it, learning the split from real customer journeys rather than a fixed rule such as last click.",
    long:
      "Markov chain models are a common method: they ask how many conversions would be lost if a touchpoint were removed from every path. Attribution answers which touch got the credit - not what caused the sale, which is a mix model's question.",
    see: { href: "/blog/attribution-versus-marketing-mix-modelling", label: "Attribution vs marketing mix modelling" },
  },
  {
    slug: "fractional-data-leadership",
    term: "Fractional data leadership",
    short:
      "Fractional data leadership is a senior data leader - a CDO or COO - working part-time for a business that needs the judgement but not a full-time hire.",
    long:
      "The decisions that shape a data function are front-loaded: what to measure, how to structure it, what to build first. A fractional leader makes them, hires the team, and works towards the day the business no longer needs them.",
    see: { href: "/blog/data-leader-before-data-team", label: "You need a data leader before you need a data team" },
  },
  {
    slug: "summary-page",
    term: "Summary Page",
    short:
      "The Summary Page is a single, real-time page showing a whole business against target - a balanced scorecard across finance, customer, operations and people, with the three things that need attention today.",
    long:
      "Its RAG status is derived from the metric tree rather than typed in by hand, and its objectives are tracked against pace. Clear one item and the next moves up.",
    see: { href: "/what-we-build", label: "What we build" },
  },
  {
    slug: "consumer-duty-mi",
    term: "Consumer Duty MI",
    short:
      "Consumer Duty MI is the management information a UK financial services firm uses to evidence good customer outcomes under the FCA's Consumer Duty, across products, price and value, understanding and support.",
    long:
      "Too often it is assembled by hand once a year. Built on an event history with point-in-time reporting, it becomes standing monthly measurement with an audit trail behind every figure.",
    see: { href: "/sectors/consumer-credit", label: "Consumer credit" },
  },
];
