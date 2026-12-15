import assert from "node:assert/strict";
import test from "node:test";
import { LEAD_LIMITS, clientIp, createLeadRateLimiter, type SharedCounter } from "./lead-rate-limit.ts";

const NOW = 1_700_000_000_000;

function ip(n: number): string {
  return `203.0.113.${n}`;
}

test("an IP is limited, and a different IP is not", async () => {
  const limiter = createLeadRateLimiter(null);
  for (let n = 0; n < LEAD_LIMITS.ipPerHour; n += 1) {
    const decision = await limiter.check({ ip: ip(1), email: `person${n}@northwind.co.uk`, now: NOW });
    assert.equal(decision.ok, true);
  }
  const blocked = await limiter.check({ ip: ip(1), email: "extra@northwind.co.uk", now: NOW });
  assert.equal(blocked.ok, false);
  if (!blocked.ok) assert.ok(blocked.retryAfterSeconds >= 1);

  const other = await limiter.check({ ip: ip(2), email: "other@northwind.co.uk", now: NOW });
  assert.equal(other.ok, true);
});

test("the same recipient is limited across IPs, including case differences", async () => {
  const limiter = createLeadRateLimiter(null);
  for (let n = 0; n < LEAD_LIMITS.emailPerDay; n += 1) {
    const email = n === 0 ? "Victim@Example.co.uk" : "victim@example.co.uk";
    const decision = await limiter.check({ ip: ip(10 + n), email, now: NOW });
    assert.equal(decision.ok, true);
  }
  const blocked = await limiter.check({ ip: ip(20), email: "VICTIM@example.co.uk", now: NOW });
  assert.equal(blocked.ok, false);
});

test("a global hourly cap holds when every IP and recipient is unique", async () => {
  const limiter = createLeadRateLimiter(null);
  for (let n = 0; n < LEAD_LIMITS.globalPerHour; n += 1) {
    const decision = await limiter.check({
      ip: ip((n % 250) + 1),
      email: `lead${n}@example.co.uk`,
      now: NOW,
    });
    assert.equal(decision.ok, true, `request ${n} should be allowed`);
  }
  const blocked = await limiter.check({ ip: ip(250), email: "overflow@example.co.uk", now: NOW });
  assert.equal(blocked.ok, false);
});

test("a fixed window opens again after it ends", async () => {
  const limiter = createLeadRateLimiter(null);
  for (let n = 0; n < LEAD_LIMITS.ipPerHour; n += 1) {
    await limiter.check({ ip: ip(1), email: `person${n}@northwind.co.uk`, now: NOW });
  }
  const blocked = await limiter.check({ ip: ip(1), email: "extra@northwind.co.uk", now: NOW });
  assert.equal(blocked.ok, false);
  const later = await limiter.check({
    ip: ip(1),
    email: "later@northwind.co.uk",
    now: NOW + 60 * 60 * 1000,
  });
  assert.equal(later.ok, true);
});

test("a shared counter can deny a request the local counter would allow", async () => {
  const shared: SharedCounter = {
    async increment() {
      return LEAD_LIMITS.globalPerHour + 1;
    },
  };
  const limiter = createLeadRateLimiter(shared);
  const decision = await limiter.check({ ip: ip(1), email: "jane@northwind.co.uk", now: NOW });
  assert.equal(decision.ok, false);
});

test("a shared-cache failure does not block a lead the instance would allow", async () => {
  const shared: SharedCounter = {
    async increment() {
      return null;
    },
  };
  const limiter = createLeadRateLimiter(shared);
  const decision = await limiter.check({ ip: ip(1), email: "jane@northwind.co.uk", now: NOW });
  assert.equal(decision.ok, true);
});

test("client IP comes from the platform header, and junk shares one bucket", () => {
  const preferred = new Request("https://actadata.co.uk/api/lead", {
    headers: {
      "x-vercel-forwarded-for": "203.0.113.5, 198.51.100.1",
      "x-forwarded-for": "198.51.100.9",
    },
  });
  assert.equal(clientIp(preferred), "203.0.113.5");

  const junk = new Request("https://actadata.co.uk/api/lead", {
    headers: { "x-forwarded-for": "not an ip <script>" },
  });
  const missing = new Request("https://actadata.co.uk/api/lead");
  assert.equal(clientIp(junk), "unknown");
  assert.equal(clientIp(missing), "unknown");
});
