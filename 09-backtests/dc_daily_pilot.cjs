// Standalone research pilot. Run: node dc_daily_pilot.cjs BTCUSDT_D.csv ETHUSDT_D.csv
// The B2-A comparator reproduces the reviewed geometric rule only, not the admission wrapper.
'use strict';
const fs = require('node:fs');
function analyzePilot(csv){
  const rows=csv.trim().split(/\r?\n/).slice(1).map(l=>{let [t,o,h,lw,c]=l.split(",").map(Number);return {t,o,h,l:lw,c}}).filter(x=>x.t>=Date.UTC(2022,0,1)&&x.t<Date.UTC(2025,12,1)); if(rows.length<1000)throw Error("incomplete sample "+rows.length);
  for(let i=0;i<rows.length;i++){let x=rows[i];if(![x.t,x.o,x.h,x.l,x.c].every(Number.isFinite)||x.l<=0||x.h<Math.max(x.o,x.c)||x.l>Math.min(x.o,x.c)||(i&&x.t-rows[i-1].t!==86400000))throw Error("bad OHLC at "+i)}
  function pivots(a,keyH,keyL){let result=[];for(let [k,d] of [[keyH,1],[keyL,-1]]){for(let i=0;i<a.length;){let j=i;while(j+1<a.length&&a[j+1][k]===a[i][k])j++;if(i>=2&&j+2<a.length&&[i-2,i-1,j+1,j+2].every(q=>d*(a[i][k]-a[q][k])>0))result.push([j,j+2,d]);i=j+1}}return result.sort((x,y)=>x[1]-y[1]||x[0]-y[0]||x[2]-y[2])}
  function dc(a,threshold){if(!a.length)return [];let direction=0,hi=0,lo=0,ext=0,events=[];for(let i=1;i<a.length;i++){let p=a[i].c;if(direction===0){if(p>a[hi].c)hi=i;if(p<a[lo].c)lo=i;if(p/a[lo].c>=1+threshold){events.push([lo,i,-1]);direction=1;ext=i}else if(p/a[hi].c<=1-threshold){events.push([hi,i,1]);direction=-1;ext=i}}else if(direction===1){if(p>a[ext].c)ext=i;else if(p/a[ext].c<=1-threshold){events.push([ext,i,1]);direction=-1;ext=i}}else{if(p<a[ext].c)ext=i;else if(p/a[ext].c>=1+threshold){events.push([ext,i,-1]);direction=1;ext=i}}}return events}
  function median(a){let b=[...a].sort((x,y)=>x-y);return b.length?(b[(b.length-1)>>1]+b[b.length>>1])/2:null}
  const methods=[["B2A_rule_OHLC_2x2",a=>pivots(a,"h","l")],["B2A_rule_close_2x2",a=>pivots(a,"c","c")],...([.01,.02,.04].map(t=>["DC"+t,a=>dc(a,t)]))];
  const metrics={};
  for(let [name,f] of methods){let all=f(rows),errors=0;for(let k=1;k<=rows.length;k++){let prev=f(rows.slice(0,k)),expected=all.filter(x=>x[1]<k);if(JSON.stringify(prev)!==JSON.stringify(expected))errors++}let m=all.filter(x=>x[1]>=0);metrics[name]={events:m.length,medianLag:median(m.map(x=>x[1]-x[0])),lagP90:m.map(x=>x[1]-x[0]).sort((a,b)=>a-b)[Math.ceil(.9*m.length)-1],sameDirectionAdjacent:m.filter((x,i)=>i>0&&x[2]===m[i-1][2]).length,prefixViolations:errors,prefixChecks:rows.length,eventsByYear:Object.fromEntries([2022,2023,2024,2025].map(y=>[y,m.filter(x=>new Date(rows[x[1]].t).getUTCFullYear()===y).length]))}}
  return {rows:rows.length,start:new Date(rows[0].t).toISOString(),end:new Date(rows.at(-1).t).toISOString(),metrics}
}
for(const p of process.argv.slice(2)) console.log(JSON.stringify({file:p,...analyzePilot(fs.readFileSync(p,'utf8'))},null,2));
