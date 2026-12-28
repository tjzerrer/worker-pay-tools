import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync('dist/'+p,'utf8');
const lines=p=>read('downloads/'+p).trim().split(/\r?\n/);
assert.equal(lines('minutes-to-decimal.csv').length,61);
assert(lines('minutes-to-decimal.csv').includes('"45","0.7500","0.75"'));
assert.equal(lines('2027-working-hours.csv').length,14);
assert.equal(lines('2027-working-hours.csv').at(-1),'"Total","261","2088"');
for(const [f,min,max] of [['weekly',52,53],['biweekly',26,27],['semimonthly',24,24],['monthly',12,12]]){
 const rows=lines(`2027-${f}-pay-calendar.csv`).slice(1);assert(rows.length>=min&&rows.length<=max,f);
 const unique=new Set();for(const row of rows){const payday=row.split(',')[2];assert(payday.startsWith('"2027-'));unique.add(payday)}assert.equal(unique.size,rows.length);
}
const home=read('index.html');assert(home.includes('Time and Pay Tools'));assert(home.includes('/resources/'));assert(home.includes('/manifest.webmanifest'));assert(read('resources/index.html').includes('2027-biweekly-pay-calendar.csv'));
assert(read('about/index.html').includes('Forget saved timesheet'));assert(read('tools/time-card-calculator/index.html').includes('Save on this device'));assert(read('tools/biweekly-timesheet-calculator/index.html').includes('Save on this device'));
assert.equal(JSON.parse(read('manifest.webmanifest')).start_url,'/');
console.log('Growth checks passed (six CSVs, date windows, local-only save controls, manifest and references)');
