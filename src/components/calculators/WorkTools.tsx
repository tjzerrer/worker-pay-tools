import { useState } from "react";
import { formatMoney as money, parseNumberInput } from "./numberFormat";
import ResultActions from "./ResultActions";

type Row = [string,string];
type Report = {heading:string; value:string; rows:Row[]; note:string; csv?: (string|number)[][]};
const num=(x:number)=>x.toLocaleString("en-US",{maximumFractionDigits:4});
const duration=(m:number)=>Math.floor(m/60)+" h "+(m%60)+" min";
const defaults:Record<string,string>={basis:"Hourly",method:"Percentage",hours:"40",weeks:"52",conversion:"Hours and minutes",frequency:"26",earned:"0",used:"0",day:"8",periods:"1"};
export default function WorkTools({slug}:{slug:string}){
  const raise=slug==="pay-raise-calculator", decimal=slug==="decimal-hours-calculator";
  const [v,set]=useState<Record<string,string>>(defaults);
  const [lines,setLines]=useState([["",""]]);
  const [result,show]=useState<Report|null>(null);
  const [error,warn]=useState("");
  const clear=()=>{show(null);warn("")};
  const update=(key:string,s:string)=>{clear();set({...v,[key]:s})};
  const field=(key:string,label:string,hint="")=><label className="calc-field"><span>{label}</span><input inputMode="decimal" placeholder={hint} value={v[key]??""} onChange={e=>update(key,e.target.value)}/></label>;
  const select=(key:string,label:string,options:string[])=><label className="calc-field"><span>{label}</span><select value={v[key]} onChange={e=>{const next={...v,[key]:e.target.value};if(key==="method"||key==="basis")next.change="";if(key==="basis")next.current="";if(key==="conversion")setLines([["",""]]);set(next);clear()}}>{options.map(o=><option key={o}>{o}</option>)}</select></label>;
  const hourly=v.basis==="Hourly", reverse=v.conversion==="Decimal hours";
  function read(s:string,label:string,max=1e10,positive=false,whole=false){
    const n=parseNumberInput(s||"");
    if(!s?.trim()||!Number.isFinite(n)||n<0||n>max||(positive&&n===0)||(whole&&!Number.isInteger(n)))throw Error("Enter "+label+" as a "+(positive?"positive ":"nonnegative ")+(whole?"whole ":"")+"number up to "+num(max)+".");
    return n;
  }
  function run():Report{
    if(raise){
      const current=read(v.current,"current pay",1e9,true);
      const change=read(v.change,"raise or new pay",v.method==="Percentage"?10000:1e9);
      const next=v.method==="Percentage"?current*(1+change/100):v.method==="New pay"?change:current+change;
      const hours=read(v.hours,"hours per week",168,true),weeks=read(v.weeks,"paid weeks",52,true);
      const factor=hourly?hours*weeks:1;
      const diff=(next-current)*factor;
      const rate=(x:number)=>money(x*factor/(hours*weeks));
      return {heading:hourly?"New hourly rate":"New annual salary",value:money(next),rows:[
        ["Percentage change",num(100*(next-current)/current)+"%"],["Hourly equivalent",rate(next)],["New annual pay",money(next*factor)],["Annual change",money(diff)],["Monthly change (average)",money(diff/12)],["Change per check (26 checks)",money(diff/26)]],note:"Gross amounts before deductions, with the same schedule and no overtime. Calculations use unrounded rates."};
    }
    if(decimal){
      let total=0;
      const data=lines.map(([a,b],i)=>{
        const name="entry "+(i+1);
        if(!a.trim()&&!b.trim())throw Error("Fill in "+name+" or remove the empty row.");
        const mins=reverse?read(a,name,100000)*60:read(a||"0",name+" hours",100000,false,true)*60+read(b||"0",name+" minutes",59,false,true);
        total+=mins;
        return [i+1,Math.floor(Math.round(mins)/60),Math.round(mins)%60,(mins/60).toFixed(6)];
      });
      if(!total)throw Error("Enter a duration greater than zero.");
      const rounded=Math.round(total);
      const rate=v.rate?.trim()?read(v.rate,"hourly rate",1e6,true):0;
      const rows:Row[]=[["Total minutes",num(total)],["Decimal hours (2 places)",(total/60).toFixed(2)]];
      if(rate)rows.push(["Straight-time pay",money(total/60*rate)]);
      return {heading:reverse?"Hours and minutes":"Total decimal hours",value:reverse?duration(rounded):num(total/60)+" hours",rows:[...(!reverse?[["Hours and minutes",duration(rounded)] as Row]:[]),...rows],note:"Whole minutes are rounded for display. Totals and pay use the original durations before rounding. Overtime is excluded.",csv:[["Entry","Hours","Minutes","Decimal hours"],...data,["Total",Math.floor(rounded/60),rounded%60,(total/60).toFixed(6)]]};
    }
    const annual=read(v.annual,"annual PTO hours",8784,true),freq=read(v.frequency,"periods per year",366,true,true);
    const periods=read(v.periods,"future periods",freq,false,true),balance=read(v.earned,"current balance"),used=read(v.used,"planned leave"),day=read(v.day,"hours per workday",24,true);
    const accrual=annual*periods/freq,remaining=balance+accrual-used;
    return {heading:remaining<0?"Projected shortfall":"Projected PTO balance",value:num(Math.abs(remaining))+" hours",rows:[["Hours per period",num(annual/freq)],["New hours earned",num(accrual)],["Available before leave",num(balance+accrual)],["Workdays "+(remaining<0?"short":"left"),num(Math.abs(remaining)/day)]],note:"Assumes equal credits at the end of each period. Check the balance on the date leave starts. Caps, expiration and employer rounding can change it."};
  }
  return <div className="calc-grid work-tools">
    <form className="calc-panel" onSubmit={e=>{e.preventDefault();try{show(run());warn("")}catch(err){show(null);warn((err as Error).message)}}}>
      {raise?<>
        {select("basis","Pay type",["Hourly","Annual"])}
        {field("current","Current "+(hourly?"hourly rate":"annual salary")+" ($)",hourly?"20":"50000")}
        {select("method","What do you know?",["Percentage","Dollar increase","New pay"])}
        {field("change",v.method==="Percentage"?"Raise (%)":v.method+" ($ per "+(hourly?"hour":"year")+")")}
        {field("hours","Hours per week")}{field("weeks","Paid weeks per year")}
      </>:decimal?<>
        {select("conversion","Convert from",["Hours and minutes","Decimal hours"])}
        {lines.map((line,i)=><div key={i} className="time-pair">
          {(reverse?["Decimal hours"]:["Hours","Minutes"]).map((label,j)=><label key={label} className="calc-field"><span>{label}</span><input aria-label={label+" "+(i+1)} inputMode={reverse?"decimal":"numeric"} placeholder={reverse?"7.75":j?"45":"7"} value={line[j]} onChange={e=>{clear();setLines(lines.map((r,k)=>i===k?r.map((val,l)=>j===l?e.target.value:val):r))}}/></label>)}
          {lines.length>1&&<button type="button" aria-label={"Remove entry "+(i+1)} onClick={()=>{clear();setLines(lines.filter((_,k)=>i!==k))}}>×</button>}
        </div>)}
        <button className="secondary-button" type="button" disabled={lines.length>=31} onClick={()=>{clear();setLines([...lines,["",""]])}}>Add duration</button>
        {field("rate","Hourly rate ($, optional)")}
      </>:<>
        {field("annual","PTO hours earned per year","120")}
        {select("frequency","Accrual periods per year",["52","26","24","12","4"])}
        <small>Use 26 for every two weeks, 24 for twice monthly or 12 for monthly.</small>
        {field("periods","Future periods to include")}{field("earned","Current PTO balance (hours)")}{field("used","Planned leave (hours)")}{field("day","Hours per workday")}
      </>}
      {error&&<p role="alert" className="validation-alert">{error}</p>}
      <div className="calc-actions"><button className="primary-button">{decimal?"Convert":"Calculate"}</button><button type="button" className="secondary-button" onClick={()=>{clear();set(defaults);setLines([["",""]])}}>Reset</button></div>
    </form>
    <section className="calc-panel" aria-live="polite">
      {result?<><div className="result-card"><span>{result.heading}</span><strong>{result.value}</strong></div>
      <dl className="result-list">{result.rows.map(([label,val])=><div key={label}><dt>{label}</dt><dd>{val}</dd></div>)}</dl>
      <p>{result.note}</p><ResultActions resultName={slug} csv={result.csv}/></>:<>
        <h2>{raise?"Comparing an offer?":decimal?"How to enter time":"Planning time off?"}</h2>
        <p>{raise?"Choose New pay to find the percentage difference between two rates. For a flat raise, choose Dollar increase.":decimal?"Enter 7 hours and 45 minutes in separate fields or choose Decimal hours and enter 7.75. Add a row for each shift.":"Count only future credits you’ll earn before your first day away. Start with the unused hours on your latest pay stub."}</p>
      </>}
    </section>
  </div>
}
