/* The puzzle pages and the list of puzzles. A puzzle page carries its own name in <body data-id> and its own extras in PAGE. */
{
const PID=document.body.dataset.id||null,UP=PID?'../':'',to=(id,ten)=>(PID?'':'puzzles/')+id+'.html'+(ten?'?ten':'');
const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)');
const byId=Object.fromEntries(ALL.map(p=>[p.id,p]));
const defs=p=>Object.fromEntries((p.o||[]).map(o=>[o[0],o[3]??o[2][0][0]]));
const COL=n=>n===1?['var(--c2)']:['var(--c1)','var(--c2)','var(--c3)'];
const L={},O={};let cur=null,p=null,job=0,tok=0,timer=0,last=[];
/* a chance can be typed as 30%, 0.3, 3/10 or 3 in 10 */
const FRAC=/^\d{1,7}(?:\.\d+)? ?(?:\/|in|out of) ?\d{1,9}(?:\.\d+)?$/;
const read=(s,q)=>{s=s.trim().toLowerCase().replace(/\s+/g,' ');if(!s)return{};
  if(q.g[0]!=='%'){const v=/^[\d,]*\.?\d+$/.test(s)?+s.replace(/,/g,''):NaN,[,lo,hi]=q.g;return Number.isNaN(v)?{no:'Type a number.'}:v<lo||v>hi?{no:`Somewhere from ${num(lo)} to ${num(hi)}.`}:{v}}
  s=s.replace(/(\d),(\d)/g,'$1.$2');let v,gs;const m=s.match(/^(\d*\.?\d+) ?(%|per ?cent)?$/);
  if(FRAC.test(s)){const[x,y]=s.split(/\/|in|out of/).map(Number);if(!y)return{no:'The second number can’t be 0.'};v=100*x/y;gs=s}
  else if(m)v=!m[2]&&s.includes('.')&&+m[1]<=1?100*m[1]:+m[1];else return{no:'Try 30%, 3/10 or 3 in 10.'};
  return v>100?{no:'A chance can’t be more than 100%.'}:{v:Math.round(v*1e4)/1e4,gs}};
/* 16.67 is also 1/6: found only when a small fraction fits exactly */
const asFrac=t=>{for(let b=2;b<=40;b++){const x=t*b/100,n=Math.round(x);if(n>0&&n<b&&Math.abs(x-n)<1e-9)return n+'/'+b}return''};
/* ---- what is remembered in this browser ---- */
let mem={};
const keep=()=>{try{localStorage.ptp=JSON.stringify(mem)}catch{}};
const me=id=>mem[id]??={};
const recN=q=>q.rec?q.rec.length:q.bars?1:q.n.length;
const okRec=(q,r)=>Array.isArray(r)&&r.length===recN(q)&&r.every(x=>Array.isArray(x)&&x.length===2&&x.every(Number.isFinite));
function load(){
  try{const m=JSON.parse(localStorage.ptp||'null');if(m&&typeof m==='object')for(const q of ALL){const x=m[q.id];if(x&&typeof x==='object'){const y=mem[q.id]={};if(typeof x.g==='number'||x.g==='skip')y.g=x.g;if(typeof x.gs==='string'&&FRAC.test(x.gs))y.gs=x.gs;if(x.done)y.done=1;if(x.f===0||x.f===1||x.f===2)y.f=x.f;if(okRec(q,x.rec))y.rec=x.rec}}}catch{}
  /* games played in the earlier, five-puzzle version of this page */
  try{const m=JSON.parse(localStorage.puzzleMine||'null')||{};const o=JSON.parse(localStorage.montyMine||'null');if(o&&!m.monty)m.monty=[o.stay,o.switch];for(const id of['monty','birthday','boxes','coins','detector'])if(!me(id).rec&&okRec(byId[id],m[id]))me(id).rec=m[id]}catch{}
}
/* ---- guesses and answers ---- */
const truth=q=>q.g[0]==='%'?100*q.odds(defs(q))[q.gi||0]:q.g[0]==='#'?q.g[3]:q.g[2];
/* close means within 8 points, or less when the answer is itself near 0 or 100 */
const near=q=>{const g=me(q.id).g,t=truth(q);if(g===undefined||g==='skip'||t===null)return null;return q.g[0]==='c'?g===t:Math.abs(g-t)<=(q.g[0]==='%'?Math.max(4,Math.min(8,Math.min(t,100-t)/2)):(q.g[4]||0)+1e-9)};
const nice=v=>v<1&&v>0?v.toFixed(2):v<10&&v%1?v.toFixed(1):String(Math.round(v));
const said=(q,v)=>q.g[0]==='c'?q.g[1][v]:q.g[0]==='%'?nice(v)+'%':`${Math.round(v*10)/10} ${q.g[5]||''}`.trim();

const mine=q=>{const m=me(q.id);return m.gs?`${m.gs}, or ${nice(m.g)}%`:said(q,m.g)};
/* ---- the stage ---- */
const never=()=>new Promise(()=>{});
function tools(mock){
  const t=tok,on=()=>t===tok,el=$('board');
  return{el,
    show(h){if(on())el.innerHTML=h},
    say(s){if(on()&&!mock)$('say').textContent=s},
    ask(list){if(!on()||mock)return never();return new Promise(ok=>{$('acts').innerHTML=list.map((x,i)=>`<button id="act${i}"${i?' class="alt"':''}>${x}</button>`).join('');list.forEach((_,i)=>$('act'+i).onclick=()=>{if(on())ok(i)})})},
    tap(sel){if(!on()||mock)return never();$('acts').innerHTML='';return new Promise(ok=>{el.onclick=e=>{const b=e.target.closest(sel);if(b&&!b.disabled&&on()){el.onclick=null;ok(+b.dataset.i)}}})},
    wait(ms){return on()?new Promise(ok=>setTimeout(()=>ok(),still.matches?0:ms)).then(()=>on()?0:never()):never()},
    end(i,v,s){if(!on())return;log(i,v);this.say(s)}};
}
function log(i,v){
  const m=me(cur);m.rec??=Array.from({length:recN(p)},()=>[0,0]);
  const put=(j,x)=>{for(const y of[x].flat()){m.rec[j][0]+=y;m.rec[j][1]++}};
  if(i===null)v.forEach((x,j)=>put(j,x));else put(i,v);keep();record();
}
async function stage(){
  tok++;const t=tok,u=tools(),o=O[cur];$('board').onclick=null;
  for(let first=true;t===tok;first=false){
    if(p.play){await p.play(u,o);if(t!==tok)return;if(p.id!=='random-you')await u.ask(['Play again'])}
    else{
      if(first){u.show('<div class="ghost">'+preview()+'</div>');u.say('Your turn.')}
      await u.ask([first?p.act:p.act+' again']);
      const r=p.go(o,(h,s)=>{u.show('<div class="deal">'+h+'</div>');u.say(s)});
      if(p.bars){last.unshift(p.bars.c[r[0]]);log(0,1)}else log(null,r);
    }
  }
}
const preview=()=>{let h='';p.go(O[cur],x=>h=x);return h};
function record(){
  const m=me(cur).rec,c=COL(recN(p)),box=$('mine');
  if(!m||!m.some(x=>x[1])){box.innerHTML='<p class="quiet">Your own results will show up here.</p>';return}
  box.innerHTML=(p.bars?`<div><small>${p.n[0]}</small><b>${plural(m[0][1],'round')}</b> played${last.length?`, latest: ${last.slice(0,6).join(', ')}`:''}</div>`:
    m.map(([w,n],i)=>`<div><small><i class="dot" style="background:${c[i]}"></i>${(p.rec||p.n)[i]}</small><b>${p.mean?(n?(w/n).toFixed(1).replace('-','−'):'–'):`${w} of ${n}`}</b>${p.mean?` average of ${n}`:n?`, ${Math.round(100*w/n)}%`:''}</div>`).join(''))+'<button class="plain" id="clear">Clear</button>';
  $('clear').onclick=()=>{delete me(cur).rec;last=[];keep();record()};
}
/* ---- guess first ---- */
function guess(){
  tok++;const g=p.g,box=$('acts');$('board').inert=true;$('board').onclick=null;
  if(p.play)p.play.call(p.id==='random-you'?{mem:{h:[],c:{},hit:0}}:p,tools(true),O[cur]);else $('board').innerHTML='<div class="ghost">'+preview()+'</div>';
  $('say').textContent='What does your gut say?';
  const done=(v,gs)=>{const m=me(cur);m.g=v;if(gs)m.gs=gs;else delete m.gs;keep();$('board').inert=false;opened(true)};
  if(g[0]==='c'){box.innerHTML=`<div class="picks">${g[1].map((x,i)=>`<button id="g${i}">${x}</button>`).join('')}</div>`;g[1].forEach((_,i)=>$('g'+i).onclick=()=>done(i))}
  else{const pct=g[0]==='%',lo=pct?0:g[1],hi=pct?100:g[2],un=pct?'%':g[5]||'',tip=pct?'Slide, or type it: 30%, 3/10 or 3 in 10':`Slide, or type a number${un?' of '+un:''}`;
    box.innerHTML=`<form class="slide" novalidate><input type="text" id="gtx" placeholder="?" autocomplete="off" autocapitalize="off" spellcheck="false" ${pct?'':'inputmode="decimal" '}aria-label="Your guess${un&&!pct?', in '+un:''}" aria-describedby="gout"><p id="gout" aria-live="polite">${tip}</p><div class="track"><input type="range" id="gin" class="unset" min="${lo}" max="${hi}" step="1" value="${Math.round((lo+hi)/2)}" aria-label="Your guess, as a slider" aria-valuetext="No guess yet"><span aria-hidden="true">${lo}${pct?'%':''}</span><span aria-hidden="true">${hi}${pct?'%':''}</span></div><button id="gok" disabled>Lock in my guess</button></form>`;
    /* nothing is chosen until the reader touches the slider or types */
    const tx=$('gtx'),sl=$('gin'),out=$('gout'),ok=$('gok');let cur1={};
    const fit=()=>tx.style.setProperty('--n',Math.max(3,tx.value.length));
    const set=(r,note)=>{cur1=r;ok.disabled=r.v===undefined;out.textContent=r.no||note||'';out.className=r.no?'no':'';sl.classList.toggle('unset',r.v===undefined);if(r.v!==undefined)sl.setAttribute('aria-valuetext',nice(r.v)+(pct?'%':' '+un));fit()};
    const slid=()=>{tx.value=sl.value+(pct?'%':'');set({v:+sl.value},pct?'':un)};
    sl.oninput=slid;sl.onclick=()=>{if(sl.classList.contains('unset'))slid()};
    tx.oninput=()=>{const r=read(tx.value,p);if(r.v!==undefined)sl.value=r.v;set(r,r.v===undefined?tip:!pct?un:tx.value.trim()===nice(r.v)+'%'?'':`That’s ${nice(r.v)}%`)};
    box.firstChild.onsubmit=e=>{e.preventDefault();if(cur1.v!==undefined)done(cur1.v,cur1.gs)}}
  box.insertAdjacentHTML('beforeend','<button class="skip" id="gskip">Skip the guess</button>');$('gskip').onclick=()=>done('skip');
}
function opened(now){
  const g=me(cur).g;$('after').hidden=false;$('before').hidden=true;
  $('yours').textContent=g==='skip'?'No guess this time.':`Your guess: ${mine(p)}.`;
  record();show();why();stage();
}
/* ---- the explanation ---- */
const links=j=>PAGE.explain.map(e=>`<a href="../${e[0]}.html">${e[1]}</a>`).join(j);
function why(){
  const m=me(cur),w=$('whybox'),see=globalThis.SEE?.has(p.id);
  if(!m.done){w.innerHTML='<h2>Ready for the explanation?</h2><p>Play a few rounds or run the simulator first. It lands better once you’ve been surprised.</p><button class="btn" id="tell">Show me why</button>';$('tell').onclick=()=>{m.done=1;keep();why();show();$('whybox').focus({preventScroll:true})};return}
  $('onward').firstChild.className='btn';
  const t=truth(p),g=m.g,skip=g==='skip',n=near(p),pct=p.g[0]==='%';
  const head=t===null?'No single right answer':skip?'The answer':n?(p.g[0]==='c'?'Your gut was right':'Your gut was close'):'Your gut was fooled';
  const bar=(l,v,c,x)=>`<div class="cmp"><span>${l}</span><i style="width:calc((100% - 11em)*${Math.max(1,v)/100});background:${c}"></i><b>${nice(v)}%${x?` <small>${x}</small>`:''}</b></div>`;
  const res=t===null?`<p class="ans">${skip?'':`You said “${said(p,g)}”. `}${p.note}</p>`:pct?(skip?'':bar('You said',g,'var(--faint)',m.gs))+bar('It is',t,'var(--c2)',asFrac(t)):`<p class="ans">${skip?'':`You said: ${said(p,g)}. `}The answer: <b>${p.g[0]==='c'?said(p,t):(p.g[4]?'about ':'')+said(p,t)}</b>.</p>`;
  const d=Math.round(t),pct100=pct&&d>0&&d<100?`<div class="hundred">${dots(100,i=>i<d?'gold':'dim')}<small>Out of 100 ${p.unit}, about ${d}</small></div>`:'';
  const part=(h,x)=>x?`<div><h3>${h}</h3><p>${x}</p></div>`:'';
  w.innerHTML=`<h2>${head}</h2>${res}<div class="parts">${part('Why it feels wrong',p.w)}${part('The way to see it',p.s)}${part('Where you’ll meet it',p.l)}${part('What if?',p.f)}</div>${PAGE.note?`<p class="small">${PAGE.note}</p>`:''}${see?'<section id="see"></section>':pct100}${PAGE.again?'<section id="again"></section>':''}${PAGE.explain.length?`<p class="deeper">The idea behind it: ${links(' and ')}.</p>`:''}${PAGE.more?`<p class="small">${PAGE.more}</p>`:''}`;
  if(see)SEE.mount($('see'),p.id);
  again();
}
/* ---- the same idea in a new disguise ---- */
function again(){
  const box=$('again');if(!box)return;const[q,c,ok,x,idea]=PAGE.again,m=me(cur),f=m.f,did=f!==undefined;
  box.innerHTML=`<h2>Same idea, new disguise</h2><p>${q}</p><div class="choose">${c.map((t,i)=>`<button data-i="${i}"${did?' disabled':''} class="${did?i===ok?'yes':i===f?'no':'':''}">${t}${did?i===ok?'<small>'+(f===ok?'Your answer, and right':'The answer')+'</small>':i===f?'<small>Your answer</small>':'':''}</button>`).join('')}</div><div id="reply" aria-live="polite" tabindex="-1">${did?`<p>${x}</p><p class="idea">${idea}</p><button class="plain" id="retry">Clear my answer</button>`:''}</div>`;
  if(did)$('retry').onclick=()=>{delete m.f;keep();again();box.querySelector('button').focus({preventScroll:true})};
  else box.querySelector('.choose').onclick=e=>{const b=e.target.closest('button');if(!b)return;m.f=+b.dataset.i;keep();again();$('reply').focus({preventScroll:true})};
}
/* ---- the simulator ---- */
const MAX=1e7,clean=()=>({n:0,w:[0,0,0],h:[],voids:0,pts:[]});
function until(target){
  const l=L[cur],o=O[cur];
  while(l.n<target){const r=p.go(o,null,l);l.n++;
    if(p.bars)l.h[r[0]]=(l.h[r[0]]||0)+1;
    else{for(let i=0;i<r.length;i++)l.w[i]+=r[i];const z=l.pts.length?l.pts[l.pts.length-1][0]:0;if(l.n<=60||l.n>=z*1.015)l.pts.push([l.n,...r.map((_,i)=>l.w[i]/l.n)])}}
}
function run(add){
  cancelAnimationFrame(job);const l=L[cur],from=Math.max(1,l.n),end=Math.min(MAX,l.n+add);
  let t0;const step=t=>{
    t0??=t;const f=still.matches?1:Math.min(1,(t-t0)/1000),goal=f===1?end:Math.floor(from*(end/from)**f),stop=performance.now()+30;
    while(l.n<goal&&performance.now()<stop)until(Math.min(goal,l.n+(p.cap?20:300)));
    show();if(l.n<end)job=requestAnimationFrame(step)};
  if(add<10){until(end);show()}else job=requestAnimationFrame(step);
}
const known=()=>L[cur].n>=100||me(cur).done;
const f2=v=>(v<0?'−':'')+Math.abs(v).toFixed(2);
function show(){
  const l=L[cur],n=l.n,cs=COL(p.n.length),kn=known(),un=n===1?p.unit.replace(/^(\S+?)s\b/,'$1'):p.unit;
  $('voids').textContent=p.voids&&n?p.voids(O[cur],num(l.voids)):'';
  $('key').innerHTML=p.bars?`<span><i class="dot" style="background:var(--c2)"></i>Your rounds</span>${kn?'<span><i class="dot ring"></i>Exact odds</span>':''}`:p.n.map((x,i)=>`<span><i class="dot" style="background:${cs[i]}"></i>${x}</span>`).join('')+(kn?'<span>Dashed: exact</span>':'');
  $('hint').textContent=kn?(p.bars?'As rounds pile up, the bars grow into their outlines.':p.mean?'Each step along the bottom is ten times more rounds.':'Each step along the bottom is ten times more rounds. The shaded funnel is where about 95% of runs would be by then.'):'The exact answer appears after 100 rounds.';
  if(p.bars){const e=p.bars.e(O[cur]);$('hd').innerHTML=`<tr><th>${num(n)} ${un}</th><th>So far</th><th>Exact</th></tr>`;$('rows').innerHTML=p.bars.c.map((c,i)=>`<tr><th scope="row">${c}</th><td>${n?pc((l.h[i]||0)/n):'–'}</td><td>${kn?pc(e[i]):'?'}</td></tr>`).join('')}
  else{const e=p.odds(O[cur]),row=(h,f,c='')=>`<tr class="${c}"><th scope="row">${h}</th>${e.map((_,i)=>`<td>${n?f(i):'–'}</td>`).join('')}</tr>`,F=p.mean?f2:v=>pc(v,p.top&&p.top<.1?2:1);
    $('hd').innerHTML=`<tr><th>${num(n)} ${un}</th>${p.n.map(x=>`<th>${x}</th>`).join('')}</tr>`;
    $('rows').innerHTML=row(p.mean?'Average so far':'Rate so far',i=>F(l.w[i]/n),'big')+`<tr><th scope="row">Exact</th>${e.map(x=>`<td>${!kn?'?':x===null?'none':F(x)}</td>`).join('')}</tr>`}
  for(const b of $('runs').children)b.disabled=n>=MAX;
  draw();
}
let geo=null;
function draw(hover){
  const s=$('chart'),W=s.clientWidth,H=s.clientHeight;if(!W||!p||!L[cur])return;
  const D=L[cur],kn=known(),o=O[cur];let q='';
  if(p.bars){geo=null;
    const e=p.bars.e(o),c=p.bars.c,mx=Math.max(...e,...c.map((_,i)=>D.n?(D.h[i]||0)/D.n:0))*1.12,l=8,b=44,t=18,w=(W-2*l)/c.length,y=v=>t+(H-t-b)*(1-v/mx);
    c.forEach((x,i)=>{const v=D.n?(D.h[i]||0)/D.n:0,X=l+i*w+w*.12,bw=w*.76;
      if(v)q+=`<rect x="${X}" y="${y(v)}" width="${bw}" height="${H-b-y(v)}" rx="3" fill="var(--c2)"/>`;
      if(kn)q+=`<rect x="${X-1}" y="${y(e[i])}" width="${bw+2}" height="${H-b-y(e[i])}" rx="3" fill="none" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="4 3"/>`;
      if(D.n&&w>34)q+=`<text x="${X+bw/2}" y="${y(Math.max(v,kn?e[i]:0))-5}" text-anchor="middle">${pc(v,0)}</text>`;
      q+=`<text x="${X+bw/2}" y="${H-24}" text-anchor="middle"${c.length>9&&W<480?' style="font-size:11px"':''}>${x}</text>`});
    s.innerHTML=q+`<path d="M${l} ${H-b}H${W-l}" stroke="var(--soft)"/><text x="${W/2}" y="${H-4}" text-anchor="middle">${p.bars.lab}</text>`;return}
  const ix=p.n.map((_,i)=>i),cs=COL(p.n.length),M=p.mean?(typeof p.mean==='function'?p.mean(o):p.mean):[0,p.top||1],[lo,hi]=M,short=ix.length>1&&p.n.every(x=>x.length<=9);
  const l=p.mean?48:42,rt=short?112:58,t=10,b=44,ex=p.odds(o),top=Math.max(2,Math.ceil(Math.log10(Math.max(1,D.n))-1e-9));
  const x=n=>l+(W-l-rt)*Math.log10(n)/top,y=v=>t+(H-t-b)*(1-(Math.max(lo,Math.min(hi,v))-lo)/(hi-lo));geo={l,rt,W,top,x};
  const F=(v,d)=>p.mean?(Math.abs(v)>=100||d===0&&v%1===0?String(Math.round(v)).replace('-','−'):f2(v).replace(/0$/,'')):pc(v,(p.top&&p.top<.1)?1:d);
  for(let i=0;i<5;i++){const v=lo+(hi-lo)*i/4;q+=`<path d="M${l} ${y(v)}H${W-rt}" stroke="var(--line)"/><text x="${l-6}" y="${y(v)+4}" text-anchor="end">${F(v,0)}</text>`}
  for(let e=0;e<=top;e++)q+=`<text x="${x(10**e)}" y="${H-24}" text-anchor="middle">${['1','10','100','1K','10K','100K','1M','10M'][e]}</text>`;
  q+=`<text x="${(l+W-rt)/2}" y="${H-4}" text-anchor="middle">Number of ${p.unit}</text>`;
  if(kn)ex.forEach((v,i)=>{if(v===null||ex.indexOf(v)<i)return;const c=ex.lastIndexOf(v)>i?'var(--soft)':cs[i];
    if(!p.mean){const up=[],dn=[];for(let j=0;j<=60;j++){const n=10**(top*j/60),m=1.96*Math.sqrt(v*(1-v)/n);up.push(x(n)+' '+y(v+m));dn.unshift(x(n)+' '+y(v-m))}q+=`<path d="M${up.concat(dn).join('L')}Z" fill="${c}" opacity=".12"/>`}
    q+=`<path d="M${l} ${y(v)}H${W-rt}" stroke="${c}" stroke-width="1.5" stroke-dasharray="5 5"/>`});
  if(D.n){const e=[D.n,...ix.map(i=>D.w[i]/D.n)],pts=D.pts.concat([e]);
    ix.forEach(i=>q+=`<path d="M${pts.map(a=>x(a[0]).toFixed(1)+' '+y(a[i+1]).toFixed(1)).join('L')}" fill="none" stroke="${cs[i]}" stroke-width="2.200" stroke-linejoin="round"/>`);
    const ls=ix.map(i=>({i,y:y(e[i+1])})).sort((a,b)=>a.y-b.y);for(let k=0;k<4;k++)for(let j=1;j<ls.length;j++){const g=18-(ls[j].y-ls[j-1].y);if(g>0){ls[j].y+=g/2;ls[j-1].y-=g/2}}
    const over=Math.max(0,14-ls[0].y)-Math.max(0,ls[ls.length-1].y-(H-b));
    ix.forEach(i=>q+=`<circle cx="${x(e[0])}" cy="${y(e[i+1])}" r="5" fill="${cs[i]}" stroke="var(--bg)" stroke-width="2"/>`);
    ls.forEach(a=>q+=`${short?'':ix.length>1?`<circle cx="${W-rt+10}" cy="${a.y+over}" r="4" fill="${cs[a.i]}"/>`:''}<text class="end" x="${W-rt+(short||ix.length===1?9:17)}" y="${a.y+over+5}"${ix.length>1&&!short?' style="font-size:13px"':''}>${short?p.n[a.i]+' ':''}${F(e[a.i+1],0)}</text>`);
    if(hover)q+=`<path d="M${x(hover[0])} ${t}V${H-b}" stroke="var(--soft)"/>`+ix.map(i=>`<circle cx="${x(hover[0])}" cy="${y(hover[i+1])}" r="4.500" fill="${cs[i]}" stroke="var(--bg)" stroke-width="2"/>`).join('')}
  s.innerHTML=q;
}
const c=$('chart'),tip=$('tip');
if(PID){const hide=()=>{tip.hidden=true;draw()};
const point=e=>{const D=L[cur];if(!geo||!D?.pts.length)return;const px=e.clientX-c.getBoundingClientRect().left,n=10**(geo.top*(px-geo.l)/(geo.W-geo.l-geo.rt)),h=D.pts.reduce((a,q)=>Math.abs(Math.log(q[0]/n))<Math.abs(Math.log(a[0]/n))?q:a);
  draw(h);tip.innerHTML=`After ${num(h[0])}`+p.n.map((x,i)=>`<br>${x} ${p.mean?f2(h[i+1]):pc(h[i+1])}`).join('');tip.hidden=false;const X=geo.x(h[0]);tip.style.left=Math.max(0,X>geo.W/2?X-tip.offsetWidth-12:X+12)+'px';tip.style.top=c.offsetTop+14+'px'};
c.onpointermove=point;c.onpointerdown=point;c.onpointerleave=hide;c.onpointercancel=hide;
$('runs').onclick=e=>{const n=+e.target.dataset?.n;if(n)run(n)};
$('over').onclick=()=>{cancelAnimationFrame(job);L[cur]=clean();show()};
}
/* ---- pages ---- */
const lab=n=>n,name=n=>`Puzzle ${n}`;
const door=q=>{const m=me(q.id),n=near(q);return`<a href="${to(q.id)}" class="md${m.done?' op '+(n===null?'skip':n?'near':'far'):''}" aria-label="${name(q.no)}: ${q.t}${m.done?', done':''}" title="${q.t}">${lab(q.no)}</a>`};
function home(){
  
  const d=ALL.filter(q=>me(q.id).done),j=d.filter(q=>near(q)!==null),nx=ALL.find(q=>!me(q.id).done),fin=d.length===ALL.length;
  $('wall').innerHTML=ALL.map(door).join('');
  $('score').textContent=d.length?`${d.length} of ${ALL.length} opened. Your gut was close on ${j.filter(near).length} of ${j.length} guesses. Solid blue is close, a ring is fooled.`:'Guess before you play. A puzzle fills in blue if your gut was close, and turns into a ring if it was fooled.';
  $('go').textContent=nx?(d.length?`Next: ${lab(nx.no)}. ${nx.t}`:'Start with ten puzzles'):'All done!';$('go').href=d.length?to((nx||ALL[0]).id):'start.html';
  $('lucky').href=to(ALL[R(ALL.length)].id);list();
}
function list(){
  const f=$('find').value.trim().toLowerCase();
  $('chapters').innerHTML=CH.map((h,i)=>{const ps=ALL.filter(q=>q.ch===i+1&&(!f||(q.t+' '+q.q).toLowerCase().includes(f)));return ps.length?`<section><h2>${h.t}</h2><p>${h.d}</p><ol>${ps.map(q=>{const m=me(q.id),n=near(q);return`<li><a href="${to(q.id)}"><b>${lab(q.no)}</b><span>${q.t}</span>${m.done?`<em>${n===null?'opened':n?'gut was close':'gut was fooled'}</em>`:''}</a></li>`}).join('')}</ol></section>`:''}).join('')||'<p>No puzzle matches that. Try “coin”, “test” or “birthday”.</p>';
}
if(!PID)$('find').oninput=list;
let armed=0;if(!PID)$('reset').onclick=()=>{if(!armed){armed=1;$('reset').textContent='Tap again to erase everything';setTimeout(()=>{armed=0;$('reset').textContent='Erase my progress'},4000);return}mem={};try{localStorage.removeItem('puzzleMine');localStorage.removeItem('montyMine')}catch{}keep();home()};
function open(id){
  cur=id;p=byId[id];last=[];
  const tn=TEN.indexOf(id),ten=location.search==='?ten'&&tn>=0,i=p.no-1,a=ten?byId[TEN[tn-1]]:ALL[i-1],b=ten?byId[TEN[tn+1]]:ALL[i+1];try{localStorage.ptpTen=ten?1:''}catch{}O[id]??=defs(p);L[id]??=clean();
  $('steps').innerHTML=(a?`<a href="${to(a.id,ten)}">${ten?'‹ Back':'‹ '+lab(a.no)}</a>`:'<span></span>')+`<span>${ten?`${tn+1} of the first ten`:`Puzzle ${p.no} of ${ALL.length}`}</span>`+(b?`<a href="${to(b.id,ten)}">${ten?'Next ›':lab(b.no)+' ›'}</a>`:'<span></span>');
  
  $('opts').innerHTML=(p.o||[]).map(([k,l,v])=>`<label for="o-${k}">${l}<select id="o-${k}">${v.map(([a,b])=>`<option value="${a}">${b}</option>`).join('')}</select></label>`).join('');
  (p.o||[]).forEach(([k])=>{const e=$('o-'+k);e.value=O[id][k];e.onchange=()=>{O[id][k]=e.value;cancelAnimationFrame(job);L[id]=clean();tip.hidden=true;run(100);stage()}});
  $('optnote').hidden=!p.o;$('runs').innerHTML=(p.cap?[1,10,100,1000,10000]:[1,10,100,1000,100000]).map(n=>`<button data-n="${n}" aria-label="Play ${num(n)} more">+${n<1000?n:n/1000+'K'}</button>`).join('');
  $('onward').innerHTML=b?`<a class="line" href="${to(b.id,ten)}">Next: ${ten?'':lab(b.no)+'. '}${b.t}</a><a class="line" href="../${ten?'start.html':'puzzles.html'}">${ten?'Back to the ten':'All the puzzles'}</a>`:ten?'<a class="btn" href="../start.html">That’s all ten. What next?</a>':'<a class="btn" href="../puzzles.html">Back to all the puzzles</a>';
  if(me(id).g===undefined){$('after').hidden=true;$('before').hidden=false;guess()}else{$('board').inert=false;opened()}
}
load();
if(PID){open(PID);new ResizeObserver(()=>draw()).observe(c)}
else{const h=location.hash.slice(1);if(Object.hasOwn(byId,h))location.replace(to(h,location.search==='?ten'));/* links from before each puzzle had its own page */
  home();addEventListener('pageshow',e=>{if(e.persisted){load();home()}})}
}
