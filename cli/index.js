#!/usr/bin/env node
/* Probability Through Puzzles, in a terminal. It uses the website's own puzzle files, so both always agree.
   Run it with:  node cli            (from the top folder)
                 node cli monty      (one puzzle, by name or number) */
const fs=require('fs'),path=require('path'),os=require('os'),vm=require('vm');
const D=require('./draw.js');const{El,col,bold,dim,ital,pill,link,len,pad,mid,wrap,flow}=D;
const SRC=path.join(__dirname,'..','website-source'),SAVE=process.env.PTP_SAVE||path.join(os.homedir(),'.probability-through-puzzles.json');
const rd=f=>fs.readFileSync(path.join(SRC,f),'utf8');
if(!fs.existsSync(SRC)){console.error('I can’t find the website-source folder. Keep the cli folder beside it.');process.exit(1)}

/* ---- the puzzles ---- */
const box=vm.createContext({console});
vm.runInContext(['game/lib.js',...[1,2,3,4,5,6,7,8,9].map(i=>`game/p${i}.js`),'p10.js','p11.js','p12.js','order.js','again.js'].map(rd).join('\n')+';this.ALL=ALL;this.CH=CH;this.AGAIN=AGAIN',box);
const{ALL,CH,AGAIN}=box,byId=Object.fromEntries(ALL.map(p=>[p.id,p]));
const num=v=>v.toLocaleString('en-US'),defs=p=>Object.fromEntries((p.o||[]).map(o=>[o[0],o[3]??o[2][0][0]]));
let S;/* the shared lists: explainers, notes, links, the ten */

/* ---- what is remembered, in one small file ---- */
let mem={};try{const m=JSON.parse(fs.readFileSync(SAVE,'utf8'));if(m&&typeof m==='object')mem=m}catch{}
const keep=()=>{try{fs.writeFileSync(SAVE,JSON.stringify(mem))}catch{}};
const me=id=>mem[id]??={};

/* ---- guesses and answers: the same rules as the website ---- */
const FRAC=/^\d{1,7}(?:\.\d+)? ?(?:\/|in|out of) ?\d{1,9}(?:\.\d+)?$/;
const read=(s,q)=>{s=s.trim().toLowerCase().replace(/\s+/g,' ');if(!s)return{};
  if(q.g[0]!=='%'){const v=/^[\d,]*\.?\d+$/.test(s)?+s.replace(/,/g,''):NaN,[,lo,hi]=q.g;return Number.isNaN(v)?{no:'Type a number.'}:v<lo||v>hi?{no:`Somewhere from ${num(lo)} to ${num(hi)}.`}:{v}}
  s=s.replace(/(\d),(\d)/g,'$1.$2');let v,gs;const m=s.match(/^(\d*\.?\d+) ?(%|per ?cent)?$/);
  if(FRAC.test(s)){const[x,y]=s.split(/\/|in|out of/).map(Number);if(!y)return{no:'The second number can’t be 0.'};v=100*x/y;gs=s}
  else if(m)v=!m[2]&&s.includes('.')&&+m[1]<=1?100*m[1]:+m[1];else return{no:'Try 30%, 3/10 or 3 in 10.'};
  return v>100?{no:'A chance can’t be more than 100%.'}:{v:Math.round(v*1e4)/1e4,gs}};
const asFrac=t=>{for(let b=2;b<=40;b++){const x=t*b/100,n=Math.round(x);if(n>0&&n<b&&Math.abs(x-n)<1e-9)return n+'/'+b}return''};
const truth=q=>q.g[0]==='%'?100*q.odds(defs(q))[q.gi||0]:q.g[0]==='#'?q.g[3]:q.g[2];
const near=q=>{const g=me(q.id).g,t=truth(q);if(g===undefined||g==='skip'||t===null)return null;return q.g[0]==='c'?g===t:Math.abs(g-t)<=(q.g[0]==='%'?Math.max(4,Math.min(8,Math.min(t,100-t)/2)):(q.g[4]||0)+1e-9)};
const nice=v=>v<1&&v>0?v.toFixed(2):v<10&&v%1?v.toFixed(1):String(Math.round(v));
const said=(q,v)=>q.g[0]==='c'?q.g[1][v]:q.g[0]==='%'?nice(v)+'%':`${num(Math.round(v*10)/10)} ${q.g[5]||''}`.trim();
const recN=q=>q.rec?q.rec.length:q.bars?1:q.n.length;

/* ---- the screen ---- */
const out=process.stdout,cols=()=>out.columns||80,rows=()=>out.rows||24;
let view,scroll=0,maxScroll=0,due=0;
const paint=()=>{if(due)return;due=1;setImmediate(()=>{due=0;frame()})};
function frame(){
  if(!view)return;
  const c=cols(),r=rows(),w=Math.min(c-4,76),left=' '.repeat(Math.max(2,(c-w)>>1));
  if(c<44||r<14){out.write('\x1b[2J\x1b[H'+['Please make this','window a bit bigger.'].slice(0,r).join('\r\n'));return}
  const v=view.draw(w,r-4),body=v.body,foot=v.foot,room=r-3-foot.length;
  if(v.follow!==undefined){if(v.follow<scroll+1)scroll=v.follow-1;if(v.follow>scroll+room-3)scroll=v.follow-room+3}
  maxScroll=Math.max(0,body.length-room);scroll=Math.max(0,Math.min(scroll,maxScroll));
  const part=body.slice(scroll,scroll+room);while(part.length<room)part.push('');
  const more=maxScroll?(scroll<maxScroll?dim('↓ more'):dim('↑ back up')):'';
  const all=['',...part,mid(more,w),...foot,''];
  out.write('\x1b[?2026h\x1b[H'+all.slice(0,r).map(l=>left+l+'\x1b[K').join('\r\n')+'\x1b[J\x1b[?2026l');
}
const go=v=>{view?.leave?.();view=v;scroll=0;paint()};
const key=(k,t)=>`${bold(k)} ${dim(t)}`;
const foot=(w,...a)=>flow(a.filter(Boolean).map(x=>key(...x)),w,3);
let raw=false;
function start(){out.write('\x1b[?1049h\x1b[?25l\x1b]0;Probability Through Puzzles\x07');process.stdin.setRawMode(true);raw=true;process.stdin.resume();process.stdin.setEncoding('utf8')}
function stop(){if(!raw)return;raw=false;try{process.stdin.setRawMode(false)}catch{}out.write('\x1b[?25h\x1b[?1049l')}
function quit(n=0){keep();stop();process.exit(n)}
const NAMES={'\x1b[A':'up','\x1b[B':'down','\x1b[C':'right','\x1b[D':'left','\x1bOA':'up','\x1bOB':'down','\x1bOC':'right','\x1bOD':'left','\x1b[5~':'pgup','\x1b[6~':'pgdn','\x1b[H':'home','\x1b[F':'end','\x1b[Z':'back-tab','\t':'tab','\r':'enter','\n':'enter','\x7f':'del','\b':'del','\x1b':'esc','\x03':'ctrl-c'};
function keys(s){for(const m of s.matchAll(/\x1b\[[0-9;]*[A-Za-z~]|\x1bO[A-D]|[\s\S]/gu)){const k=NAMES[m[0]]||m[0];if(k==='ctrl-c')quit();
    if(k==='pgdn'){scroll+=rows()-8;paint();continue}if(k==='pgup'){scroll-=rows()-8;paint();continue}
    if(k.length===1||NAMES[m[0]])view.key(k);paint()}}

/* ---- a list to choose from ---- */
class List{
  constructor(o){Object.assign(this,{sel:0,find:null},o);this.fix()}
  fix(){this.all=this.make(this.find||'');this.hits=this.all.map((x,i)=>x.go?i:-1).filter(i=>i>=0);this.sel=Math.max(0,Math.min(this.sel,this.hits.length-1))}
  draw(w){const b=[],on=this.hits[this.sel];let at=0;b.push(bold(this.title));for(const l of wrap(this.say(),w))b.push(dim(l));
    if(this.find!==null)b.push('',`Find: ${this.find}${col('azure','▏')}`);b.push('');
    this.all.forEach((x,i)=>{if(x.head){b.push('',bold(x.head),...wrap(x.sub||'',w).map(dim));return}if(i===on)at=b.length;b.push((i===on?col('azure','❯ '):'  ')+(i===on?bold(x.t):x.t)+(x.note?'  '+dim(x.note):''))});
    if(!this.hits.length)b.push(dim('Nothing matches that. Try “coin”, “test” or “birthday”.'));
    if(this.sel===0)at=1;
    return{body:b,foot:foot(w,['↑↓','move'],['enter','open'],...(this.find!==null?[['esc','stop searching']]:this.foot)),follow:at}}
  key(k){if(this.find!==null&&k!=='up'&&k!=='down'&&k!=='enter'){if(k==='esc')this.find=null;else if(k==='del')this.find=this.find.slice(0,-1);else if(k.length===1)this.find+=k;else return;this.sel=0;this.fix();return}
    const n=this.hits.length;if(k==='up'||k==='k')this.sel=(this.sel+n-1)%n||0;else if(k==='down'||k==='j')this.sel=(this.sel+1)%n||0;else if(k==='home')this.sel=0;else if(k==='end')this.sel=n-1;
    else if(k==='enter'||k==='right'){const x=this.all[this.hits[this.sel]];if(x)x.go()}else this.on(k)}
}
const mark=q=>{const m=me(q.id),n=near(q);return!m.done?dim('·'):n===null?dim('●'):n?col('azure','●'):col('azure','○')};
const row=(q,go)=>({t:`${mark(q)} ${dim(String(q.no).padStart(3))}  ${q.t}`,go});
let homeAt=0;
function home(){
  const v=new List({title:'Probability Through Puzzles',sel:homeAt,
    say:()=>{const d=ALL.filter(q=>me(q.id).done),j=d.filter(q=>near(q)!==null);return d.length?`${d.length} of ${ALL.length} opened. Your gut was close on ${j.filter(near).length} of ${j.length} guesses. ● is close, ○ is fooled.`:`${ALL.length} puzzles about chance. Guess first, play it, test it, then see why. New here? Press t for ten to start with.`},
    make:f=>CH.flatMap((h,i)=>{const ps=ALL.filter(q=>q.ch===i+1&&(!f||(q.t+' '+q.q).toLowerCase().includes(f.toLowerCase())));return ps.length?[{head:h.t,sub:f?'':h.d},...ps.map(q=>row(q,()=>{homeAt=f?homeAt:v.sel;go(new Puzzle(q))}))]:[]}),
    foot:[['t','first ten'],['e','explainers'],['r','surprise me'],['/','search'],['q','quit']],
    on:k=>{if(k==='q'||k==='esc')return k==='q'&&quit();if(k==='t')ten();else if(k==='e')explain();else if(k==='r')go(new Puzzle(ALL[Math.floor(Math.random()*ALL.length)]));else if(k==='/'){v.find='';v.sel=0}}});go(v)}
function ten(){const ps=S.TEN.map(i=>byId[i]),nx=ps.findIndex(q=>!me(q.id).done),v=new List({title:'Ten puzzles to start with',sel:Math.max(0,nx),say:()=>'Most of them fool most people, and each holds a big idea about chance. Guess before you play.',make:()=>ps.map((q,i)=>({t:`${mark(q)} ${dim(String(i+1).padStart(2))}  ${q.t}`,go:()=>go(new Puzzle(q,i))})),foot:[['esc','all puzzles'],['q','quit']],on:k=>{if(k==='q')quit();if(k==='esc'||k==='left')home()}});go(v)}
function explain(){const v=new List({title:'Explainers',say:()=>'The ideas behind the puzzles, in plain words.',make:()=>[{t:S.INTRO.t,go:()=>go(new Page({...S.INTRO,slug:'introduction'},explain))},...S.EXP.map(e=>({t:e.t,go:()=>go(new Page(e,explain))}))],foot:[['esc','all puzzles'],['q','quit']],on:k=>{if(k==='q')quit();if(k==='esc'||k==='left')home()}});go(v)}

/* ---- an explainer, to read ---- */
const words=s=>s.replace(/\*\*(.+?)\*\*/g,(_,x)=>x.split(' ').map(bold).join(' ')).replace(/\*(.+?)\*/g,(_,x)=>x.split(' ').map(ital).join(' '));
class Page{
  constructor(e,back){this.e=e;this.back=back}
  draw(w){const e=this.e,b=[bold(e.t),...wrap(e.q,w).map(dim),''];w=Math.min(w,72);
    for(const x of S.SHORT.filter(x=>x[0]===e.slug))b.push(col('azure',bold(x[1])),...wrap(words(x[2]),w),'');
    for(const x of e.body.trim().split(/\n\s*\n/)){let m;if(m=x.match(/^## (.+)/))b.push('',bold(m[1]),'');else if(/^@fig/.test(x))continue;else if(m=x.match(/^@try (.+)/))b.push(...wrap('Try it: '+m[1].split(' ').map(i=>`${byId[i].no}. ${byId[i].t}`).join(', '),w).map(dim),'');else b.push(...wrap(words(x.replace(/\n/g,' ')),w),'')}
    if(S.MOREX[e.slug])b.push(more(S.MOREX[e.slug]),'');
    if(e.p)b.push('',bold('Puzzles on this idea'),...e.p.map(i=>byId[i]).sort((a,c)=>a.no-c.no).map(q=>`${mark(q)} ${dim(String(q.no).padStart(3))}  ${q.t}`));
    return{body:b,foot:foot(w,['↑↓','read'],['space','next page'],['esc','back'],['q','quit'])}}
  key(k){if(k==='down'||k==='j')scroll++;else if(k==='up'||k==='k')scroll--;else if(k===' ')scroll+=rows()-8;else if(k==='home')scroll=0;else if(k==='end')scroll=1e6;else if(k==='esc'||k==='left')this.back();else if(k==='q')quit()}
}
const more=([,url,place,hard])=>link(url,`Read more ${place==='Wikipedia'?'on':'in'} ${place}`)+(hard?dim('  '+hard):'');

/* ---- a puzzle ---- */
const SIM={},OPT={},MAX=1e7,clean=()=>({n:0,w:[0,0,0],h:[],voids:0,pts:[]});
const TABS=['Play','Test','Why'];
class Puzzle{
  constructor(p,tenAt=-1){this.p=p;this.ten=tenAt;this.o=OPT[p.id]??=defs(p);SIM[p.id]??=clean();this.tab=0;this.typed='';this.pick=0;this.row=0;this.tok=0;this.acts=[];this.say='';this.board=new El('root');this.last=[];if(me(p.id).g!==undefined)this.stage()}
  leave(){this.tok++;this.job=0;keep()}
  get L(){return SIM[this.p.id]}
  get known(){return this.L.n>=100||me(this.p.id).done}
  step(d){const nx=this.ten>=0?byId[S.TEN[this.ten+d]]:ALL[this.p.no-1+d];if(nx)go(new Puzzle(nx,this.ten>=0?this.ten+d:-1));else if(d>0)home()}
  /* the hands-on games ask for the same few things here as on the website */
  tools(){const t=this.tok,on=()=>t===this.tok,never=new Promise(()=>{}),V=this;
    return{el:this.board,show(h){if(on()){V.board.innerHTML=h;paint()}},say(s){if(on()){V.say=s.replace('Red dots are people','Blue dots are people').replace('the blue ring','the ringed one');paint()}},
      ask(a){if(!on())return never;return new Promise(ok=>{V.tap=null;V.acts=a;V.sel=0;V.done=ok;V.jump=1;paint()})},
      tap(s){if(!on())return never;return new Promise(ok=>{V.acts=[];V.tap={s,at:0,n:''};V.done=ok;V.light();paint()})},
      wait:ms=>on()?new Promise(ok=>setTimeout(ok,ms)).then(()=>on()?0:never):never,
      end(i,v,s){if(!on())return;V.log(i,v);this.say(s)}}}
  log(i,v){const m=me(this.p.id);if(!Array.isArray(m.rec)||m.rec.length!==recN(this.p))m.rec=Array.from({length:recN(this.p)},()=>[0,0]);const put=(j,x)=>{for(const y of[x].flat()){m.rec[j][0]+=y;m.rec[j][1]++}};if(i===null)v.forEach((x,j)=>put(j,x));else put(i,v);keep()}
  async stage(){const t=++this.tok,p=this.p,u=this.tools();this.board=u.el=new El('root');this.say=p.play?'':'Your turn.';
    for(let first=true;t===this.tok;first=false){
      if(p.play){await p.play(u,this.o);if(t!==this.tok)return;if(p.id!=='random-you')await u.ask(['Play again'])}
      else{await u.ask([first?p.act:p.act+' again']);if(t!==this.tok)return;const r=p.go(this.o,(h,s)=>{u.show(h);u.say(s)},{voids:0});if(p.bars){this.last.unshift(p.bars.c[r[0]]);this.log(0,1)}else this.log(null,r)}}}
  light(){const a=this.targets();a.forEach((e,i)=>e.sel=i===this.tap.at)}
  targets(){return this.board.querySelectorAll(this.tap.s).filter(e=>!e.disabled)}
  /* the simulator */
  until(n){const l=this.L,p=this.p,o=this.o;while(l.n<n){const r=p.go(o,null,l);l.n++;if(p.bars)l.h[r[0]]=(l.h[r[0]]||0)+1;else{for(let i=0;i<r.length;i++)l.w[i]+=r[i];const z=l.pts.length?l.pts[l.pts.length-1][0]:0;if(l.n<=60||l.n>=z*1.015)l.pts.push([l.n,...r.map((_,i)=>l.w[i]/l.n)])}}}
  run(add){const l=this.L,from=Math.max(1,l.n),end=Math.min(MAX,l.n+add),t0=Date.now(),id=this.job=(this.job||0)+1;if(add<10){this.until(end);return}
    const go=()=>{if(this.job!==id||this.L!==l)return;const f=Math.min(1,(Date.now()-t0)/900),goal=f===1?end:Math.floor(from*(end/from)**f),till=Date.now()+30;while(l.n<goal&&Date.now()<till)this.until(Math.min(goal,l.n+(this.p.cap?20:300)));paint();if(l.n<end)setTimeout(go,16)};go()}
  sizes(){return this.p.cap?[1,10,100,1000,10000]:[1,10,100,1000,100000]}

  draw(w,h){
    const p=this.p,m=me(p.id),b=[],nav=this.ten>=0?`${this.ten+1} of the first ten`:`Puzzle ${p.no} of ${ALL.length}`;
    b.push(dim(nav),'',bold(p.t),'');if(this.tab!==1||h>=32)b.push(...wrap(p.q,w),'');
    if(m.g===undefined)return this.guess(b,w);
    b.push(TABS.map((t,i)=>i===this.tab?bold(D.under(t)):dim(t)).join('     '),'');
    const f=[['tab',TABS[(this.tab+1)%3].toLowerCase()]];let follow;
    if(this.tab===0){this.at=undefined;this.play(b,w,f);follow=this.at}else if(this.tab===1)this.test(b,w,f,h);else this.why(b,w,f);
    f.push(['n','next'],['p','previous'],['esc','list'],['q','quit']);
    return{body:b,foot:foot(w,...f),follow}}
  guess(b,w){const p=this.p,g=p.g;b.push(dim('What does your gut say?'),'');
    if(g[0]==='c'){g[1].forEach((x,i)=>wrap(x,w-6).forEach((l,j)=>b.push(j?'     '+l:(i===this.pick?col('azure','❯ '):'  ')+dim(i+1+' ')+' '+(i===this.pick?bold(l):l))));return{body:b,foot:foot(w,['↑↓','choose'],['enter','lock it in'],['s','skip'],['esc','list'])}}
    const pct=g[0]==='%',r=read(this.typed,p),lo=pct?0:g[1],hi=pct?100:g[2],W=Math.min(w-14,50),k=r.v===undefined?-1:Math.round((r.v-lo)/(hi-lo)*(W-1));
    b.push('  '+(this.typed?bold(this.typed):dim('?'))+col('azure','▏')+(r.no?'  '+col('coral',r.no):r.v===undefined?'  '+dim(pct?'Type 30%, 3/10 or 3 in 10, or use ← →':`Type a number${g[5]?' of '+g[5]:''}, or use ← →`):pct&&this.typed.trim()!==nice(r.v)+'%'&&this.typed.trim()!==nice(r.v)?'  '+dim(`that’s ${nice(r.v)}%`):!pct&&g[5]?'  '+dim(g[5]):''),'');
    let bar='';for(let i=0;i<W;i++)bar+=i===k?col('azure','●'):dim('─');b.push('  '+dim(num(lo)+(pct?'%':''))+' '+bar+' '+dim(num(hi)+(pct?'%':'')));
    return{body:b,foot:foot(w,r.v!==undefined&&['enter','lock it in'],['← →','slide'],['s','skip'],['esc','list'])}}
  play(b,w,f){const p=this.p,m=me(p.id);const pic=this.board.kids.length?D.board(this.board,w):[];if(pic.length)b.push(...pic,'');
    if(this.say)b.push(...wrap(this.say,w),'');
    if(this.tap){const n=this.targets().length;b.push(dim(n>9?`Pick with the arrows, or type a number${this.tap.n?': '+this.tap.n:''}.`:'Pick with the arrows or a number, then press enter.'),'');f.unshift(['arrows','choose'],['enter','pick'])}
    else if(this.acts.length){b.push(flow(this.acts.map((a,i)=>i===this.sel?pill(a,'azure','#ffffff'):`[${a}]`),w,2).join('\n'));const l=b.pop().split('\n');if(this.jump){this.at=b.length+l.length-1;this.jump=0}b.push(...l,'');f.unshift(this.acts.length>1?['← →',this.arrows()?'tap':'choose']:null,this.arrows()?null:['enter',this.acts.length>1?'pick':'play']);if(!f[0])f.shift()}
    b.push(m.g==='skip'?dim('No guess this time.'):dim('Your guess: ')+(m.gs?`${m.gs}, or ${nice(m.g)}%`:said(p,m.g)));
    if(m.rec?.some(x=>x[1])){if(p.bars)b.push(dim(p.n[0]+': ')+`${m.rec[0][1]} played`+(this.last.length?dim(', latest: ')+this.last.slice(0,6).join(', '):''));else m.rec.forEach(([x,n],i)=>b.push(dim((p.rec||p.n)[i]+': ')+(n?p.mean?`${(x/n).toFixed(1).replace('-','−')} on average, over ${n}`:`${x} of ${n}, ${Math.round(100*x/n)}%`:'–')))}}
  arrows(){return this.acts[0]?.startsWith('←')}
  test(b,w,f,h){const p=this.p,l=this.L,kn=this.known,o=p.o||[];
    o.forEach(([k,t,v],i)=>{const cur=v.find(x=>x[0]===this.o[k]),on=i===this.row;b.push((on?col('azure','❯ '):'  ')+pad(t,Math.max(...o.map(x=>len(x[1]))))+'   '+(on?col('azure','‹ ')+bold(cur[1])+col('azure',' ›'):'  '+cur[1]))});if(o.length)b.push('');
    b.push('  '+this.sizes().map((n,i)=>`${bold(String(i+1))} ${dim('+'+(n<1000?n:n/1000+'K'))}`).join('   ')+'   '+dim('rounds'),'');
    if(p.bars)b.push(...D.bars(p,this.o,l,kn,w));
    else{const cs=D.SER(p.n.length),e=p.odds(this.o),F=v=>v===null?'none':p.mean?v.toFixed(2).replace('-','−'):(100*v).toFixed(p.top&&p.top<.1?2:1)+'%',nw=Math.max(...p.n.map(len)),H=Math.max(7,Math.min(13,h-b.length-p.n.length-9-(p.voids?1:0)));
      b.push(...D.chart(p,this.o,l,kn,Math.min(w,70),H),'');b.push(dim('  '+pad('',nw)+'   so far     exact'));p.n.forEach((x,i)=>b.push(col(cs[i],'● ')+pad(x,nw)+(l.n?F(l.w[i]/l.n):'–').padStart(9)+(kn?F(e[i]):'?').padStart(10)))}
    b.push('',dim(`${num(l.n)} ${p.unit}. `+(kn?(p.bars?'The upright marks are the exact odds.':'Dashed: exact.'):'The exact answer appears after 100 rounds.')));
    if(p.voids&&l.n)b.push(...wrap(p.voids(this.o,num(l.voids)),w).map(dim));
    f.unshift(['1–5','play rounds'],o.length?['arrows','settings']:null,['0','start over']);const g=f.filter(Boolean);f.length=0;f.push(...g)}
  why(b,w,f){const p=this.p,m=me(p.id),t=truth(p),g=m.g,skip=g==='skip',n=near(p),pct=p.g[0]==='%';w=Math.min(w,72);
    b.push(bold(t===null?'No single right answer':skip?'The answer':n?(p.g[0]==='c'?'Your gut was right':'Your gut was close'):'Your gut was fooled'),'');
    const bar=(l,v,c,x)=>`${pad(l,9)}${c('█'.repeat(Math.max(1,Math.round(v*.4))))} ${bold(nice(v)+'%')}${x?dim(' '+x):''}`;
    if(t===null)b.push(...wrap((skip?'':`You said “${said(p,g)}”. `)+p.note,w));else if(pct){if(!skip)b.push(bar('You said',g,dim,m.gs));b.push(bar('It is',t,s=>col('azure',s),asFrac(t)))}else{if(!skip)b.push(...wrap(`You said: ${said(p,g)}.`,w));b.push(...wrap(`The answer: ${p.g[0]==='c'?said(p,t):(p.g[4]?'about ':'')+said(p,t)}.`,w).map(bold))}
    for(const[h,x]of[['Why it feels wrong',p.w],['The way to see it',p.s],['Where you’ll meet it',p.l],['What if?',p.f]])if(x)b.push('',col('azure',bold(h)),...wrap(x,w));
    if(S.NOTES[p.id])b.push('',...wrap(S.NOTES[p.id],w).map(dim));
    const d=Math.round(t);if(pct&&d>0&&d<100){b.push('');for(let i=0;i<5;i++)b.push(Array.from({length:20},(_,j)=>i*20+j<d?col('azure','●'):dim('·')).join(' '));b.push(dim(`Out of 100 ${p.unit}, about ${d}`))}
    const a=AGAIN[p.id];if(a){const[q,c,ok,x,idea]=a,did=m.f;b.push('','',bold('Same idea, new disguise'),'',...wrap(q,w),'');
      c.forEach((z,i)=>{const s=`${'abc'[i]}  ${z}`;b.push('  '+(did===undefined?bold('abc'[i])+'  '+z:i===ok?col('azure',bold(s))+dim(did===ok?'  your answer, and right':'  the answer'):i===did?s+dim('  your answer'):dim(s)))});
      if(did!==undefined)b.push('',...wrap(x,w),'',...wrap(idea,w).map(ital));else f.unshift(['a b c','answer'])}
    const ex=this.ideas();if(ex.length){b.push('',...wrap('The idea behind it: '+ex.map(e=>e.t).join(' and ')+'.',w));f.unshift(['e','explainer'])}
    const mo=S.MORE[p.id];if(mo){const known=(p.t+p.w+p.s+p.l).toLowerCase().includes(mo[0].replace(/^the /,'').toLowerCase());if(!known)b.push(...wrap(`This is known as ${mo[0]}.`,w).map(dim));b.push(more(mo))}
    f.unshift(['↑↓','read'])}
  ideas(){return S.EXP.filter(e=>e.p.includes(this.p.id)).slice(0,2)}

  key(k){const p=this.p,m=me(p.id);
    if(m.g===undefined)return this.keyGuess(k);
    if(k==='tab'||k==='back-tab'){this.tab=(this.tab+(k==='tab'?1:2))%3;if(this.tab===2&&!m.done){m.done=1;keep()}scroll=0;return}
    if(k==='esc')return this.ten>=0?ten():home();if(k==='q')return quit();if(k==='n')return this.step(1);if(k==='p')return this.step(-1);
    if(this.tab===0)this.keyPlay(k);else if(this.tab===1)this.keyTest(k);
    else{if(k==='down'||k==='j')scroll++;else if(k==='up'||k==='k')scroll--;else if(k===' ')scroll+=rows()-8;
      else if('abc'.includes(k)&&AGAIN[p.id]&&m.f===undefined){m.f='abc'.indexOf(k);keep()}else if(k==='e'&&this.ideas()[0]){const at=this;go(new Page(this.ideas()[0],()=>{const q=new Puzzle(at.p,at.ten);q.tab=2;go(q)}))}}}
  keyGuess(k){const p=this.p,m=me(p.id),g=p.g,lock=(v,gs)=>{m.g=v;if(gs)m.gs=gs;keep();this.stage();scroll=0};
    if(k==='esc')return this.ten>=0?ten():home();if(k==='s')return lock('skip');
    if(g[0]==='c'){const n=g[1].length;if(k==='up'||k==='k')this.pick=(this.pick+n-1)%n;else if(k==='down'||k==='j')this.pick=(this.pick+1)%n;else if(k==='enter')lock(this.pick);else if(+k>=1&&+k<=n)this.pick=k-1;else if(k==='q')quit();return}
    const pct=g[0]==='%',r=read(this.typed,p);
    if(k==='enter'){if(r.v!==undefined)lock(r.v,r.gs)}else if(k==='q')quit();else if(k==='del')this.typed=this.typed.slice(0,-1);
    else if(['left','right','up','down'].includes(k)){const lo=pct?0:g[1],hi=pct?100:g[2],s=Math.max(1,Math.round((hi-lo)/100)),big=k==='up'||k==='down'?10:1;let v=r.v===undefined?Math.round((lo+hi)/2):Math.round(r.v)+(k==='right'||k==='up'?1:-1)*s*big;this.typed=Math.max(lo,Math.min(hi,v))+(pct?'%':'')}
    else if((pct?/[\d.,%/ a-z]/i:/[\d.,]/).test(k)&&this.typed.length<24)this.typed+=k}
  keyPlay(k){
    const ok=v=>{const d=this.done;this.done=null;this.tap=null;this.acts=[];for(const e of this.board.querySelectorAll('button'))e.sel=false;d?.(v)};
    if(this.tap){const a=this.targets(),T=this.tap,n=a.length,cw=n>9?10:n;const mv=d=>{T.at=Math.max(0,Math.min(n-1,T.at+d));T.n=''};
      const vert=!this.board.querySelectorAll('.door').length;
      if(k==='left')mv(-1);else if(k==='right')mv(1);else if(k==='up')mv(vert?-1:-cw);else if(k==='down')mv(vert?1:cw);
      else if(/^\d$/.test(k)){T.n=(T.n+k).replace(/^0+/,'').slice(-3);const i=+T.n-1;if(i>=0&&i<n)T.at=i;else{T.n=k;if(+k>=1&&+k<=n)T.at=k-1}}
      else if(k==='enter'||k===' ')return ok(+a[T.at].dataset.i);this.light();return}
    const n=this.acts.length;if(!n){if(k==='down')scroll++;if(k==='up')scroll--;return}
    if(this.arrows()&&(k==='left'||k==='right'))return ok(k==='left'?0:1);
    if(k==='left'||k==='right'){this.sel=(this.sel+(k==='right'?1:n-1))%n}else if(k==='down')scroll++;else if(k==='up')scroll--;else if((k==='enter'||k===' ')&&!this.arrows())ok(this.sel);else if(+k>=1&&+k<=n&&!this.arrows())ok(k-1)}
  keyTest(k){const o=this.p.o||[];
    if(k==='down'||k==='up'){if(o.length>1)this.row=(this.row+(k==='down'?1:o.length-1))%o.length;else scroll+=k==='down'?1:-1}
    else if((k==='left'||k==='right')&&o.length){const[id,,v]=o[this.row],i=v.findIndex(x=>x[0]===this.o[id]),j=Math.max(0,Math.min(v.length-1,i+(k==='right'?1:-1)));if(j!==i){this.o[id]=v[j][0];SIM[this.p.id]=clean();this.last=[];this.run(100);this.stage()}}
    else if(k===' ')scroll+=6;
    else if(k==='0'){SIM[this.p.id]=clean()}else if(+k>=1&&+k<=5)this.run(this.sizes()[k-1])}
}

/* ---- begin ---- */
(async()=>{
  S=await import(require('url').pathToFileURL(path.join(SRC,'shared.mjs')));
  const a=process.argv.slice(2).join(' ').trim().toLowerCase();
  if(a==='--help'||a==='-h'){console.log(`Probability Through Puzzles: ${ALL.length} puzzles about chance.\n\n  node cli             all the puzzles\n  node cli ten         ten to start with\n  node cli monty       one puzzle, by name or number\n\nYour guesses are kept in ${SAVE}. Delete that file to start afresh.`);return}
  let q=null;if(a&&a!=='ten'){q=ALL[+a-1]||byId[a.replace(/ /g,'-')]||ALL.find(p=>p.id.includes(a.replace(/ /g,'-')))||ALL.find(p=>p.t.toLowerCase().includes(a))||ALL.find(p=>p.q.toLowerCase().includes(a));if(!q){console.error(`No puzzle matches “${a}”. Run it without a name to see them all.`);process.exitCode=1;return}}
  if(!process.stdin.isTTY||!out.isTTY){console.error('This needs a real terminal window, such as Ghostty.');process.exitCode=1;return}
  start();process.on('SIGTERM',()=>quit());process.on('SIGHUP',()=>quit());process.on('exit',stop);
  const oops=e=>{stop();console.error(e);process.exit(1)};process.on('uncaughtException',oops);process.on('unhandledRejection',oops);
  out.on('resize',()=>{out.write('\x1b[2J');paint()});process.stdin.on('data',keys);process.stdin.on('end',()=>quit());
  if(q)go(new Puzzle(q));else if(a==='ten')ten();else home();
})();
