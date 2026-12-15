import { createHash } from "node:crypto";

/**
 * Caps how many lead emails one caller can trigger.
 *
 * Two layers, because the route runs on Vercel serverless:
 *   1. A synchronous counter in this instance. Node runs one request at a
 *      time until the next await, so this count cannot be raced inside the
 *      process. It is the hard cap for a single instance.
 *   2. On Vercel (VERCEL=1), the same windows are also stored in the Runtime
 *      Cache via @vercel/functions. That cache is shared by instances in a
 *      region and is part of the platform, so it does not add a paid store
 *      such as Upstash. The cache has no atomic increment: a burst of
 *      parallel requests can under-count. The per-instance cap still holds,
 *      and a steady stream from many instances in one region is limited.
 *      Outside Vercel the shared layer is skipped. If the cache errors, this
 *      fails open on that layer only, so a cache outage does not drop a lead
 *      that the instance cap would still allow.
 *
 * The client address comes from Vercel's own headers. Vercel overwrites
 * X-Forwarded-For, so a caller cannot pick a fresh bucket by sending their
 * own IP. There is no client-supplied IP field.
 */

const HOUR = 60 * 60;
const DAY = 24 * HOUR;

export const LEAD_LIMITS = {
  ipPerHour: 8,
  emailPerDay: 3,
  globalPerHour: 30,
  globalPerDay: 80,
} as const;

export type RateDecision = { ok: true } | { ok: false; retryAfterSeconds: number };

export type SharedCounter = {
  /** Returns the new count, or null when the shared store cannot be used. */
  increment(key: string, ttlSeconds: number): Promise<number | null>;
};

type Bucket = { count: number; expiresAt: number };

const rules = [
  { scope: "ip", limit: LEAD_LIMITS.ipPerHour, windowSeconds: HOUR, id: (ip: string, _email: string) => ip },
  { scope: "email", limit: LEAD_LIMITS.emailPerDay, windowSeconds: DAY, id: (_ip: string, email: string) => email },
  { scope: "global-hour", limit: LEAD_LIMITS.globalPerHour, windowSeconds: HOUR, id: () => "all" },
  { scope: "global-day", limit: LEAD_LIMITS.globalPerDay, windowSeconds: DAY, id: () => "all" },
];

function digest(value: string): string {
  return createHash("sha256").update(value).digest("hex").slice(0, 24);
}

function bucketStart(now: number, windowSeconds: number): number {
  const windowMs = windowSeconds * 1000;
  return now - (now % windowMs);
}

function retryAfter(now: number, windowSeconds: number): number {
  const windowMs = windowSeconds * 1000;
  const remainingMs = windowMs - (now % windowMs);
  return Math.max(1, Math.ceil(remainingMs / 1000));
}

function remember(store: Map<string, Bucket>, key: string, expiresAt: number, now: number): number {
  const existing = store.get(key);
  const count = existing && existing.expiresAt > now ? existing.count + 1 : 1;
  store.set(key, { count, expiresAt });
  if (store.size > 500) {
    for (const [storedKey, row] of store) {
      if (row.expiresAt <= now) store.delete(storedKey);
    }
  }
  return count;
}

/**
 * Runtime Cache counter. The stored name is a fixed label so the raw key,
 * which is already a hash, is not what shows up in the cache dashboard.
 * A throw or a bad read fails open (null) for this layer.
 */
export function vercelSharedCounter(): SharedCounter {
  return {
    async increment(key, ttlSeconds) {
      try {
        const { getCache } = await import("@vercel/functions");
        const cache = getCache({ namespace: "lead-rate" });
        const raw = await cache.get(key);
        const current = typeof raw === "number" && Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 0;
        const next = current + 1;
        await cache.set(key, next, { ttl: ttlSeconds, name: "lead-rate" });
        return next;
      } catch (err) {
        console.error("Lead rate-limit cache failed", err);
        return null;
      }
    },
  };
}

export function createLeadRateLimiter(shared: SharedCounter | null) {
  const local = new Map<string, Bucket>();

  return {
    async check(input: { ip: string; email: string; now?: number }): Promise<RateDecision> {
      const now = input.now ?? Date.now();
      const ip = input.ip.trim() || "unknown";
      const email = input.email.trim().toLowerCase();

      for (const rule of rules) {
        const start = bucketStart(now, rule.windowSeconds);
        const key = `${rule.scope}:${digest(rule.id(ip, email))}:${start}`;
        const expiresAt = start + rule.windowSeconds * 1000;
        const localCount = remember(local, key, expiresAt, now);
        const sharedCount = shared ? await shared.increment(key, rule.windowSeconds) : null;
        const used = Math.max(localCount, sharedCount ?? 0);
        if (used > rule.limit) {
          return { ok: false, retryAfterSeconds: retryAfter(now, rule.windowSeconds) };
        }
      }

      return { ok: true };
    },
  };
}

let production: ReturnType<typeof createLeadRateLimiter> | null = null;

/** The limiter the route uses. Shared across warm invocations of this instance. */
export function leadRateLimiter(): ReturnType<typeof createLeadRateLimiter> {
  if (!production) {
    production = createLeadRateLimiter(process.env.VERCEL === "1" ? vercelSharedCounter() : null);
  }
  return production;
}

const IP_TOKEN = /^[0-9a-fA-F:.]{2,64}$/;

/**
 * Platform client IP. Prefers the header Vercel sets and will not let a
 * proxy in front replace. Falls back to a single shared bucket when the
 * header is missing or not an IP, so a junk value cannot mint a new limit.
 */
export function clientIp(req: Request): string {
  const header =
    req.headers.get("x-vercel-forwarded-for") ??
    req.headers.get("x-real-ip") ??
    req.headers.get("x-forwarded-for") ??
    "";
  const first = header.split(",")[0]?.trim() ?? "";
  if (!IP_TOKEN.test(first)) return "unknown";
  return first;
}
