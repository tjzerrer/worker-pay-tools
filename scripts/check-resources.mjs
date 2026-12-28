import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
const read = file => readFileSync("dist/"+file,"utf8");
const keyFile = readdirSync("dist").find(x=>/^[a-f0-9]{32}\.txt$/.test(x));
assert(keyFile && read(keyFile)+".txt"===keyFile);
assert(read("index.html").includes('name="msvalidate.01"'));
const book=readFileSync("dist/downloads/work-hours.xlsx");
assert(book.length>5000 && book.toString("ascii",0,2)==="PK");
assert(read("widgets/pay.html").includes('content="noindex"'));
assert.equal(read("embed/index.html").match(/<iframe /g)?.length,7);
for (const name of ["weekly","biweekly"]) {
  const html=read("templates/"+name+"-timesheet/index.html");
  assert.equal(html.match(/<tbody\b/g)?.length,name==="weekly"?1:2);
  assert(html.includes("/downloads/work-hours.xlsx"));
}
const hashes={};
for (const [,url] of read("sitemap-0.xml").matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const path=new URL(url).pathname;
  const html=read(path.slice(1)+"index.html");
  const hash=createHash('sha256');
  if(html.includes('/downloads/work-hours.xlsx'))hash.update(book);
  if(path==='/embed/')hash.update(read('widgets/pay.html'));
  hashes[path]=hash.update(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,'').replace(/<style\b[^>]*>[\s\S]*?<\/style>/g,'').replace(/\s+data-astro-cid-[a-z0-9]+/g,"").replace(/\.[\w-]{8}\.(js|css)/g,'.$1')).digest("hex");
}
assert(Object.keys(hashes).length>=34);
writeFileSync("dist/search-release.json",JSON.stringify({revision:process.env.VERCEL_GIT_COMMIT_SHA||"local",hashes}));
console.log("Templates, widgets and production manifest verified");
