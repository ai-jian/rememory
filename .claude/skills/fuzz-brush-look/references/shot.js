const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1280,height:720}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()=='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/look-lab.html?manual=1&ui=0');await p.waitForTimeout(500);
for(const m of ['D'])for(const d of [0,0.35,1]){const ms=await p.evaluate(([m,d])=>{const t=performance.now();lab.set(m,d);return performance.now()-t},[m,d]);await p.screenshot({path:`${__dirname}/check-${Math.round(d*100)}.png`});console.log(m,d,ms.toFixed(0)+'ms');}
console.log(errs.slice(0,5));await b.close();})();
