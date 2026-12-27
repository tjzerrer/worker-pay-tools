import {useState} from "react";
import ResultActions from "./ResultActions";
import {payrollCalendar,freelance,laborPercentage,utilization,type Frequency} from "./business";
type Row=[string,string];
const money=(v:number)=>v.toLocaleString("en-US",{style:"currency",currency:"USD"});
const fmt=(v:number)=>v.toLocaleString("en-US",{maximumFractionDigits:2});
const percent=(v:number)=>fmt(v)+"%";
const defaults:Record<string,string>={year:"2027",frequency:"biweekly",anchor:"2026-12-19",lag:"7",cutoff:"2",income:"60000",expenses:"12000",weeks:"48",hours:"40",billable:"65",wages:"18000",burden:"4000",revenue:"70000",target:"30",available:"160",billed:"112",utilTarget:"80",rate:"100"};
type Outcome={label:string,value:string,rows:Row[],calendar?:ReturnType<typeof payrollCalendar>,csv:(string|number)[][]};
export default function BusinessTools({slug}:{slug:string}){
 const [v,set]=useState(defaults),[result,show]=useState<Outcome|null>(null),[error,warn]=useState("");
 const cal=slug==="payroll-calendar-generator",freel=slug==="freelance-hourly-rate-calculator",labor=slug==="labor-cost-percentage-calculator";
 const change=(k:string,x:string)=>{set(old=>({...old,[k]:x}));show(null);warn("")};
 const value=(k:string)=>{if(!v[k]?.trim())throw Error("Complete every numeric field.");return Number(v[k])};
 const field=(k:string,label:string,max=1e9,step="0.01")=><label className="calc-field"><span>{label}</span><input type="number" min="0" max={max} step={step} required value={v[k]} onChange={e=>change(k,e.target.value)}/></label>;
 function calculate():Outcome{
  if(cal){const dates=payrollCalendar(value("year"),v.frequency as Frequency,v.anchor,value("lag"),value("cutoff"));return {label:"Scheduled paydays in "+v.year,value:String(dates.length),rows:[["Pay frequency",v.frequency],["Paydays or cutoffs to review",String(dates.filter(d=>d.note!=="—").length)]],calendar:dates,csv:[["Period start","Period end","Scheduled payday","Timesheet cutoff","Review"],...dates.map(d=>[d.start,d.end,d.payday,d.cutoff,d.note==="—"?"":d.note]) ]}}
  let label:string, main:string,rows:Row[];
  if(freel){const r=freelance(value("income"),value("expenses"),value("weeks"),value("hours"),value("billable"));label="Minimum hourly billing rate";main=money(r.rate);rows=[["Annual revenue needed",money(r.revenue)],["Total working hours",fmt(r.total)],["Expected billable hours",fmt(r.billed)],["Average monthly revenue",money(r.revenue/12)]]}
  else if(labor){const r=laborPercentage(value("wages"),value("burden"),value("revenue"),value("target"));label="Labor cost as a share of revenue";main=percent(r.percent);rows=[["Total labor costs",money(r.cost)],["Labor budget at your target",money(r.targetCost)],[r.gap>0?"Above target":"Below target",money(Math.abs(r.gap))]]}
  else {const r=utilization(value("available"),value("billed"),value("utilTarget"),value("rate"));label="Billable utilization";main=percent(r.percent);rows=[["Nonbillable hours",fmt(r.unbilled)],["Target billable hours",fmt(r.targetHours)],["Additional hours to reach target",fmt(r.additional)],["Potential additional gross billings",money(r.opportunity)]]}
  return {label,value:main,rows,csv:[["Metric","Value"],[label,main],...rows]}
 }
 return <>
 <div className="calc-grid work-tools planning">
 <form className="calc-panel" onSubmit={e=>{e.preventDefault();try{show(calculate());warn("")}catch(err){show(null);warn((err as Error).message)}}}>
 {cal?<><label className="calc-field"><span>Pay frequency</span><select value={v.frequency} onChange={e=>change("frequency",e.target.value)}><option value="weekly">Weekly</option><option value="biweekly">Biweekly (every 2 weeks)</option><option value="semimonthly">Semimonthly (1–15, 16–end)</option><option value="monthly">Monthly (calendar month)</option></select></label>
 <label className="calc-field"><span>Calendar year</span><input type="number" required min="2026" max="2099" step="1" value={v.year} onChange={e=>change("year",e.target.value)}/></label>
 {(v.frequency==="weekly"||v.frequency==="biweekly")&&<label className="calc-field"><span>First day of any known pay period</span><input type="date" required value={v.anchor} onChange={e=>change("anchor",e.target.value)}/></label>}
 {field("lag","Calendar days from period end to payday",31,"1")}{field("cutoff","Calendar days before payday when timesheets are due",31,"1")}
 <p>Dates are not automatically moved. Review flagged weekends, federal holidays and employer-specific processing rules.</p></>:freel?<>{field("income","Desired annual income before personal taxes ($)")}{field("expenses","Annual business expenses ($)")}{field("weeks","Working weeks per year",52)}{field("hours","Total work hours per week",168)}{field("billable","Percent of work time billable",100)}</>:labor?<>{field("wages","Gross wages for the period ($)")}{field("burden","Additional labor costs for the period ($)")}{field("revenue","Revenue for the same period ($)")}{field("target","Your target labor percentage",100)}</>:<>{field("available","Available working hours for the period")}{field("billed","Billable hours for the same period")}{field("utilTarget","Target billable utilization (%)",100)}{field("rate","Average hourly billing rate ($)")}</>}
 <button className="primary-button" type="submit">{cal?"Generate calendar":"Calculate"}</button>
 {error&&<p role="alert">{error}</p>}
 </form>
 <section className="calc-panel" aria-live="polite"><h2>{result?result.label:"Your results"}</h2>{result?<><p style={{fontSize:"2rem",fontWeight:800,margin:"0.5rem 0"}}>{result.value}</p><dl>{result.rows.map(([k,val])=><div key={k} style={{display:"flex",justifyContent:"space-between",gap:"1rem",borderBottom:"1px solid #d9e2ec",padding:"0.55rem 0"}}><dt>{k}</dt><dd style={{margin:0,fontWeight:700,textAlign:"right"}}>{val}</dd></div>)}</dl><ResultActions resultName={slug} csv={result.csv}/></>:<p>Adjust the example inputs and calculate to see your results.</p>}</section>
 </div>
 {result?.calendar&&<section className="reference"><h2>Pay period schedule</h2><div style={{overflowX:"auto"}}><table style={{width:"100%",borderCollapse:"collapse"}}><thead><tr>{["Period start","Period end","Payday","Timesheet cutoff","Review"].map(t=><th key={t} scope="col" style={{textAlign:"left",padding:"0.55rem"}}>{t}</th>)}</tr></thead><tbody>{result.calendar.map(d=><tr key={d.start}>{[d.start,d.end,d.payday,d.cutoff,d.note].map((x,i)=><td key={i} style={{padding:"0.55rem",borderTop:"1px solid #d9e2ec",whiteSpace:i<4?"nowrap":"normal"}}>{x}</td>)}</tr>)}</tbody></table></div></section>}
 </>
}
