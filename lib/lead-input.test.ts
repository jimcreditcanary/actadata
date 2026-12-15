import assert from "node:assert/strict";
import test from "node:test";
import { FIELD_LIMITS, parseLead } from "./lead-input.ts";

const valid = {
  name: "Jane Roberts",
  jobTitle: "Chief Operating Officer",
  company: "Northwind",
  email: "jane@northwind.co.uk",
  mobile: "07700 900123",
};

test("accepts a normal enquiry and strips control characters", () => {
  const parsed = parseLead({ ...valid, name: " Jane\r\nRoberts " });
  assert.equal(parsed.ok, true);
  if (parsed.ok) assert.equal(parsed.lead.name, "Jane Roberts");
});

test("rejects an empty field, an over-long field, a broken email and a broken mobile", () => {
  assert.equal(parseLead({ ...valid, company: "  " }).ok, false);

  const longName = parseLead({ ...valid, name: "A".repeat(FIELD_LIMITS.name + 1) });
  assert.equal(longName.ok, false);
  if (!longName.ok) assert.match(longName.error, /shorten the name/);

  const injected = parseLead({ ...valid, email: 'a"onmouseover="x"@evil.test' });
  assert.equal(injected.ok, false);
  if (!injected.ok) assert.match(injected.error, /email address/);

  const mobile = parseLead({ ...valid, mobile: "<script>alert(1)</script>" });
  assert.equal(mobile.ok, false);
  if (!mobile.ok) assert.match(mobile.error, /mobile number/);
});

test("does not reflect the submitted value in the error", () => {
  const parsed = parseLead({ ...valid, email: "<script>alert(1)</script>@x.co" });
  assert.equal(parsed.ok, false);
  if (!parsed.ok) assert.equal(parsed.error.includes("<script>"), false);
});
