import {payrollCalendar,type Frequency} from '../components/calculators/business';
export const decimalRows=Array.from({length:60},(_,m)=>[m,(m/60).toFixed(4),(m/60).toFixed(2)]);
export const workMonths=Array.from({length:12},(_,m)=>{
 let days=0;for(let d=new Date(Date.UTC(2027,m,1));d.getUTCMonth()===m;d.setUTCDate(d.getUTCDate()+1))if(d.getUTCDay()>=1&&d.getUTCDay()<=5)days++;
 return [new Date(Date.UTC(2027,m,1)).toLocaleString('en-US',{month:'long',timeZone:'UTC'}),days,days*8] as const;
});
export const schedules=([{id:'weekly',label:'Weekly'},{id:'biweekly',label:'Biweekly'},{id:'semimonthly',label:'Semimonthly'},{id:'monthly',label:'Monthly'}] as {id:Frequency;label:string}[]).map(x=>({...x,dates:payrollCalendar(2027,x.id,'2026-12-19',7,2)}));
export const csv=(rows:ReadonlyArray<ReadonlyArray<string|number>>)=>rows.map(row=>row.map(cell=>'"'+String(cell).replaceAll('"','""')+'"').join(',')).join('\r\n')+'\r\n';
