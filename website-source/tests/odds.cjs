const fs=require('fs'),vm=require('vm');const ctx=vm.createContext({console,Math,performance});
vm.runInContext(['lib',...[1,2,3,4,5,6,7,8,9].map(i=>'p'+i)].map(f=>fs.readFileSync(__dirname+'/../game/'+f+'.js','utf8')).join('\n')+fs.readFileSync(__dirname+'/../p10.js','utf8')+fs.readFileSync(__dirname+'/../p11.js','utf8')+fs.readFileSync(__dirname+'/../p12.js','utf8')+fs.readFileSync(__dirname+'/../order.js','utf8')+'\nthis.ALL=ALL;this.CH=CH',ctx);
const{ALL,CH}=ctx;console.log(ALL.length,CH.map(c=>c.from).join());
const ids=new Set;let bad=0,cfg=0;const out=[];
for(const p of ALL){if(ids.has(p.id))console.log('DUP',p.id);ids.add(p.id);
 for(const f of['t','q','g','n','k','s','l','f','unit'])if(!p[f])console.log('missing',f,p.id);
 let combos=[{}];for(const[k,,v,d]of p.o||[])combos=combos.flatMap(c=>v.map(([x])=>({...c,[k]:x})));
 for(const o of combos){cfg++;const t0=Date.now(),l={voids:0};let n=0,s=[],q=[];const lim=process.argv[2]?+process.argv[2]:400;
  while((Date.now()-t0<lim&&n<2e6)||n<300){for(let i=0;i<50;i++){const r=p.go(o,null,l);n++;if(p.bars){s[r[0]]=(s[r[0]]||0)+1}else r.forEach((v,i)=>{s[i]=(s[i]||0)+v;q[i]=(q[i]||0)+v*v})}}
  const e=p.bars?p.bars.e(o):p.odds(o);if(p.bars&&Math.abs(e.reduce((a,b)=>a+b,0)-1)>1e-6)console.log('SUM',p.id);
  const z=e.map((x,i)=>{if(x==null)return 0;const m=(s[i]||0)/n,sd=p.bars||!p.mean?Math.sqrt(x*(1-x)/n):Math.sqrt(Math.max(0,q[i]/n-m*m)/n);return Math.abs(m-x)<(sd?1e-9:1e-3)?0:sd?(m-x)/sd:(m===x?0:99)});
  const w=Math.max(...z.map(Math.abs));const line=`${p.no} ${p.id} ${JSON.stringify(o)} exact ${e.map(x=>x==null?'-':x.toFixed(4))} sim ${e.map((_,i)=>((s[i]||0)/n).toFixed(4))} n=${n} z=${w.toFixed(1)}`;
  if(w>4||!(w>=0)){bad++;console.log('BAD',line)}out.push(line)}}
console.log(cfg,'setups, bad:',bad);fs.writeFileSync('/tmp/res.txt',out.join('\n'));
