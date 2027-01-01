/**
 * Advisor profiles (Dec 2026) - /advisors and /advisors/[slug].
 *
 * Why: when someone asks an AI assistant for a data or AI advisor, it recommends
 * PEOPLE, with a background it can cite. A named profile with a verifiable career
 * and a LinkedIn link (Person schema, sameAs) is what lets it do that. One entry
 * here feeds the profile page, the author box and Article author on posts, the
 * Organization `founder`, llms.txt and llms-full.txt.
 *
 * Rules: only what the person has supplied or approved - every line below is
 * from the person's own LinkedIn profile, as supplied by Shaun (Dec 2026). No personal contact details
 * (enquiries go to the company). Credit Canary appears ONLY as Shaun's CTO role
 * line in his career (added at his request, Dec 2026) - no note, and NO Credit
 * Canary client work anywhere on this site. Leave `photo` unset until there is a real file in
 * /public/people/ - the page falls back to initials.
 */

/** Kept local (not imported from lib/seo) so seo.ts can import this file. */
const SITE = "https://www.actadata.co.uk";

export type Person = {
  slug: string;
  name: string;
  /** schema.org jobTitle - the role at Acta Data. */
  role: string;
  /** One line under the name. */
  headline: string;
  location: string;
  linkedin: string;
  /** Path under /public, e.g. "/people/shaun-adams.jpg". */
  photo?: string;
  /** Two sentences - the author box under every post, and the schema description. */
  bio: string;
  /** SERP-length (<=160 chars) version of `bio` for the profile's meta description. */
  metaDescription?: string;
  summary: string[];
  /** What to book this advisor for. Also schema knowsAbout. */
  expertise: string[];
  career: { org: string; role: string; years: string; note?: string }[];
  /** Optional, and empty renders nothing. */
  beyond?: string[];
  education?: { name: string; detail: string };
};

export const people: Person[] = [
  {
    slug: "shaun-adams",
    name: "Shaun Adams",
    role: "Founder and Principal Consultant",
    headline: "Founder of Acta Data · Fractional Chief Technology and Data Officer",
    location: "Manchester, United Kingdom",
    linkedin: "https://www.linkedin.com/in/ssadams86/",
    bio: "Shaun Adams is the founder and principal consultant of Acta Data, and works as a fractional chief technology and data officer. He has headed data, analytics and insight in-house at Auden, Slater and Gordon and Better Bathrooms, and began his career as a geologist - mapping rock before he mapped value streams.",
    metaDescription:
      "Shaun Adams, founder of Acta Data and a fractional CTO and CDO. He has headed data, analytics and insight at Auden, Slater and Gordon and Better Bathrooms.",
    summary: [
      "Shaun founded Acta Data in 2022 and is its principal consultant. For the last six years he has worked at the forefront of AI and technology in financial services. He has spent more than 15 years turning data into decisions - as a head of data in-house, as a marketing data scientist in a global media network, and in commercial finance at Booker Group - across mining, retail, wholesale, media, legal services, SaaS and financial services.",
      "He started as a geologist: mapping rock faces underground in Greenland and running a gold exploration programme in the Surinamese rainforest. The habit carried over. He maps how value actually moves through a business before deciding what to measure, organises measurement around the customer, and would rather retire a hundred single-use dashboards and manual reports than add one.",
      "In-house, he has built data functions from nothing: the first data scientist under the CEO at Better Bathrooms, then Head of Data Science with a data warehouse, engineering and insight team built from scratch; at Slater and Gordon, one source of truth across a string of acquisitions, and attributed return on customer acquisition shown for the first time in the firm's history; then Head of Data, Analytics and Insight at Auden.",
    ],
    expertise: [
      "Data strategy and fractional data leadership",
      "Value stream mapping and metric trees",
      "Data layer architecture on Google BigQuery",
      "Marketing attribution and customer acquisition ROI",
      "Customer segmentation and personas",
      "Commercial finance, margin and supplier terms",
      "AI readiness, Claude and AI agents",
      "Building and hiring a first data team",
    ],
    career: [
      {
        org: "Acta Data",
        role: "Founder and Principal Consultant",
        years: "2022 - present",
      },
      {
        org: "Credit Canary",
        role: "Chief Technology Officer",
        years: "2022 - present",
      },
      {
        org: "Auden",
        role: "Head of Data, Analytics and Insight",
        years: "2019 - 2022",
      },
      {
        org: "Slater and Gordon Lawyers (UK)",
        role: "Head of Customer Insight and Analytics",
        years: "2018 - 2019",
        note: "Consolidated the data of several acquisitions into one source of truth for the customer value stream; demonstrated attributed ROI on customer acquisition for the first time in the firm's history; first customer segmentation and persona build.",
      },
      {
        org: "Better Bathrooms",
        role: "Head of Data Science",
        years: "2016 - 2018",
        note: "First data scientist, reporting to the CEO; promoted to Head of Data Science within the year. Built the data engineering, insight team and data warehouse from scratch, and a measurement programme across the operational value streams.",
      },
      {
        org: "Booker Group",
        role: "Commercial Finance Manager",
        years: "2015 - 2016",
        note: "Managed commercial gross for the Fresh Produce department, over £900m in annual sales. Built an automated accrual tracker that uncovered £500k of unclaimed accruals across more than £40m of supplier terms.",
      },
      {
        org: "Dentsu Aegis Network",
        role: "Marketing Data Scientist",
        years: "2014 - 2015",
        note: "Attribution modelling, market segmentation and geospatial analysis across the network's agencies.",
      },
      {
        org: "Mining and mineral exploration",
        role: "Geologist, then founder and principal geoscientist",
        years: "2009 - 2014",
        note: "Mine geologist and assay laboratory manager in Greenland; in-country lead on a multi-year gold exploration programme in Suriname; projects in Brazil, Paraguay, North Macedonia, Trinidad and Tobago and California.",
      },
    ],
    beyond: [
      "Board trustee at Spoons, the neonatal charity, since 2024.",
      "Runs for 79 days every year for neonatal care - over £20,000 raised so far.",
      "Board of advisors and mentor, Data Action Mentor, since 2023.",
      "Business mentor on the University of Manchester's Manchester Gold programme, 2012 - 2023.",
    ],
    education: {
      name: "The University of Manchester",
      detail: "Master of Earth Sciences (MEarthSci), Geological and Earth Sciences",
    },
  },
  {
    slug: "bruno-thompson",
    name: "Bruno Thompson",
    role: "Consultant",
    headline: "Operator, strategist and founder · former McKinsey & Company",
    location: "United Kingdom",
    linkedin: "https://www.linkedin.com/in/bruno-thompson/",
    bio: "Bruno Thompson is a consultant with Acta Data. A former McKinsey & Company consultant, he has been Head of Operations at Trouva, Chief of Staff to the CEO at flatfair through its Series A, and co-founder and CEO of The Battery Recycling Company.",
    metaDescription:
      "Bruno Thompson: ex-McKinsey, Head of Operations at Trouva, Chief of Staff at flatfair, co-founder and CEO of The Battery Recycling Company.",
    summary: [
      "Bruno is an operator and strategist who has worked at every stage of a company: advising large FMCG and retail businesses at McKinsey & Company, scaling two high-growth start-ups, and founding his own. He has consulted independently since 2021, and with Acta Data since 2025.",
      "At Trouva, ranked among Europe's fastest-growing tech businesses, he scaled customer operations - logistics, customer service, payments and fraud prevention - through months of double-digit growth and trading peaks of up to five times normal volume. He took the collection network from 200 points in one country to more than 450 in five, drove NPS above 70, and negotiated the international UPS contract that became the backbone of the business.",
      "As Chief of Staff to the CEO at flatfair, a fintech for the UK rental market, he helped raise a Series A from investors including Index Ventures and grow the team from six to more than sixty in eighteen months. He then co-founded The Battery Recycling Company through Carbon13's venture-building programme, raising more than £300k of pre-seed capital to take a direct-recycling process for lithium-ion batteries from idea to proven concept.",
    ],
    expertise: [
      "Scaling operations through rapid growth",
      "Logistics, 3PL and delivery networks",
      "Customer service, NPS and payment fraud",
      "Strategy, planning and chief-of-staff work",
      "Fundraising, boards and investor relations",
      "FMCG category, assortment and retail growth",
      "Building and scaling teams",
      "Start-up and venture leadership",
    ],
    career: [
      { org: "Acta Data", role: "Consultant", years: "2025 - present" },
      { org: "Independent", role: "Consultant", years: "2021 - present" },
      {
        org: "The Battery Recycling Company, through Carbon13",
        role: "Co-founder and CEO",
        years: "2022 - 2024",
        note: "Raised more than £300k of pre-seed capital to develop a direct-recycling product for LFP and NMC batteries from idea to proven concept. Won Carbon13's investment and its Frank Knowles Prize, for the team that gave the most support to the other companies in the programme.",
      },
      {
        org: "flatfair",
        role: "Chief of Staff to the CEO; previously Strategy Lead",
        years: "2018 - 2021",
        note: "Joined post-seed. Set and ran the strategy to scale, including a Series A from investors including Index Ventures, and grew the team from 6 to 60+ in 18 months while managing the financial, legal and people risks; worked across the founders, the board, investors and the legal and finance teams.",
      },
      {
        org: "Trouva",
        role: "Head of Operations",
        years: "2017 - 2018",
        note: "Scaled logistics, customer service and payments and fraud prevention through monthly double-digit growth; grew the 3PL collection network from 200 points in one country to 450+ in five; launched express delivery; drove NPS above 70; negotiated the international UPS contract. Trouva later exited to Made.com.",
      },
      {
        org: "McKinsey & Company",
        role: "Specialist (Associate); previously Business Analyst",
        years: "2013 - 2016",
        note: "Projects in the Consumer & Growth and Marketing & Sales practices, for FMCG suppliers, B2C and B2B retailers and chemicals businesses. Won an internal innovation award for a product that became part of the Growth, Marketing & Sales practice's technology backbone.",
      },
      {
        org: "Kantar Consulting",
        role: "Consultant",
        years: "2011 - 2012",
        note: "FMCG category consultant: developed and embedded assortment models with clients across EMEA.",
      },
    ],
  },
];

export const getPerson = (slug: string) => people.find(p => p.slug === slug);
export const personByName = (name?: string) => people.find(p => p.name === name);
export const personUrl = (p: Person) => `${SITE}/advisors/${p.slug}`;
export const personId = (p: Person) => `${personUrl(p)}#person`;

/** The schema.org Person node - one shape everywhere it is referenced. */
export const personSchema = (p: Person, orgId: string) => ({
  "@type": "Person",
  "@id": personId(p),
  name: p.name,
  url: personUrl(p),
  jobTitle: p.role,
  description: p.bio,
  worksFor: { "@id": orgId },
  sameAs: [p.linkedin],
  ...(p.photo ? { image: `${SITE}${p.photo}` } : {}),
  homeLocation: { "@type": "Place", name: p.location },
  ...(p.education ? { alumniOf: { "@type": "CollegeOrUniversity", name: p.education.name } } : {}),
  knowsAbout: p.expertise,
});
