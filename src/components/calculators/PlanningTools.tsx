import {useState} from "react";
import ResultActions from "./ResultActions";
import SavedTimesheet,{validTime,validNumberText} from "./SavedTimesheet";
import {formatMoney as money,parseNumberInput,shiftMinutes} from "./numberFormat";
import {yearHours,premium,employeeCost,staffing,fortnight} from "./planning";

type Pair=[string,string];
type Result={label:string;value:string;rows:Pair[];csv?:(string|number)[][];note:string};
const fmt=(x:number)=>x.toLocaleString("en-US",{maximumFractionDigits:4});
const emptyDays=()=>Array.from({length:14},()=>["","",""]);
const initial={year:"2027",daily:"8",paid:"0",unpaid:"0",regular:"0",standard:"40",annual:"2080",leave:"0",basis:"Annual salary"};
const weekdays=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const weekdaysOnly=()=>weekdays.map((_,i)=>i<5);
function read(raw:string,name:string,max=1e9,positive=false,integer=false){
  const value=parseNumberInput(raw??"");
  if(!raw?.trim()||!Number.isFinite(value)||value>max||(positive&&value===0)||(integer&&!Number.isInteger(value)))
    throw Error("Enter "+name+" as a "+(positive?"positive ":"nonnegative ")+(integer?"whole ":"")+"number up to "+fmt(max)+".");
  return value;
}
export default function PlanningTools({slug}:{slug:string}){
  const year=slug==="annual-work-hours-calculator",half=slug==="time-and-a-half-calculator",sheet=slug==="biweekly-timesheet-calculator",cost=slug==="employee-cost-calculator";
  const [v,set]=useState<Record<string,string>>(initial);
  const [active,choose]=useState(weekdaysOnly);
  const [days,change]=useState(emptyDays);
  const [groups,group]=useState([["",""]]);
  const [result,show]=useState<Result|null>(null);
  const [error,warn]=useState("");
  const clear=()=>{show(null);warn("")};
  const update=(k:string,x:string)=>{clear();set({...v,[k]:x})};
  const field=(k:string,label:string,hint="")=><label className="calc-field"><span>{label}</span>
    <input inputMode="decimal" value={v[k]??""} placeholder={hint} onChange={e=>update(k,e.target.value)}/></label>;
  function rowLabel(i:number){
    if(!v.start)return "Day "+(i+1);
    const d=new Date(v.start+"T00:00:00Z");
    d.setUTCDate(d.getUTCDate()+i);
    return d.toLocaleDateString("en-US",{timeZone:"UTC",weekday:"short",month:"short",day:"numeric"});
  }
  function run():Result{
    if(year){
      const y=read(v.year,"year",9999,true,true);
      if(y<1900)throw Error("Choose a year from 1900 through 9999.");
      const r=yearHours(y,active,read(v.daily,"daily hours",24,true),read(v.paid,"paid days off",366),read(v.unpaid,"unpaid days off",366));
      return {label:"Hours worked in "+y,value:fmt(r.worked),rows:[["Scheduled days",fmt(r.scheduled)],["Days worked",fmt(r.days)],["Paid hours including leave",fmt(r.paid)],["Average worked per month",fmt(r.worked/12)]],note:"Uses the same hours for each selected day. Days off are deducted only from your scheduled days."};
    }
    if(half){
      const r=premium(read(v.rate,"hourly rate",1e6,true),read(v.extra,"premium hours",168),read(v.regular,"regular hours",168));
      if(Number(v.regular)+Number(v.extra)>168)throw Error("Total hours cannot exceed 168 in one week.");
      return {label:"Time and a half per hour",value:money(r.rate),rows:[["Pay for premium hours",money(r.ot)],["Extra above straight time",money(r.bonus)],["Regular wages",money(r.base)],["Combined gross",money(r.total)]],note:"The extra premium is already included in combined gross. The calculation uses unrounded rates."};
    }
    if(cost){
      const hours=read(v.annual,"annual paid hours",8784,true);
      const pay=read(v.pay,"base pay",1e9,true)*(v.basis==="Hourly rate"?hours:1);
      const tax=read(v.tax,"employer costs percentage",1000);
      const benefits=read(v.benefits,"monthly benefits"),overhead=read(v.overhead,"other annual costs");
      const r=employeeCost(pay,tax,benefits,overhead,hours,read(v.leave,"nonworking hours",8784));
      return {label:"Annual employer cost",value:money(r.total),rows:[["Base wages",money(pay)],["Percentage costs",money(r.taxes)],["Annual benefits",money(12*benefits)],["Other costs",money(overhead)],["Average per month",money(r.total/12)],["Hours worked",fmt(r.productive)],["Cost per hour worked",money(r.perHour)]],note:"Leave is already included in paid hours. It reduces hours worked without adding wages a second time."};
    }
    if(sheet){
      const rate=v.rate?.trim()?read(v.rate,"hourly rate",1e6,true):0;
      const minutes=days.map(([a,b,c],i)=>{
        if(!a&&!b&&!c.trim())return 0;
        if(!a||!b)throw Error("Enter both times or clear all fields for "+rowLabel(i)+".");
        const m=shiftMinutes(a,b)-read(c||"0","break minutes for "+rowLabel(i),1439,false,true);
        if(m<=0)throw Error("Use distinct times and a break shorter than the shift for "+rowLabel(i)+".");
        return m;
      });
      if(!minutes.some(Boolean))throw Error("Enter at least one shift.");
      const r=fortnight(minutes,rate);
      const rows:Pair[]=[],csv:(string|number)[][]=[["Day","Start","End","Unpaid minutes","Hours"]];
      days.forEach(([a,b,c],i)=>csv.push([rowLabel(i),a,b,c?parseNumberInput(c):0,(minutes[i]/60).toFixed(4)]));
      csv.push([],["Period","Regular hours","OT hours","Total hours","Gross USD"]);
      [...r.weeks,r].forEach((w,i)=>{
        const name=i===2?"Total":"Week "+(i+1);
        rows.push([name+" regular / OT",fmt(w.regular)+" / "+fmt(w.ot)]);
        if(rate)rows.push([name+" gross",money(w.gross)]);
        csv.push([name,w.regular.toFixed(4),w.ot.toFixed(4),w.hours.toFixed(4),rate?w.gross.toFixed(2):""]);
      });
      return {label:"Total hours across two weeks",value:fmt(r.hours),rows,csv,note:"Weekly overtime starts after 40 hours. Gross pay uses 1.5× for those hours and excludes deductions."};
    }
    const standard=read(v.standard,"full-time weekly hours",168,true);
    const entries=groups.map(([p,h],i)=>({people:read(p,"people in group "+(i+1),1e6,true,true),hours:read(h,"weekly hours in group "+(i+1),168)}));
    const r=staffing(entries,standard);
    return {label:"Full-time equivalents",value:fmt(r.fte)+" FTE",rows:[["Headcount",fmt(r.people)],["Combined weekly hours",fmt(r.hours)],...entries.map((g,i):Pair=>["Group "+(i+1),fmt(g.people*g.hours/standard)+" FTE"])],csv:[["Group","People","Weekly hours per person","FTE"],...entries.map((g,i)=>[i+1,g.people,g.hours,(g.people*g.hours/standard).toFixed(4)]),["Total",r.people,"",r.fte.toFixed(4)]],note:"This measures scheduled capacity. Hours above your benchmark count toward capacity. Use the applicable program rules for compliance reporting."};
  }
  const setCell=(i:number,j:number,x:string)=>{clear();const edit=(r:string[],k:number)=>k===i?r.map((a,b)=>j===b?x:a):r;if(sheet)change(days.map(edit));else group(groups.map(edit))};
  const tips=year?"Choose your regular workdays. Count only holidays and leave that fall on those days.":half?"Enter just the hours to be paid at 1.5×. Add straight-time hours separately if you want total pay.":sheet?"Start on the first day of your workweek. Leave days off blank. An earlier end time means the next day. Split shifts crossing a workweek boundary at that boundary.":cost?"Use your own estimates. Enter zero for expenses that do not apply. Include each expense once.":"Group people with the same weekly schedule. Count each person once.";
  return <div className="calc-grid work-tools planning">
    <form className="calc-panel" onSubmit={e=>{e.preventDefault();try{show(run());warn("")}catch(err){show(null);warn((err as Error).message)}}}>
      <p>{tips}</p>
      {year?<>{field("year","Calendar year")}
        <fieldset><legend>Workdays</legend><div className="weekday-list">{weekdays.map((d,i)=><label key={d}><input type="checkbox" checked={active[i]} onChange={()=>{clear();choose(active.map((x,j)=>i===j?!x:x))}}/>{d}</label>)}</div></fieldset>
        {field("daily","Hours per workday")}{field("paid","Paid days off including holidays")}{field("unpaid","Unpaid days off")}
      </>:half?<>{field("rate","Regular hourly rate ($)","20")}{field("extra","Hours at time and a half","5")}{field("regular","Hours at regular pay")}</>:cost?<>
        <label className="calc-field"><span>Pay basis</span><select value={v.basis} onChange={e=>{clear();set({...v,basis:e.target.value,pay:""})}}><option>Annual salary</option><option>Hourly rate</option></select></label>
        {field("pay",v.basis+" ($)")}{field("annual","Annual paid hours")}{field("tax","Employer taxes and other wage-based costs (%)")}{field("benefits","Monthly employer-paid benefits ($)")}{field("overhead","Other annual expenses ($)")}{field("leave","Paid hours away from work per year")}
      </>:sheet?<>
        <label className="calc-field"><span>First day of week 1 (optional)</span><input type="date" min="1900-01-01" max="9999-12-18" value={v.start||""} onChange={e=>update("start",e.target.value)}/></label>
        {[0,1].map(w=><fieldset key={w}><legend>Week {w+1}</legend>
          {w===1&&<button type="button" className="secondary-button" onClick={()=>{clear();change(days.map((d,i)=>i>=7&&d.every(x=>!x)?[...days[i-7]]:d))}}>Copy week 1 to blank days</button>}
          {days.map((row,i)=>Math.floor(i/7)===w&&<div className="shift-line" key={i}><strong>{rowLabel(i)}</strong>{["Start","End","Break (min)"].map((label,j)=><label key={label}>{label}<input aria-label={"Day "+(i+1)+" "+label} type={j===2?"text":"time"} inputMode={j===2?"numeric":undefined} value={row[j]} onChange={e=>setCell(i,j,e.target.value)}/></label>)}</div>)}
        </fieldset>)}
        {field("rate","Hourly rate ($, optional)")}
        <SavedTimesheet slot="biweekly" value={{days,start:v.start||"",rate:v.rate||""}} restore={raw=>{
          if(!raw||typeof raw!=="object")return false;
          const x=raw as {days:string[][];start:string;rate:string};
          if(!Array.isArray(x.days)||x.days.length!==14||!x.days.every(d=>Array.isArray(d)&&d.length===3&&validTime(d[0])&&validTime(d[1])&&validNumberText(d[2]))||!validNumberText(x.rate)||typeof x.start!=="string"||(x.start!==""&&(!/^\d{4}-\d{2}-\d{2}$/.test(x.start)||!Number.isFinite(Date.parse(x.start))||new Date(x.start).toISOString().slice(0,10)!==x.start||x.start<"1900-01-01"||x.start>"9999-12-18")))return false;
          clear();change(x.days);set({...v,start:x.start,rate:x.rate});return true;
        }}/>

      </>:<>
        {field("standard","Full-time hours per week")}
        {groups.map((row,i)=><fieldset key={i}><legend>Group {i+1}</legend><div className="time-pair">
          {["People","Hours each per week"].map((label,j)=><label key={label} className="calc-field"><span>{label}</span><input aria-label={"Group "+(i+1)+" "+label} inputMode="decimal" value={row[j]} onChange={e=>setCell(i,j,e.target.value)}/></label>)}
          {groups.length>1&&<button type="button" aria-label={"Remove group "+(i+1)} onClick={()=>{clear();group(groups.filter((_,j)=>i!==j))}}>×</button>}</div></fieldset>)}
        <button type="button" className="secondary-button" disabled={groups.length>=50} onClick={()=>{clear();group([...groups,["",""]])}}>Add group</button>
      </>}
      {error&&<p role="alert" className="validation-alert">{error}</p>}
      <div className="calc-actions"><button className="primary-button">Calculate</button><button className="secondary-button" type="button" onClick={()=>{clear();set(initial);change(emptyDays());choose(weekdaysOnly());group([["",""]])}}>Reset</button></div>
    </form>
    <section className="calc-panel plan-output" aria-live="polite">
      {result?<><div className="result-card"><span>{result.label}</span><strong>{result.value}</strong></div>
      <dl className="result-list">{result.rows.map(([k,x])=><div key={k}><dt>{k}</dt><dd>{x}</dd></div>)}</dl>
      <p>{result.note}</p><ResultActions resultName={slug} csv={result.csv}/></>:<>
      <h2>{year?"Calendar vs. standard year":half?"Rate, premium and total":cost?"What belongs in the estimate?":sheet?"Two separate overtime totals":"Headcount vs. capacity"}</h2>
      <p>{year?"A 40-hour schedule across 52 weeks gives 2,080 hours. The exact weekday count changes with the year and your days off.":half?"Your overtime rate includes your usual pay plus half that rate. You’ll see the extra amount separately.":cost?"Use recurring employer charges as a percentage of wages. Put fixed insurance contributions in monthly benefits and equipment in other annual expenses.":" "}{sheet?"A 45-hour week followed by 35 hours still has 5 overtime hours under the weekly rule. Add your rate for gross pay.":!year&&!half&&!cost?"Two people working 20 hours each provide 1 FTE when full time is 40 hours. Your results include a breakdown by group.":""}</p>
      </>}
    </section>
  </div>
}
