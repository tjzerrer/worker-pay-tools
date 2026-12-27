import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {yearHours,premium,employeeCost,staffing,fortnight} from "../src/components/calculators/planning.ts";
const weekdays=[true,true,true,true,true,false,false];
assert.deepEqual(yearHours(2027,weekdays,8,25,0),{scheduled:261,days:236,worked:1888,paid:2088});
assert.equal(yearHours(2028,weekdays,8,0,0).scheduled,260);
assert.equal(yearHours(2028,Array(7).fill(true),1,0,0).days,366);
assert.throws(()=>yearHours(2027,weekdays,8,262,0));
assert.throws(()=>yearHours(2027,Array(7).fill(false),8,0,0));
assert.deepEqual(premium(20,5,40),{rate:30,base:800,ot:150,total:950,bonus:50});
assert.equal(premium(15.75,2,0).total,47.25);
assert.equal(employeeCost(60000,10,500,2000,2080,160).perHour.toFixed(2),"38.54");
assert.throws(()=>employeeCost(100,0,0,0,100,100));
assert.deepEqual(staffing([{people:4,hours:40},{people:3,hours:20}],40),{people:7,hours:220,fte:5.5});
const two=fortnight([540,540,540,540,540,0,0,420,420,420,420,420,0,0],20);
assert.equal(two.ot,5);
assert.equal(two.regular,75);
assert.equal(two.gross,1650);
const home=readFileSync("dist/index.html","utf8");
for(const name of ["annual-work-hours","time-and-a-half","biweekly-timesheet","employee-cost","fte"]){
  const path="/tools/"+name+"-calculator/";
  assert(home.includes('href="'+path+'"'),path);
  const page=readFileSync("dist"+path+"index.html","utf8");
  if(["biweekly-timesheet","employee-cost","fte"].includes(name)){
    assert(page.includes("Affiliate disclosure") && page.includes('rel="sponsored nofollow"') && page.includes("https://www.timecamp.com/r/"),path);
  }
}
console.log("Planning calculator and referral checks passed");
