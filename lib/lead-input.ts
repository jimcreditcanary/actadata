import type { Lead } from "./emails";

/**
 * Limits for the public lead form. Long enough for real names, titles and
 * international numbers, short enough that a submission cannot stuff a
 * payload into the email we send.
 */
export const FIELD_LIMITS = {
  name: 100,
  jobTitle: 100,
  company: 150,
  email: 254,
  mobile: 30,
} as const;

const LABELS: Record<keyof typeof FIELD_LIMITS, string> = {
  name: "name",
  jobTitle: "job title",
  company: "company",
  email: "email",
  mobile: "mobile",
};

/** Same allowlist the mailto link uses. Rejects quotes, angles and spaces. */
const EMAIL = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

export type ParsedLead = { ok: true; lead: Lead } | { ok: false; error: string };

function clean(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001F\u007F\u2028\u2029]/g, " ").replace(/\s+/g, " ").trim();
}

function digitCount(value: string): number {
  return value.replace(/\D/g, "").length;
}

/** Turn a request body into a lead, or a message the form can show. */
export function parseLead(body: Record<string, unknown>): ParsedLead {
  const lead: Lead = {
    name: clean(body.name),
    jobTitle: clean(body.jobTitle),
    company: clean(body.company),
    email: clean(body.email),
    mobile: clean(body.mobile),
  };

  const missing = (Object.keys(lead) as (keyof Lead)[]).filter(key => !lead[key]);
  if (missing.length) {
    return { ok: false, error: "Please fill in every field." };
  }

  for (const key of Object.keys(FIELD_LIMITS) as (keyof typeof FIELD_LIMITS)[]) {
    if (lead[key].length > FIELD_LIMITS[key]) {
      return { ok: false, error: `Please shorten the ${LABELS[key]}.` };
    }
  }

  if (!EMAIL.test(lead.email)) {
    return { ok: false, error: "That email address doesn't look right." };
  }

  if (!/^[+0-9][0-9 ().-]{6,29}$/.test(lead.mobile) || digitCount(lead.mobile) < 7 || digitCount(lead.mobile) > 15) {
    return { ok: false, error: "That mobile number doesn't look right." };
  }

  return { ok: true, lead };
}
