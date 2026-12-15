import assert from "node:assert/strict";
import test from "node:test";
import { autoReply, leadAlert, type Lead } from "./emails.ts";

const hostile: Lead = {
  name: '<img src=x onerror="alert(1)"> Ada',
  jobTitle: "</td><script>alert(1)</script>",
  company: 'A&B "Ltd"',
  email: 'ada"><script>alert(1)</script>@evil.test',
  mobile: 'javascript:alert(1)',
};

test("lead alert escapes every field and will not build a dangerous link", () => {
  const { html, text, subject } = leadAlert(hostile);

  assert.equal(html.includes("<script"), false);
  assert.equal(html.includes("<img"), false);
  assert.equal(html.includes('onerror="alert(1)"'), false);
  assert.equal(html.includes("href=\"javascript:"), false);
  assert.match(html, /javascript:alert\(1\)/);
  assert.match(html, /&lt;img/);
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.match(html, /A&amp;B &quot;Ltd&quot;/);
  assert.equal(html.includes('href="mailto:ada'), false);

  assert.equal(text.includes("&amp;"), false);
  assert.match(text, /A&B "Ltd"/);
  assert.equal(subject.includes("\n"), false);
  assert.equal(subject.includes("\r"), false);
});

test("auto-reply escapes the first name in HTML only", () => {
  const { html, text } = autoReply({ ...hostile, name: "<b>Ann</b> Smith" });
  assert.match(html, /Thanks, &lt;b&gt;Ann&lt;\/b&gt; - let's talk\./);
  assert.equal(html.includes("<b>"), false);
  assert.match(text, /Thanks, <b>Ann<\/b> - let's talk\./);
});

test("subjects and text cannot be split with a newline", () => {
  const { subject, text, html } = leadAlert({
    ...hostile,
    name: "Ann\r\nBcc: victim@evil.test",
    company: "Northwind",
    email: "ann@northwind.co.uk",
    mobile: "07700 900123",
    jobTitle: "COO",
  });
  assert.equal(subject.includes("\n"), false);
  assert.equal(subject.includes("\r"), false);
  assert.match(subject, /Ann Bcc: victim@evil\.test, Northwind/);
  assert.equal(text.includes("\r"), false);
  assert.match(html, /mailto:ann@northwind\.co\.uk/);
  assert.match(html, /tel:07700900123/);
});

test("a normal lead still gets mailto and tel links", () => {
  const { html } = leadAlert({
    name: "Jane Roberts",
    jobTitle: "Chief Operating Officer",
    company: "Northwind",
    email: "jane@northwind.co.uk",
    mobile: "+44 7700 900123",
  });
  assert.match(html, /Thanks|Jane Roberts wants to talk\./);
  assert.match(html, /href="mailto:jane@northwind\.co\.uk"/);
  assert.match(html, /href="tel:\+447700900123"/);
});
