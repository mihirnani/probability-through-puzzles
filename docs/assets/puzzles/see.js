/* Four puzzles you can watch and play with.
   Everything on the canvas is a named thing with a place, size and colour. A step is a short script that moves
   named things, so one dot can be followed from the first step to the last. Going back, resizing or asking for
   less motion replays the same scripts with every move made instantly. */
{
const TINT={ink:'--ink',soft:'--soft',faint:'--faint',pale:'--pale',blue:'--c2',warm:'--c1',bg:'--bg',panel:'--panel',line:'--line',white:'--white'};
const calm=matchMedia('(prefers-reduced-motion:reduce)'),R=n=>Math.floor(Math.random()*n),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),span=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const shuffle=n=>{const a=span(n,i=>i);for(let i=n-1;i>0;i--){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const EASE={io:t=>t<.5?8*t**4:1-(-2*t+2)**4/2,out:t=>1-(1-t)**4,line:t=>t,pop:t=>1+2.4*(t-1)**3+1.4*(t-1)**2,
  fall:t=>{const k=.72;if(t<k)return(t/k)**2;const u=(t-k)/(1-k);return 1-.045*4*u*(1-u)}};
const whole=v=>Math.round(100*v)+'%';
const pct=v=>(100*v).toFixed(v<.1?1:0)+'%';

function stage(el){
  const cv=el.querySelector('canvas'),cx=cv.getContext('2d'),probe=el.querySelector('i.probe'),things=new Map,links=new Map,nums=new Map;let moves=[],raf=0,W=0,H=0,C={},instant=false,run=0,pics={};
  const S={get W(){return W},get H(){return H},C:n=>C[n]};
  S.tint=()=>{for(const[n,v]of Object.entries(TINT)){probe.style.color=`var(${v})`;C[n]=getComputedStyle(probe).color.match(/[\d.]+/g).slice(0,3).map(Number)}};
  S.size=(w,h)=>{W=w;H=h;const d=devicePixelRatio||1;cv.width=Math.round(w*d);cv.height=Math.round(h*d);cv.style.height=h+'px'};
  S.clear=()=>{things.clear();links.clear();nums.clear();moves=[]};
  S.pic=name=>{if(pics[name])return pics[name];const g=document.getElementById(name),im=new Image;if(g)im.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="396" viewBox="0 0 100 132">${g.innerHTML}</svg>`);im.onload=()=>paint();return pics[name]=im};
  const BASE={x:0,y:0,w:10,h:10,q:5,a:1,ring:0,ta:0,ts:14,ia:0,fx:1,zi:1,hinge:0};
  const tone=v=>{for(const k of['c','rc','tc'])if(typeof v[k]==='string')v[k]=C[v[k]].slice();if('r'in v){v.w=v.h=2*v.r;v.q=v.r;delete v.r}return v};
  const mk=(id,v)=>{const o={...BASE,c:C.ink.slice(),rc:C.blue.slice(),tc:C.ink.slice(),...tone({...v})};things.set(id,o);return o};
  S.has=id=>things.has(id);S.get=id=>things.get(id);
  S.set=(id,v)=>{const o=things.get(id)||mk(id,v);Object.assign(o,tone({...v}));for(const m of moves)if(m.o===o)for(const k in v)delete m.to[k];paint()};
  const LB={a:1,g:1,w:1.5,bend:0};
  S.link=(id,v)=>{const o=links.get(id)||{...LB,c:C.blue.slice()};Object.assign(o,tone({...v}));links.set(id,o);return o};
  S.unlink=f=>{for(const id of[...links.keys()])if(f(id))links.delete(id)};S.drop=f=>{for(const id of[...things.keys()])if(f(id))things.delete(id)};
  const push=(o,v,opt,i)=>{const d=typeof opt.delay==='function'?opt.delay(i):opt.delay||0;tone(v);for(const m of moves)if(m.o===o)for(const k in v)delete m.to[k];const m={o,to:v,from:null,t0:performance.now()+d,dur:typeof opt.dur==='function'?opt.dur(i):opt.dur??700,ease:EASE[opt.ease||'io'],ey:opt.easeY&&EASE[opt.easeY]};moves.push(m);return d+m.dur};
  const land=m=>{for(const k in m.to)m.o[k]=m.to[k]};
  /* move many things at once: [[id,{where}],...] */
  S.go=(list,opt={})=>{let end=0;list.forEach(([id,v],i)=>{const o=things.get(id)||links.get(id)||mk(id,{...v,a:0});v={...v};if(instant){Object.assign(o,tone(v));for(const m of moves)if(m.o===o)for(const k in v)delete m.to[k]}else end=Math.max(end,push(o,v,opt,i))});if(instant)return Promise.resolve();wake();return S.wait(end)};
  S.wait=ms=>{const t=run;return instant?Promise.resolve():new Promise(ok=>setTimeout(()=>t===run&&ok(),ms))};
  S.num=(i,label,v,show,opt)=>{let n=nums.get(i);const box=el.querySelector('.figs');if(!n){const d=document.createElement('div');d.innerHTML='<b></b><span></span>';box.append(d);n={v:0,d};nums.set(i,n)}n.show=show||(v=>Math.round(v));n.d.lastChild.textContent=label;if(instant||!opt){n.v=v;n.d.firstChild.textContent=n.show(v)}else{push(n,{v},opt,0);wake()}};
  S.instant=v=>{instant=v||calm.matches};S.stop=()=>{run++;moves=[]};S.idle=()=>!moves.length;
  const mixv=(a,b,u)=>Array.isArray(a)?a.map((x,i)=>x+(b[i]-x)*u):a+(b-a)*u;
  const tick=now=>{raf=0;if(!el.isConnected)return;const left=[];for(const m of moves){if(now<m.t0){left.push(m);continue}m.from??=Object.fromEntries(Object.keys(m.to).map(k=>[k,m.o[k]]));const t=clamp((now-m.t0)/m.dur,0,1),u=m.ease(t),uy=m.ey?m.ey(t):u;
      for(const k in m.to){const a=m.from[k],b=m.to[k];m.o[k]=k!=='zi'&&typeof b==='number'&&typeof a==='number'||Array.isArray(b)&&Array.isArray(a)?mixv(a,b,k==='y'?uy:u):b}if(t<1)left.push(m);else land(m)}
    moves=left;for(const n of nums.values())n.d.firstChild.textContent=n.show(n.v);paint();if(moves.length)wake()};
  const wake=()=>{raf||=requestAnimationFrame(tick)};
  const css=c=>`rgb(${c[0]|0},${c[1]|0},${c[2]|0})`;
  const one=o=>{if(o.a<.01||o.w<.1||o.x+o.w<-4||o.x-o.w>W+4||o.y+o.h<-4||o.y-o.h>H+4)return;const w=Math.max(.2,o.w*Math.abs(o.fx)),h=o.h,x=o.x-o.w/2+(o.hinge?0:(o.w-w)/2),y=o.y-h/2,q=Math.min(o.q,w/2,h/2);
    cx.globalAlpha=clamp(o.a,0,1);cx.beginPath();if(Math.abs(o.w-o.h)<.5&&q>=w/2-.3&&o.fx===1)cx.arc(o.x,o.y,w/2,0,7);else cx.roundRect(x,y,w,h,q);cx.fillStyle=css(o.c);cx.fill();
    if(o.lw){cx.lineWidth=o.lw;cx.strokeStyle=css(o.lc||C.ink);cx.stroke()}
    if(o.ring>.02){cx.globalAlpha*=Math.min(1,o.ring);const p=(o.rg??3)*o.ring;cx.lineWidth=o.rw??2;cx.strokeStyle=css(o.rc);cx.beginPath();cx.roundRect(x-p,y-p,w+2*p,h+2*p,q+p);cx.stroke()}
    if(o.ia>.01&&o.img){const im=S.pic(o.img);if(im.complete&&im.naturalWidth){cx.globalAlpha=clamp(o.a*o.ia,0,1);const iw=Math.min(o.w*.88,o.h*.9/1.32);cx.drawImage(im,o.x-iw/2,o.y+o.h/2-iw*1.32-o.h*.03,iw,iw*1.32)}}
    if(o.ta>.01&&o.txt!=null&&(!o.hinge||o.fx>.3)){cx.save();cx.globalAlpha=clamp(o.a*o.ta,0,1);cx.translate(o.x-(o.hinge?(o.w-w)/2:0),o.y);cx.scale(Math.max(.01,Math.abs(o.fx)),1);cx.fillStyle=css(o.tc);cx.font=`${o.ts}px Pagella,serif`;cx.textAlign='center';cx.textBaseline='middle';cx.fillText(o.txt,0,o.ts*.05);cx.restore()}
    if(o.knob&&o.fx>.3){cx.globalAlpha=o.a;cx.fillStyle=css(C.ink);cx.beginPath();cx.arc(x+w*.86,o.y+h*.08,Math.max(.5,o.w*.028),0,7);cx.fill()}};
  const thread=l=>{const p=things.get(l.p),q=things.get(l.to);if(!p||!q||l.a<.01||l.g<=0)return;cx.globalAlpha=l.a*Math.min(1,p.a*1.2,q.a*1.2);cx.strokeStyle=css(l.c);cx.lineWidth=l.w;cx.lineCap='round';cx.beginPath();cx.moveTo(p.x,p.y);
    if(!l.bend)cx.lineTo(p.x+(q.x-p.x)*l.g,p.y+(q.y-p.y)*l.g);else{const mx=(p.x+q.x)/2-(q.y-p.y)*l.bend,my=(p.y+q.y)/2+(q.x-p.x)*l.bend,n=Math.max(2,Math.ceil(28*l.g));for(let i=1;i<=n;i++){const t=l.g*i/n,u=1-t;cx.lineTo(u*u*p.x+2*u*t*mx+t*t*q.x,u*u*p.y+2*u*t*my+t*t*q.y)}}cx.stroke()};
  const paint=()=>{if(!W)return;const d=devicePixelRatio||1;cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,W,H);const lay=[[],[],[],[]];for(const o of things.values())lay[o.zi].push(o);lay[0].forEach(one);for(const l of links.values())if(l.w<3)thread(l);for(const l of links.values())if(l.w>=3)thread(l);lay[1].forEach(one);lay[2].forEach(one);lay[3].forEach(one);cx.globalAlpha=1};
  S.paint=paint;S.begin=()=>run;return S;
}

const SCENES={
/* ---- one game, then a hundred of them ---- */
monty(){
  const deal=()=>span(100,()=>({car:R(3),coin:R(2)}));const D={g:deal(),pick:null,won:0,n:0,rounds:[]},ME=44;
  const pick=()=>D.pick??0,open=x=>{const o=[0,1,2].filter(k=>k!==pick()&&k!==x.car);return o[o.length>1?x.coin:0]};
  const geo=s=>{const W=s.W,big=W>520,cw=W/10,rh=(s.H-14)/10,g=Math.min(cw*.29,14),r=Math.min(g*.38,4.8),Z=Math.min(W/(g*3.1),(s.H*.8)/(g*1.42));
    return{g,r,Z,at:(i,k)=>[(i%10)*cw+cw/2+(k-1)*g,Math.floor(i/10)*rh+rh/2+7]}};
  const near=(s,i,k)=>{const G=geo(s),[x,y]=G.at(i,k),[cx,cy]=G.at(ME,1),z=G.Z;return{x:(x-cx)*z+s.W/2,y:(y-cy)*z+s.H/2,w:G.g*z*.84,h:G.g*z*1.42,q:6}};
  const pile=(s,i,side,k)=>{const p=Math.min(25,(s.H-24)/18),cols=5,x0=s.W*(side?.75:.25)-(cols-1)*p/2;return{x:x0+(k%cols)*p,y:s.H-14-p/2-Math.floor(k/cols)*p,r:p*.4}};
  const drop=async(s,games,first)=>{const seat=[0,0],ord=shuffle(100),to=[],sw=x=>x.car===pick()?0:1;for(const i of ord){const b=sw(games[i]);to.push([first?`d${i}-${games[i].car}`:`n${i}`,{...pile(s,i,b,seat[b]++),c:b?'blue':'ink'}])}
    const w=seat[1];if(first){D.n=100;D.won=w}s.num(0,'won by sticking',seat[0],null,{dur:1500,ease:'line',delay:250});s.num(1,'won by switching',w,null,{dur:1500,ease:'line',delay:250});
    await s.go(to,{delay:i=>i*13,dur:760,ease:'out',easeY:'fall'})};
  return{height:w=>w>520?430:400,D,steps:[
    {say:'Three doors. One hides a car, the others hide goats. Tap one to pick it.',async run(s){const x=D.g[ME];
      for(let k=0;k<3;k++){const b=near(s,ME,k);s.set(`d${ME}-${k}`,{...b,c:'panel',zi:0,img:k===x.car?'car':'goat',ia:1});s.set('leaf'+k,{...b,c:'bg',lw:1.5,lc:s.C('ink').slice(),hinge:1,knob:1,txt:k+1,ta:1,ts:b.h*.3,rg:4,rw:3})}
      s.tap=async(px,py)=>{for(let k=0;k<3;k++){const o=s.get('leaf'+k);if(Math.abs(px-o.x)<o.w/2&&Math.abs(py-o.y)<o.h/2)return k}return null}}},
    {get say(){return`You picked door ${pick()+1}. The host knows where the car is. He opens another door, and it’s always a goat.`},async run(s){s.go([['leaf'+pick(),{ring:1}]],{dur:350,ease:'pop'});await s.wait(650);const k=open(D.g[ME]);await s.go([['leaf'+k,{fx:.07}]],{dur:900})}},
    {get say(){return`Now stand back. Here are a hundred games, and you pick door ${pick()+1} in all of them. Each blue dot is a car.`},async run(s){const G=geo(s),x=D.g[ME],to=[];
      for(let i=0;i<100;i++)for(let k=0;k<3;k++){const id=`d${i}-${k}`,g=D.g[i],[X,Y]=G.at(i,k),car=k===g.car;if(!s.has(id))s.set(id,{...near(s,i,k),c:car?'blue':'faint',zi:0,rg:G.r*.55,rw:1.3,rc:'ink'});else s.set(id,{rg:G.r*.55,rw:1.3,rc:'ink'});
        to.push([id,{x:X,y:Y,r:G.r,ia:0,c:car?'blue':'faint',a:k===open(g)?0:1,ring:k===pick()?1:0}])}
      s.go([0,1,2].map(k=>['leaf'+k,{...(([X,Y])=>({x:X,y:Y}))(G.at(ME,k)),w:2*G.r,h:2*G.r}]),{dur:1700});s.go([0,1,2].map(k=>['leaf'+k,{a:0}]),{dur:650});await s.go(to,{dur:1700})}},
    {say:'Let each car drop to the side that would have won it: your first door, or the one the host left shut.',async run(s){const off=[];for(let i=0;i<100;i++)for(let k=0;k<3;k++)off.push([`d${i}-${k}`,k===D.g[i].car?{ring:0}:{a:0,ring:0}]);await s.go(off,{dur:450});s.go([['floor0',{x:s.W*.25,y:s.H-8,w:Math.min(140,s.W*.4),h:1.5,q:0,c:'ink'}],['floor1',{x:s.W*.75,y:s.H-8,w:Math.min(140,s.W*.4),h:1.5,q:0,c:'ink'}]],{dur:500});await drop(s,D.g,true)}},
    {get say(){const w=D.won,n=D.n;return n>100?`After ${n.toLocaleString('en-GB')} games, switching has won ${pct(w/n)}. Your first door is wrong two times in three, and that’s when switching wins.`:'Your first door is wrong about two times in three, and every time it’s wrong, switching wins. Was this hundred a fluke? Play more.'},act:'Play 100 more',
      async run(s){if(!D.rounds.length)return;const g=D.rounds.at(-1);if(s.fresh){await s.go(span(100,i=>[`${D.rounds.length>1?'n'+i:`d${i}-${D.g[i].car}`}`,{y:s.H+30,a:0}]),{dur:420,delay:i=>i*2,ease:'io'})}
        s.drop(id=>/^[dn]\d/.test(id));for(let i=0;i<100;i++)s.set('n'+i,{x:s.W*(.1+.8*Math.random()),y:-12-Math.random()*40,r:4,c:'faint',zi:0});await drop(s,g,false)},
      again(){const g=deal();D.rounds.push(g);D.n+=100;D.won+=g.filter(x=>x.car!==pick()).length}}]}},

/* ---- a thousand people take a test ---- */
'rare-illness'(){
  const D={o:shuffle(1000),k:0},LV=[1,2,5,10,20,50,100];
  const home=(s,i)=>{const p=Math.min(s.W/40,(s.H-8)/25),x0=(s.W-40*p)/2;return{x:x0+(i%40)*p+p/2,y:Math.floor(i/40)*p+p/2+4,r:p*.33}};
  const flagged=n=>{const t=Math.round(n*.99),f=Math.round((1000-n)*.01);return{t,f,ill:D.o.slice(0,t),bad:D.o.slice(1000-f)}};
  const block=(s,n)=>{const{ill,bad}=flagged(n),all=[...ill,...bad],N=all.length,cols=N<=11?6:Math.ceil(Math.sqrt(N*s.W/s.H)),rows=Math.ceil(N/cols),p=Math.min(58,(s.W-10)/cols,(s.H-10)/rows);return new Map(all.map((id,j)=>{const r=Math.floor(j/cols),m=r===rows-1?N-r*cols:cols;return[id,{x:s.W/2+(j%cols-(m-1)/2)*p,y:s.H/2+(r-(rows-1)/2)*p,r:p*.34,c:j<ill.length?'blue':'warm',a:1}]}))};
  const share=n=>.99*n/(.99*n+.01*(1000-n));
  return{height:w=>w>520?430:Math.max(260,Math.round(w/40*25+8)),D,steps:[
    {say:'A thousand people, picked at random.',async run(s){for(let i=0;i<1000;i++)s.set('p'+i,{...home(s,i),c:'faint'})}},
    {say:'One of them is ill, and doesn’t know it.',async run(s){const i=D.o[0],h=home(s,i);await s.go([['p'+i,{c:'blue',r:h.r*2,zi:2}]],{dur:600,ease:'pop'})}},
    {say:'Now test everybody. The test is right 99% of the time. It catches the ill person, and wrongly flags about 1 healthy person in 100. Those are orange.',async run(s){const bad=new Set(flagged(1).bad),T=2600,sweep=i=>home(s,i).x/s.W*T;s.set('beam',{x:-6,y:s.H/2,w:2,h:s.H,q:0,c:'blue',a:.7,zi:3});s.go([['beam',{x:s.W+8}]],{dur:T,ease:'line'});
      const w=span(1000,i=>i).filter(i=>i!==D.o[0]);await s.go(w.map(i=>['p'+i,bad.has(i)?{c:'warm',r:home(s,i).r*2,zi:2}:{c:'line'}]),{delay:j=>sweep(w[j]),dur:j=>bad.has(w[j])?500:260,ease:'pop'});s.set('beam',{a:0})}},
    {say:'Everyone in the clear goes home. Look who’s left: eleven people with a positive result, and only one of them is ill.',async run(s){const B=block(s,1),out=span(1000,i=>i).filter(i=>!B.has(i));s.go(out.map(i=>['p'+i,{a:0,y:home(s,i).y+26}]),{delay:j=>Math.floor(out[j]/40)*14,dur:520,ease:'io'});await s.wait(650);
      await s.go([...B].map(([i,v])=>['p'+i,{...v,zi:2}]),{delay:j=>j*45,dur:1100})}},
    {get say(){const n=LV[D.k];return n===1?'So a positive result means a 9% chance of being ill. The test isn’t bad. The illness is rare. Drag the slider to make it more common.':n===10?'At 1 person in 100, a positive result is a coin toss.':n<10?`With ${n} ill in every 1,000, most positive results are still false alarms.`:`With ${n} ill in every 1,000, most positive results are real. It’s the same test.`},
      ui:s=>`<label class="rg"><span>People ill in every 1,000 <output>${LV[D.k]}</output></span><input type="range" min="0" max="6" step="1" value="${D.k}"></label>`,
      input(v,out){D.k=v;out.textContent=LV[v]},
      async run(s){const n=LV[D.k],B=block(s,n),F=flagged(n);s.num(0,'really ill',F.t,null,{dur:700});s.num(1,'false alarms',F.f,null,{dur:700});s.num(2,'chance you’re ill',share(n),whole,{dur:700});
        await s.go(span(1000,i=>['p'+i,B.has(i)?{...B.get(i),zi:2}:{a:0}]),{dur:800})}}]}},

/* ---- a room fills up ---- */
birthday(){
  const D={b:span(60,()=>R(365)),n:23},MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
  const day=d=>{const t=new Date(Date.UTC(2025,0,1+d));return t.getUTCDate()+' '+MON[t.getUTCMonth()]};
  const ring=(s,i,n)=>{const r=Math.min(s.W,s.H)/2-14,a=2*Math.PI*i/n-Math.PI/2;return n===1?{x:s.W/2,y:s.H/2}:{x:s.W/2+r*Math.cos(a),y:s.H/2+r*Math.sin(a)}};
  const chance=n=>{let q=1;for(let i=1;i<n;i++)q*=1-i/365;return 1-q},size=n=>n>40?5:n>14?6.5:8.5;
  const count=(s,n,o)=>{s.num(0,n===1?'person':'people',n);s.num(1,n===2?'pair':'pairs',n*(n-1)/2,v=>Math.round(v).toLocaleString('en-GB'),o);s.num(2,'chance of a match',chance(n),v=>v===0?'0%':pct(v),o)};
  const thin=n=>n<8?1.6:n<16?1:n<30?.7:.45;
  const arrive=async(s,n,dur)=>{const j=n-1,to=ring(s,j,n);s.set('p'+j,{x:to.x+(to.x-s.W/2)*.25,y:to.y+(to.y-s.H/2)*.25,r:0,c:'blue',zi:1});count(s,n,{dur});
    for(let i=0;i<j;i++)s.link(`${i}-${j}`,{p:'p'+j,to:'p'+i,c:'blue',w:thin(n)*1.5,g:0,a:1});s.go(span(n,i=>['p'+i,{...ring(s,i,n),r:size(n),c:i===j?'blue':'ink'}]),{dur,ease:'out'});
    await s.go(span(j,i=>[`${i}-${j}`,{g:1}]),{dur,delay:i=>Math.min(i*18,dur*.4)});s.go(span(j,i=>[`${i}-${j}`,{c:'pale',w:thin(n)}]),{dur:500})};
  const twins=n=>{const m=[];for(let j=1;j<n;j++)for(let i=0;i<j;i++)if(D.b[i]===D.b[j])m.push([i,j]);return m};
  const settle=async(s,n)=>{const m=twins(n),hot=new Set(m.flat()),key=new Set(m.map(([i,j])=>`${i}-${j}`)),to=[];s.drop(id=>+id.slice(1)>=n);s.unlink(id=>+id.split('-')[1]>=n);
    for(let j=0;j<n;j++){if(!s.has('p'+j))s.set('p'+j,{...ring(s,j,n),r:0,c:'ink'});for(let i=0;i<j;i++){const id=`${i}-${j}`;s.link(id,{p:'p'+j,to:'p'+i});to.push([id,key.has(id)?{g:1,c:'warm',w:3.2,a:1}:{g:1,c:m.length?'line':'pale',w:thin(n),a:1}])}}
    s.go(span(n,i=>['p'+i,{...ring(s,i,n),r:hot.has(i)?size(n)*1.5:size(n),c:hot.has(i)?'warm':'ink'}]),{dur:420,ease:'out'});await s.go(to,{dur:420})};
  return{height:w=>w>520?460:Math.min(w,420),D,steps:[
    {say:'One person walks into a room. There’s nobody to share a birthday with.',async run(s){s.set('p0',{...ring(s,0,1),r:9,c:'ink'});count(s,1)}},
    {say:'A second arrives. A line joins every pair, and each line is one chance of a match, 1 in 365.',async run(s){await arrive(s,2,900)}},
    {say:'The third is joined to both of them. The fourth will be joined to three.',async run(s){await arrive(s,3,900);await s.wait(300);await arrive(s,4,900)}},
    {say:'Keep going. Each newcomer brings a line to everybody already there, so the lines pile up far faster than the people.',async run(s){for(let n=5;n<=23;n++){await arrive(s,n,n<8?620:n<14?380:240);await s.wait(n<8?120:0)}}},
    {get say(){const m=twins(D.n);if(!m.length)return`In this room of ${D.n}, nobody shares a birthday. Drag to let more people in, or try another room.`;const d=[...new Set(m.map(([i])=>D.b[i]))];const who=new Set(m.flat()).size;return d.length===1?`Found one. In this room of ${D.n}, ${['','','two','three','four','five'][who]||who} people were born on ${day(d[0])}. Drag to change how many are here, or try another room.`:`In this room of ${D.n}, ${d.length} different birthdays are shared. Drag to change how many are here, or try another room.`},
      ui:()=>`<label class="rg"><span>People in the room <output>${D.n}</output></span><input type="range" min="2" max="60" step="1" value="${D.n}"></label>`,input(v,out){D.n=v;out.textContent=v},act:'Another room',again(){D.b=span(60,()=>R(365))},
      async run(s){count(s,D.n,{dur:300});await settle(s,D.n)}}]}},

/* ---- riffling a new pack, and picking it up again in order ---- */
'seven-shuffles'(){
  const N=52,D={o:[span(N,i=>i)],cut:[]};
  const riffle=()=>{const d=D.o.at(-1);let k=0;for(let i=0;i<N;i++)k+=R(2);const a=d.slice(0,k),b=d.slice(k),o=[];while(a.length||b.length)o.push(Math.random()*(a.length+b.length)<a.length?a.shift():b.shift());D.o.push(o);D.cut.push(k)};
  for(let i=0;i<3;i++)riffle();
  const rows=o=>{const at=[];o.forEach((c,i)=>at[c]=i);const r=[0];for(let c=1;c<N;c++)r[c]=r[c-1]+(at[c]<at[c-1]?1:0);return{at,r,n:r[N-1]+1}};
  const mixc=(s,c)=>{const a=s.C('blue'),b=s.C('faint'),t=c/(N-1);return a.map((v,i)=>v+(b[i]-v)*t)};
  const top=s=>Math.min(78,s.W*.2),place=(s,i,lift=0)=>{const p=s.W/N;return{x:p*(i+.5),y:top(s)/2+22+lift,w:p*.8,h:top(s),q:Math.min(2.5,p*.3)}};
  const under=(s,o,c,w)=>{const p=s.W/N,y0=top(s)+64,h=Math.min(17,(s.H-y0-6)/Math.max(8,w.n));return{x:p*(w.at[c]+.5),y:y0+h*(w.r[c]+.5),w:p*.8,h:h*.74,q:Math.min(2,h*.3),a:1}};
  const lay=async(s,k,slow)=>{const o=D.o[k],cut=D.cut[k-1],was=D.o[k-1],at=[];was.forEach((c,i)=>at[c]=i);const now=[];o.forEach((c,i)=>now[c]=i);const m=slow?1:.55;
    await s.go(span(N,c=>['k'+c,{a:0}]),{dur:220*m});
    await s.go(span(N,c=>['c'+c,{...place(s,at[c],at[c]<cut?-9:9),x:place(s,at[c]).x+(at[c]<cut?-1:1)*0}]),{dur:420*m});
    await s.go(span(N,c=>['c'+c,{x:place(s,now[c]).x}]),{dur:820*m,delay:c=>now[c]*9*m});await s.go(span(N,c=>['c'+c,place(s,now[c])]),{dur:320*m})};
  const pick=async(s,k,slow)=>{const o=D.o[k],w=rows(o),m=slow?1:.5;for(let c=0;c<N;c++)s.set('k'+c,{...place(s,w.at[c]),c:mixc(s,c),a:0});s.num(1,w.n===1?'pass, in order':'passes, in order',w.n,null,{dur:(slow?1500:700),ease:'line'});
    await s.go(span(N,c=>['k'+c,under(s,o,c,w)]),{dur:520,delay:c=>c*26*m,ease:'out'})};
  const head=(s,k)=>{s.num(0,k===1?'riffle':'riffles',k);if(k>3)s.num(2,'for a mixed pack, roughly',26)};
  return{height:w=>w>520?430:400,D,steps:[
    {say:'A new pack, in perfect order. The first card is the darkest, the last is the palest.',async run(s){for(let c=0;c<N;c++)s.set('c'+c,{...place(s,c),c:mixc(s,c)});head(s,0)}},
    {say:'Riffle it once: cut it in two, and let the halves fall together. It looks a mess already.',async run(s){head(s,1);await lay(s,1,true)}},
    {get say(){const n=rows(D.o[1]).n;return`But look. Go through from left to right, picking the cards up in their old order. ${n===2?'It takes just two passes, because each half is still in order.':'It takes only one pass.'}`},async run(s){await pick(s,1,true)}},
    {get say(){return`Riffle again. Each riffle can at most double the number of passes. After three it can’t be more than eight, and a mixed pack needs about 26.`},async run(s){head(s,2);await lay(s,2);await pick(s,2);await s.wait(700);head(s,3);await lay(s,3);await pick(s,3)}},
    {get say(){const k=D.o.length-1,n=rows(D.o[k]).n;return k===3?'So a few riffles leave most of the old order in place, whatever it looks like. Keep going, and watch the ladder underneath dissolve.':k<5?`${k} riffles, ${n} passes. The old order is still easy to see.`:k<7?`${k} riffles, ${n} passes. Nearly there.`:k===7?`Seven riffles, ${n} passes. That’s the usual advice, and from here it’s hard to tell from a mixed pack.`:`${k} riffles, ${n} passes. The old order is as good as gone.`},act:'Riffle again',
      again(){riffle()},async run(s){const k=D.o.length-1;head(s,k);s.num(2,'for a mixed pack, roughly',26);if(k===3)return;if(s.fresh){s.fresh=false;await lay(s,k)}else for(let i=0;i<N;i++)s.set('c'+D.o[k][i],place(s,i));await pick(s,k)}}]}},

/* ---- the hundred boxes unfold into rings ---- */
'hundred-prisoners'(){
  const cut=q=>{const seen=new Set,L=[];for(let i=0;i<100;i++)if(!seen.has(i)){const l=[];let j=i;while(!seen.has(j)){seen.add(j);l.push(j);j=q[j]}L.push(l)}return L.sort((a,b)=>b.length-a.length)};
  let L,mine;do{L=cut(shuffle(100));mine=L.slice(1).find(l=>l.length>=5&&l.length<=7)}while(!mine);const D={L,mine,seen:[],free:0};
  const side=s=>Math.min(s.W,s.H),grid=(s,i)=>{const p=(side(s)-10)/10,x0=(s.W-10*p)/2;return{x:x0+(i%10)*p+p/2,y:Math.floor(i/10)*p+p/2+5,w:p*.84,h:p*.84,q:p*.18,ts:p*.38}};
  const rings=(s,L)=>{const put=[],rad=n=>n===1?0:n===2?.5:.5/Math.sin(Math.PI/n);let far=0;L.forEach((l,k)=>{const r=rad(l.length);let best;if(!k)best=[0,0];else for(let d=0;!best;d+=.35)for(let t=0,n=Math.max(1,Math.ceil(d*5));t<n&&!best;t++){const a=2*Math.PI*(t+k*.37)/n,x=d*Math.cos(a),y=d*Math.sin(a);if(put.every(o=>{const e=Math.hypot(x-o.x,y-o.y);return e>r+o.r+1.5||e+r+1.5<o.r}))best=[x,y]}put.push({x:best[0],y:best[1],r,l})});
    const X=put.flatMap(o=>[o.x-o.r-.5,o.x+o.r+.5]),Y=put.flatMap(o=>[o.y-o.r-.5,o.y+o.r+.5]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),k=Math.min((s.W-8)/(x1-x0),(s.H-8)/(y1-y0),34),m=new Map;
    for(const o of put)o.l.forEach((b,i)=>{const a=2*Math.PI*i/o.l.length-Math.PI/2;m.set(b,{x:s.W/2+(o.x+o.r*Math.cos(a)-(x0+x1)/2)*k,y:s.H/2+(o.y+o.r*Math.sin(a)-(y0+y1)/2)*k,w:k*.74,h:k*.74,q:k*.16,ts:k*.34,ta:k>27?1:0})});return m};
  const wire=(s,L,c)=>{s.unlink(()=>true);L.forEach((l,k)=>{if(l.length>1)l.forEach((b,i)=>{if(l.length===2&&i)return;s.link('w'+b,{p:'b'+b,to:'b'+l[(i+1)%l.length],c:c(k),w:1.6,g:1,a:0})})})};
  const flip=async(s,i,txt,c)=>{await s.go([['b'+i,{fx:0}]],{dur:170,ease:'line'});s.set('b'+i,{txt,c,tc:c==='blue'?'white':'ink'});await s.go([['b'+i,{fx:1}]],{dur:240,ease:'out'})};
  const hop=async(s,k)=>{const n=mine.length,a=mine[k],b=mine[(k+1)%n];s.link('h'+k,{p:'b'+a,to:'b'+b,g:0,a:1,w:2,c:'blue',bend:.14});await s.go([['h'+k,{g:1}]],{dur:620})};
  const verdict=(s,L)=>{const bad=L[0].length>50;return s.go([...L.flatMap((l,k)=>l.map(b=>['b'+b,{c:k?'faint':bad?'warm':'blue',tc:k?'ink':'white'}])),...L.flatMap((l,k)=>l.filter((_,i)=>l.length>2||l.length===2&&!i).map(b=>['w'+b,{c:k?'faint':bad?'warm':'blue'}]))],{dur:600})};
  const N=i=>i+1;
  return{height:w=>w>520?470:w,D,steps:[
    {say:`A hundred boxes, and a slip with one prisoner’s number inside each. This is prisoner ${N(mine[0])}. He goes to box ${N(mine[0])}.`,async run(s){for(let i=0;i<100;i++)s.set('b'+i,{...grid(s,i),c:'panel',txt:N(i),ta:1,zi:0,rw:2.5,rg:3});await s.go([['b'+mine[0],{ring:1,zi:1}]],{dur:500,ease:'pop'})}},
    {say:`He opens it. The slip says ${N(mine[1])}. That isn’t his number, but it tells him which box to try next.`,async run(s){await flip(s,mine[0],N(mine[1]),'blue');await s.wait(450);await hop(s,0);await s.go([['b'+mine[1],{ring:1,zi:1}]],{dur:350,ease:'pop'})}},
    {say:`Each slip sends him on to another box, until one says ${N(mine[0])}. That’s him. The trail always comes home, because every box is pointed to by exactly one slip.`,async run(s){const n=mine.length;for(let k=1;k<n;k++){s.set('b'+mine[k],{ring:1,zi:1});await flip(s,mine[k],N(mine[(k+1)%n]),'blue');await s.wait(140);await hop(s,k)}await s.go([['b'+mine[0],{rg:7}]],{dur:260,ease:'out'});await s.go([['b'+mine[0],{rg:3}]],{dur:300})}},
    {say:'Now pull the boxes apart, so that each sits next to the one its slip points to. The hundred boxes were rings all along.',async run(s){const P=rings(s,D.L);s.go(mine.map(b=>['b'+b,{ring:0}]),{dur:250});for(const b of mine)s.set('b'+b,{txt:N(b)});await s.go(mine.map((_,k)=>['h'+k,{a:0}]),{dur:350});wire(s,D.L,k=>D.L[k]===mine?'blue':'faint');for(let i=0;i<100;i++)s.set('b'+i,{zi:mine.includes(i)?2:1});
      const ord=[...mine,...D.L.filter(l=>l!==mine).flat()],at=new Map(ord.map((b,i)=>[b,i]));s.go(ord.map((b,i)=>['b'+b,i<mine.length?P.get(b):{...P.get(b),c:'faint'}]),{delay:i=>i<mine.length?i*50:700+(i-mine.length)*9,dur:1300});await s.wait(1500);await s.go(D.L.filter(l=>l.length>1).flatMap(l=>l.slice(0,l.length===2?1:undefined)).map(b=>['w'+b,{a:1}]),{dur:700})}},
    {get say(){const n=D.L[0].length;return`Following the slips just walks you round your own ring. Everyone may open 50 boxes, so only a ring longer than 50 is trouble. The biggest here has ${n}. ${n>50?'Too long: all '+n+' prisoners on it fail together.':'Short enough: everybody goes free.'}`},async run(s){await verdict(s,D.L)}},
    {get say(){const n=D.seen.length;if(!n)return'So a hundred prisoners need just one piece of luck: no ring longer than 50. Shuffle the slips and see how often they get it.';const b=D.seen.at(-1)[0].length;return`The biggest ring has ${b}, so ${b>50?'they fail':'everybody goes free'}. In the long run they go free about 31% of the time.`},act:'Shuffle',again(){const L=cut(shuffle(100));D.seen.push(L);if(L[0].length<=50)D.free++},
      async run(s){if(!D.seen.length)return;const L=D.seen.at(-1),P=rings(s,L);s.num(0,D.seen.length===1?'shuffle':'shuffles',D.seen.length);s.num(1,'went free',D.free);s.num(2,'success so far',D.free/D.seen.length,whole,{dur:500});
        s.unlink(()=>true);s.go(span(100,i=>['b'+i,{c:'faint',tc:'ink'}]),{dur:300});await s.go(span(100,i=>['b'+i,P.get(i)]),{delay:i=>i*3,dur:1100});wire(s,L,()=>'faint');await s.go([...P.keys()].filter(b=>L.some(l=>l.length>2&&l.includes(b)||l.length===2&&l[0]===b)).map(b=>['w'+b,{a:1}]),{dur:350});await verdict(s,L)}}]}}
};

globalThis.SEE={has:id=>Object.hasOwn(SCENES,id),mount(el,id){
  el.innerHTML='<h2>See it happen</h2><p class="said" aria-live="polite"></p><div class="walk"><button class="btn">Next</button><button class="line">Back</button><button class="over" hidden>Start again</button><span></span></div><canvas role="img"></canvas><i class="probe" hidden></i><div class="figs"></div><div class="extra"></div>';
  const q=c=>el.querySelector(c),cv=q('canvas'),said=q('.said'),figs=q('.figs'),extra=q('.extra'),next=q('.btn'),back=q('.line'),over=q('.over'),count=q('.walk span'),s=stage(el);let A=SCENES[id](),k=0,W=0,busy=0;
  const words=()=>{const t=A.steps[k].say;said.textContent=t;cv.setAttribute('aria-label',t)};
  const controls=()=>{const st=A.steps[k],last=k===A.steps.length-1;next.textContent=last?st.act||'Start again':'Next';back.disabled=k===0;over.hidden=!(last&&st.act);count.textContent=`${k+1} of ${A.steps.length}`;cv.style.cursor=s.tap?'pointer':'';
    if(st.ui){if(!extra.firstChild){extra.innerHTML=st.ui(s);const r=extra.querySelector('input'),o=extra.querySelector('output');r.oninput=()=>{st.input(+r.value,o);s.stop();s.instant(false);words();st.run(s)}}}else extra.innerHTML=''};
  /* put everything where it should be at the end of step n */
  const settle=async n=>{s.stop();s.clear();figs.innerHTML='';s.tap=null;s.fresh=false;s.instant(true);for(let i=0;i<=n;i++)await A.steps[i].run(s);if(n)s.tap=null};
  const show=async(to,move)=>{const mine=++busy;if(move){await settle(to-1);if(mine!==busy)return}k=to;s.instant(!move);s.tap=null;s.fresh=false;if(!move){await settle(k);if(mine!==busy)return}words();controls();if(move)A.steps[k].run(s);s.paint();controls()};
  const more=()=>{const st=A.steps[k];s.stop();st.again();s.instant(false);s.fresh=true;words();st.run(s)};
  next.onclick=()=>{const last=k===A.steps.length-1;if(!last){A.D.pick??=0;show(k+1,true)}else if(A.steps[k].act)more();else over.onclick()};
  back.onclick=()=>show(k-1,false);over.onclick=()=>{A=SCENES[id]();extra.innerHTML='';show(0,false);next.focus({preventScroll:true})};
  cv.onclick=async e=>{if(!s.tap||k)return;const b=cv.getBoundingClientRect(),v=await s.tap(e.clientX-b.left,e.clientY-b.top);if(v!==null){A.D.pick=v;show(1,true)}};
  new ResizeObserver((_,ro)=>{if(!el.isConnected){ro.disconnect();return}const w=Math.floor(cv.clientWidth);if(w&&w!==W){W=w;s.size(w,A.height(w));s.tint();show(k,false)}}).observe(cv);
  matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>{if(el.isConnected&&W){s.tint();show(k,false)}});document.fonts?.ready.then(()=>s.paint());
}};
}
