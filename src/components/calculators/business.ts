export type Frequency = "weekly"|"biweekly"|"semimonthly"|"monthly";
const DAY=86400000;
const iso=(d:Date)=>d.toISOString().slice(0,10);
function date(s:string){const d=new Date(s+"T00:00:00Z");if(!/^\d{4}-\d{2}-\d{2}$/.test(s)||!Number.isFinite(+d)||iso(d)!==s)throw Error("Enter a valid date.");return d}
const add=(d:Date,n:number)=>new Date(+d+n*DAY);
const month=(y:number,m:number,day=1)=>new Date(Date.UTC(y,m,day));
const holidays=(y:number)=>{
 const nth=(m:number,weekday:number,n:number)=>{const d=month(y,m);return add(d,(weekday-d.getUTCDay()+7)%7+7*(n-1))};
 const last=(m:number,weekday:number)=>{const d=month(y,m+1,0);return add(d,-((d.getUTCDay()-weekday+7)%7))};
 const observed=(d:Date)=>add(d,d.getUTCDay()===6?-1:d.getUTCDay()===0?1:0);
 return [observed(month(y,0,1)),nth(0,1,3),nth(1,1,3),last(4,1),observed(month(y,5,19)),observed(month(y,6,4)),nth(8,1,1),nth(9,1,2),observed(month(y,10,11)),nth(10,4,4),observed(month(y,11,25))].map(iso)
};
export function payrollCalendar(year:number,frequency:Frequency,anchor:string,payLag:number,cutoffLead:number){
 if(!Number.isInteger(year)||year<2026||year>2099)throw Error("Choose a year from 2026 to 2099.");
 if(!["weekly","biweekly","semimonthly","monthly"].includes(frequency))throw Error("Choose a pay frequency.");
 if(!Number.isInteger(payLag)||payLag<0||payLag>31||!Number.isInteger(cutoffLead)||cutoffLead<0||cutoffLead>31)throw Error("Use whole calendar days from 0 to 31.");
 const start=date(anchor), first=month(year,0), end=month(year+1,0), starts:Date[]=[];
 if(frequency==="weekly"||frequency==="biweekly"){
  const step=frequency==="weekly"?7:14;
  const offset=Math.floor((+add(first,-payLag-step) - +start)/(DAY*step));
  for(let d=add(start,offset*step);d<end;d=add(d,step))starts.push(d)
 }else{
  for(let y=year-1;y<=year;y++)for(let m=0;m<12;m++){starts.push(month(y,m));if(frequency==="semimonthly")starts.push(month(y,m,16))}
  starts.push(end)
 }
 const holidaySet=new Set([...holidays(year-1),...holidays(year),...holidays(year+1)]);
 function flag(d:Date){return [d.getUTCDay()===0||d.getUTCDay()===6?"Weekend":"",holidaySet.has(iso(d))?"US federal holiday (observed)":"",].filter(Boolean).join("; ")}
 const result=[];
 for(let i=0;i<starts.length;i++){
  const s=starts[i];const next=frequency==="weekly"?add(s,7):frequency==="biweekly"?add(s,14):starts[i+1];if(!next)continue;
  const e=add(next,-1),p=add(e,payLag),c=add(p,-cutoffLead);
  if(p<first||p>=end)continue;
  result.push({start:iso(s),end:iso(e),payday:iso(p),cutoff:iso(c),note:[flag(p)&&"Payday: "+flag(p),flag(c)&&"Cutoff: "+flag(c),c<e?"Cutoff precedes period end":""].filter(Boolean).join(" | ")||"—"})
 }
 return result
}
function n(x:number,label:string,max=1e9){if(!Number.isFinite(x)||x<0||x>max)throw Error("Enter a valid "+label+".");return x}
export function freelance(income:number,expenses:number,weeks:number,hours:number,billable:number){
 [income,expenses].forEach(x=>n(x,"annual amount"));n(weeks,"working weeks",52);n(hours,"weekly hours",168);n(billable,"billable percentage",100);
 const total=weeks*hours, billed=total*billable/100;
 if(!billed)throw Error("Billable hours must be greater than zero.");
 return {total,billed,revenue:income+expenses,rate:(income+expenses)/billed}
}
export function laborPercentage(wages:number,burden:number,revenue:number,target:number){
 [wages,burden,revenue].forEach(x=>n(x,"amount"));n(target,"target percentage",100);
 if(!revenue)throw Error("Revenue must be greater than zero.");
 const cost=wages+burden;return {cost,percent:cost/revenue*100,targetCost:revenue*target/100,gap:cost-revenue*target/100}
}
export function utilization(available:number,billed:number,target:number,rate:number){
 n(available,"available hours");n(billed,"billable hours");n(target,"target percentage",100);n(rate,"rate");
 if(!available||billed>available)throw Error("Available hours must be positive and at least as large as billable hours.");
 const targetHours=available*target/100,additional=Math.max(0,targetHours-billed);
 return {percent:billed/available*100,unbilled:available-billed,targetHours,additional,opportunity:additional*rate}
}
