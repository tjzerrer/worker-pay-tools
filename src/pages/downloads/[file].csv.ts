import {csv,decimalRows,workMonths,schedules} from '../../data/reference';
export function getStaticPaths(){return [
 {params:{file:'minutes-to-decimal'},props:{data:csv([['Minutes','Decimal hours (4 places)','Decimal hours (2 places)'],...decimalRows])}},
 {params:{file:'2027-working-hours'},props:{data:csv([['Month','Monday-Friday weekdays','Hours at 8 per day'],...workMonths,['Total',261,2088]])}},
 ...schedules.map(s=>({params:{file:`2027-${s.id}-pay-calendar`},props:{data:csv([['Period start','Period end','Scheduled payday','Timesheet cutoff','Review'],...s.dates.map(d=>[d.start,d.end,d.payday,d.cutoff,d.note])])}}))
]}
export function GET({props}:{props:{data:string}}){return new Response(props.data,{headers:{'Content-Type':'text/csv; charset=utf-8'}})}
