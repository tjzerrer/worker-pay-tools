import {readFileSync, readdirSync, existsSync, writeFileSync} from 'node:fs';
import {setTimeout as wait} from 'node:timers/promises';
import assert from 'node:assert/strict';
const origin="https://timeandpaytools.com", cache=".last-indexnow.json";
const keyFile=readdirSync("public").find(x=>/^[a-f0-9]{32}\.txt$/.test(x));
const key=readFileSync("public/"+keyFile,"utf8");
assert.equal(key+".txt",keyFile);
const sha=process.env.GITHUB_SHA;
assert(/^[0-9a-f]{40}$/.test(sha));
async function get(path){
  const r=await fetch(origin+path,{redirect:"error",signal:AbortSignal.timeout(10000)});
  if(!r.ok)throw Error("HTTP "+r.status);
  return r.text();
}
let release;
for(let i=0;i<30;i++){
  try{
    const current=JSON.parse(await get("/search-release.json?v="+sha));
    if(current.revision===sha){ release=current; break; }
  }catch{ /* Still deploying. */ }
  await wait(8000);
}
assert(release,"No matching live deployment, skipping submission");
const now=release.hashes, last=existsSync(cache)?JSON.parse(readFileSync(cache,"utf8")):{};
const sitemap=await get("/sitemap-0.xml");
const paths=Object.keys(now);
assert(paths.length && paths.length===(sitemap.match(/<loc>/g)||[]).length);
for(const path of paths)assert(sitemap.includes("<loc>"+origin+path+"</loc>"));
const changed=[...new Set([...paths,...Object.keys(last)])].filter(path=>now[path]!==last[path]);
assert(changed.every(path=>/^\/(?:[a-z0-9-]+\/)*$/.test(path)));
if(changed.length){
  assert.equal((await get("/"+keyFile)).trim(),key);
  const urlList=changed.map(p=>origin+p);
  const response=await fetch("https://api.indexnow.org/indexnow",{
    method:"POST",headers:{"Content-Type":"application/json; charset=utf-8"},
    body:JSON.stringify({host:new URL(origin).hostname,key,keyLocation:origin+"/"+keyFile,urlList}),
    signal:AbortSignal.timeout(25000),redirect:"error"});
  console.log("IndexNow response",response.status,"for",changed.length,"URLs");
  assert([200,202].includes(response.status));
}else console.log("No URL changes");
writeFileSync(cache,JSON.stringify(now));
