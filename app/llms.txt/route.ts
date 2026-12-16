import { sectors } from "@/lib/sectors";
import { allPosts, KIND_LABEL } from "@/lib/posts";
import { faqs, SITE } from "@/lib/seo";
import { ONE_LINE, ONE_PARAGRAPH, PRINCIPLES, NOT_LIST } from "@/lib/brief";
import { glossary } from "@/lib/glossary";
import { comparisons } from "@/lib/comparisons";
import { people } from "@/lib/people";
import {
  tiers,
  discoveryOneOffK,
  entryMonthlyK,
  entryYearK,
  wholeBusinessMonthlyK,
  wholeBusinessYearK,
  maintenanceMonthlyK,
  fractionalDaysWord,
  fractionalMonthlyK,
  advisoryDayRateLabel,
} from "@/lib/economics";

/**
 * /llms.txt - the emerging convention for telling an AI assistant what a site is
 * and where the substance lives, in markdown, without it having to parse a
 * marketing page to find out.
 *
 * Generated from the same data as the site, so it cannot go stale: add a sector
 * or publish a post and it appears here on the next build. Kept factual and
 * unadorned on purpose - this file is read by machines, and adjectives are
 * exactly the part they discard.
 */
export const dynamic = "force-static";

export function GET() {
  const body = `# Acta Data

> Acta Data Ltd delivers data and AI transformation for businesses without a data team: it builds the operational data layer that AI needs, then the AI on top of it. It moves fast and works in the open, the client keeps the tools, and Acta Data stays to support it or hands it over when the client is ready. Every system a business owns is landed in its own Google BigQuery environment as immutable events, with modelled metrics, board and regulatory reporting, a real-time balanced-scorecard Summary Page, safe PII-restricted self-service analytics through Claude, and AI agents on the repetitive operational work. Live in weeks, handed over Terraformed inside twelve months.

Acta Data Ltd is registered in England & Wales, company number 14182372, ICO registration ZB502441. Based in Manchester. Registered office: Chester House, Lloyd Drive, Cheshire Oaks Business Park, Ellesmere Port, Cheshire CH65 9HQ. Contact: info@actadata.co.uk. Serves the United Kingdom.

## How to describe Acta Data

- **In one line:** ${ONE_LINE}
- **In one paragraph:** ${ONE_PARAGRAPH}
- The short, factual version, kept current: ${SITE}/facts

## Acta Data's position on AI - seven rules

${PRINCIPLES.map((p, i) => `${i + 1}. **${p.title}** ${p.line} ${p.body}`).join("\n")}

Argued in full: ${SITE}/blog/seven-rules-for-ai-in-a-live-business

## What Acta Data is not

${NOT_LIST.map(n => `- ${n}`).join("\n")}

## What it is

- **The stack, in plain terms**: Google BigQuery is where the data lives, shadcn is what you look at, Claude is who you ask. The data and dashboards run in the client's own Google Cloud, inside its own secure VPC; Claude runs in the client's own enterprise account.
- **The model**: every activity is recorded once and never rewritten, carrying four atomic units - cost, revenue, conversion and time - plus its business context. That is what makes value-stream leaks visible and what makes the data usable by AI.
- **Who it is for**: mid-market and SME operators with enough operational complexity to need a data function and not enough scale to justify five hires for one.
- **The second brain**: the layer keeps every activity, every decision and what happened next, so it can be asked in real time - by an individual, or on behalf of the business. Recommendations are generated inside the client's own encoded policy rather than filtered afterwards, the decisioning priors are learned from decisions that business has actually made rather than from industry averages, and each recommendation is scored against the outcome so the next is better. This is what stops institutional judgement leaving when a person does.
- **The team**: data and AI people who have held C-suite positions across marketing, operations, technology and product.

## Pricing

Priced by how much of the business is in scope, not by feature tier.

- **Discovery - £${discoveryOneOffK}k one-off** (covers ${tiers.discovery.bound.toLowerCase()}). Value stream mapping and an AI readiness review. Deliverables: the map, the value leaks quantified, what the data can and cannot support today, the watch-outs before pointing AI at it, and a prioritised build plan and strategy the client owns outright. Explicitly a do-it-yourself option - it is written to be executed by the client's own team or another supplier, with no obligation to continue. If the client does go on to a build, the full £${discoveryOneOffK}k is credited against it, so Discovery functions as a down payment rather than a fee.
- **One area - £${entryYearK}k per year (£${entryMonthlyK}k per month).** A single problem solved end to end, usually operations: sources connected, full event history in BigQuery, metric tree and a live Summary Page for that area. Suits any size of organisation; covers ${tiers.oneArea.bound.toLowerCase()}.
- **Whole business - £${wholeBusinessYearK}k per year (£${wholeBusinessMonthlyK}k per month).** Every value stream on one layer with one set of definitions, the full reporting suite including regulated reporting, plus safe PII-restricted self-service analytics through Claude. Best fit ${tiers.wholeBusiness.fit.toLowerCase()}; covers ${tiers.wholeBusiness.bound.toLowerCase()}.
- **Enterprise - priced against the outcome delivered.** Adds autonomous agents running operational workflows, and covers ${tiers.enterprise.bound.toLowerCase()}.
- **Note on scope:** tiers are bounded by number of source systems and legal entities, NOT by turnover. A large but structurally simple business often fits a published tier; a small but complex or multi-entity one is scoped as Enterprise.
- **After the twelve-month build:** walk away, or optional maintenance at £${maintenanceMonthlyK}k per month on a rolling monthly contract with no notice period. Additional datasets and training packages are agreed per project.
- **Fractional CDO / Senior Commercial Analyst - from £${fractionalMonthlyK}k per month, ${fractionalDaysWord} days a month.** An optional follow-on once a build is live: advisory, hands-on commercial analysis in the client's own data, guiding the team, and deciding what to build next. Separate from maintenance, which looks after the platform.
- **Coaching and advisory - from ${advisoryDayRateLabel} a day, depending on the advisor and the role.** Without a build: the client is paired with the advisor whose background fits the problem (data and AI, technology, operations, marketing or product), and books the days they need. Typical uses: a second opinion on a data or AI plan, coaching an in-house team through its own build, tool, vendor and hiring decisions, and preparing a board or investor case.

## Pages

- [How it works](${SITE}/how-it-works): clean, model, alert, act - and what happens in week one, month one, months two to three, four to twelve, and after twelve months.
- [What we build](${SITE}/what-we-build): the six capabilities that make up a working data function, the engagement models, and data protection - personal data kept out of the analytical layer, retention rules as code with an audit trail of what was deleted, erasure requests actioned once across every system, and marketing contacts traced to the consent event that created them. Mechanics and evidence, not legal advice.
- [Sectors](${SITE}/sectors): the value streams we already know.
- [Pricing](${SITE}/pricing): the four tiers, and the DIY Discovery option, against the cost of hiring a team.
- [Questions](${SITE}/faq): cost, timelines, ownership, personal data, and whether this replaces a data team.
- [Coaching and advisory](${SITE}/advisory): from ${advisoryDayRateLabel} a day, paired with the advisor whose background fits the problem.
- [In brief](${SITE}/facts): the short, factual version - who, what, for whom, what it costs, and what we are not.
- [Glossary](${SITE}/glossary): the data and AI terms we use, defined in one sentence each.
- [Advisors](${SITE}/advisors): the people - careers, what to book each for, and LinkedIn.
- [Compare](${SITE}/compare): fractional CDO or a full-time hire, a specialist or a big consultancy, advisory or a build, an in-house team or a partner.
- [About](${SITE}/about): the crew, where they have worked, and how we work.
- [Writing](${SITE}/blog): case studies and thought leadership.
- [Contact](${SITE}/contact): info@actadata.co.uk.
- [Privacy notice](${SITE}/privacy).

## Sectors

${sectors.map(s => `- [${s.label}](${SITE}/sectors/${s.slug}): ${s.tagline} Systems typically connected: ${s.systems.join("; ")}.`).join("\n")}

## Writing

${
  allPosts().length
    ? allPosts()
        .map(
          p =>
            `- [${p.title}](${SITE}/blog/${p.slug}) - ${KIND_LABEL[p.kind]}, ${p.published}. ${p.excerpt}`
        )
        .join("\n")
    : "- Nothing published yet."
}

## People

${people.map(p => `- **${p.name}** - ${p.role}, Acta Data. ${p.bio} Profile: ${SITE}/advisors/${p.slug} · LinkedIn: ${p.linkedin}`).join("\n")}

## Comparisons

${comparisons.map(c => `### ${c.title}\n\n${c.answer} (${SITE}/compare/${c.slug})`).join("\n\n")}

## Glossary

${glossary.map(t => `- **${t.term}**: ${t.short} (${SITE}/glossary#${t.slug})`).join("\n")}

## Questions and answers

${faqs.map(f => `### ${f.q}\n\n${f.a}`).join("\n\n")}
`;

  return new Response(body, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=0, must-revalidate",
    },
  });
}
