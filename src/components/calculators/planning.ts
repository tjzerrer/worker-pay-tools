export function countDays(year:number, active:boolean[]) {
  let count=0;
  const date=new Date(Date.UTC(year,0,1));
  while(date.getUTCFullYear()===year){
    if(active[(date.getUTCDay()+6)%7]) count++;
    date.setUTCDate(date.getUTCDate()+1);
  }
  return count;
}
export function yearHours(year:number,active:boolean[],hours:number,paid:number,unpaid:number){
  const scheduled=countDays(year,active);
  if(!scheduled) throw Error("Choose at least one workday.");
  if(paid+unpaid>scheduled) throw Error("Days off exceed scheduled days. Count each day off only once.");
  return {scheduled,days:scheduled-paid-unpaid,worked:(scheduled-paid-unpaid)*hours,paid:(scheduled-unpaid)*hours};
}
export function premium(rate:number,extra:number,regular:number){
  const base=rate*regular, ot=rate*extra*1.5;
  return {rate:rate*1.5,base,ot,total:base+ot,bonus:rate*extra*.5};
}
export function employeeCost(pay:number,tax:number,benefits:number,overhead:number,hours:number,leave:number){
  const productive=hours-leave;
  if(productive<=0)throw Error("Nonworking hours must be less than annual paid hours.");
  const taxes=pay*tax/100,total=pay+taxes+12*benefits+overhead;
  return {taxes,total,productive,perHour:total/productive};
}
export function staffing(groups:{people:number;hours:number}[],standard:number){
  const people=groups.reduce((n,g)=>n+g.people,0);
  const hours=groups.reduce((n,g)=>n+g.people*g.hours,0);
  return {people,hours,fte:hours/standard};
}
export function fortnight(days:number[],rate:number){
  const weeks=[0,7].map(start=>{
    const hours=days.slice(start,start+7).reduce((sum,m)=>sum+m,0)/60;
    const regular=Math.min(40,hours),ot=Math.max(0,hours-40);
    return {hours,regular,ot,gross:premium(rate,ot,regular).total};
  });
  const sum=(key:keyof typeof weeks[number])=>weeks[0][key]+weeks[1][key];
  return {weeks,hours:sum("hours"),regular:sum("regular"),ot:sum("ot"),gross:sum("gross")};
}
