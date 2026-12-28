import { useState } from "react";
import { track } from "@vercel/analytics";
export default function SavedTimesheet({slot,value,restore}:{slot:"weekly"|"biweekly";value:unknown;restore:(value:unknown)=>boolean}) {
 const key="tpt-timesheet-v1:"+slot;
 const [status,setStatus]=useState("");
 function save(){try{localStorage.setItem(key,JSON.stringify(value));setStatus("Saved in this browser.");track("Timesheet saved",{slot})}catch{setStatus("Browser storage is unavailable. Download a CSV instead.")}}
 function load(){try{const raw=localStorage.getItem(key);if(!raw){setStatus("No saved timesheet in this browser.");return}if(!restore(JSON.parse(raw))){setStatus("Saved timesheet is invalid or incompatible.");return}setStatus("Loaded. Calculate again to refresh totals.");track("Timesheet restored",{slot})}catch{setStatus("Unable to read saved timesheet.")}}
 function forget(){try{localStorage.removeItem(key);setStatus("Saved timesheet removed. Your current entries are unchanged.")}catch{setStatus("Unable to clear browser storage.")}}
 return <div className="reference" style={{margin:"1rem 0",padding:".85rem"}}><strong>Reuse your timesheet</strong><p style={{fontSize:".85rem",margin:".4rem 0"}}>Optional: save shifts and pay settings on this device. Avoid saving on shared computers.</p><div className="calc-actions"><button type="button" className="secondary-button" onClick={save}>Save on this device</button><button type="button" className="secondary-button" onClick={load}>Load saved</button><button type="button" className="secondary-button" onClick={forget}>Forget saved</button></div><p role="status">{status}</p></div>
}
export const validTime=(x:unknown)=>typeof x==="string"&&(x===""||/^([01]\d|2[0-3]):[0-5]\d$/.test(x));
export const validNumberText=(x:unknown)=>typeof x==="string"&&x.length<=24&&/^([0-9,.]*)$/.test(x);
