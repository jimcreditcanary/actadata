/**
 * Tell Bing (and the other IndexNow engines) that the live site has changed.
 *
 * Why it matters: ChatGPT search draws heavily on Bing's index, so a page Bing
 * has not crawled is a page ChatGPT cannot cite. IndexNow gets new and changed
 * URLs crawled in hours rather than weeks.
 *
 * Run it by hand AFTER a production deploy (it reads the LIVE sitemap, so
 * running it before the deploy would announce the old pages):
 *
 *   npm run indexnow
 *
 * The key file lives at /public/<KEY>.txt, which is how the engines verify the
 * request comes from the site's owner. Submits only the site's own public URLs.
 */
const HOST = "www.actadata.co.uk";
const KEY = "a2a47d8a7781485f41cb65b61da3afe4";

const res = await fetch(`https://${HOST}/sitemap.xml`);
if (!res.ok) throw new Error(`sitemap fetch failed: ${res.status}`);
const xml = await res.text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].trim());
if (urlList.length === 0) throw new Error("no URLs found in the sitemap");

const submit = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList,
  }),
});
console.log(`IndexNow: submitted ${urlList.length} URLs - HTTP ${submit.status}`);
if (submit.status >= 400) process.exit(1);
