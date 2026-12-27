// Run against the static output before Vercel can publish it.
import { readFileSync } from "node:fs";
import { strict as assert } from "node:assert";
const read = path => readFileSync("dist/" + path, "utf8");
const origin = "https://timeandpaytools.com";
const locs = xml => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
const pages = locs(read("sitemap-index.xml")).flatMap(map => locs(read(new URL(map).pathname.slice(1))));
assert(pages.includes(origin + "/"), "Homepage missing");
assert(!pages.includes(origin + "/contact/thanks/"), "Confirmation page in sitemap");
const titles = new Set(), descriptions = new Set();
for (const url of pages) {
  const path = new URL(url).pathname;
  assert.equal(new URL(url).origin,origin);
  const page = read(path.slice(1) + "index.html");
  assert(page.includes('rel="canonical" href="'+url+'"'), "Canonical mismatch on " + url);
  assert(!page.includes('content="noindex'), "Noindex in sitemap " + url);
  assert.equal(page.match(/<h1(?:\s|>)/g)?.length,1,url);
  for (const [set,key] of [[titles,page.match(/<title>([^<]+)<\/title>/)?.[1]],[descriptions,page.match(/name="description" content="([^"]+)"/)?.[1]]]) {
    assert(key && !set.has(key),"Missing or duplicate metadata on "+url);
    set.add(key);
  }
  for (const [,link] of page.matchAll(/<a\s[^>]*?href="(\/[^"]*)"/g)) {
    const to = new URL(link,origin);
    if (to.origin === origin && to.pathname.endsWith("/")) assert(pages.includes(origin+to.pathname), "Missing internal page "+link+" on "+path);
  }
}
console.log("Search checks passed for",pages.length,"pages");
