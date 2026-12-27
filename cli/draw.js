/* Turns the puzzles' small web pictures into text for a terminal. */
const env=process.env,PLAIN='NO_COLOR'in env,TRUE=/truecolor|24bit/i.test(env.COLORTERM||'');
const E='\x1b[';
const rgb=h=>{h=h.replace('#','');if(h.length<6)h=[...h].map(c=>c+c).join('');return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))};
const code=(h,bg)=>{const[r,g,b]=rgb(h);if(TRUE)return`${bg?48:38};2;${r};${g};${b}`;const q=v=>Math.round(v/255*5);return`${bg?48:38};5;${16+36*q(r)+6*q(g)+q(b)}`};
const sgr=(on,off)=>s=>PLAIN||s===''?String(s):`${E}${on}m${s}${E}${off}m`;
const C={azure:'#4b8fd6',coral:'#d0625a',orange:'#d17a35',gold:'#cf9f2f',leaf:'#58a07a',rose:'#c77c9c',grey:'#8a94a1',violet:'#b35a95'};
const col=(h,s)=>h==='fg'?String(s):h==='faint'?dim(s):sgr(code(C[h]||h),39)(s);
const bold=sgr(1,22),dim=sgr(2,22),ital=sgr(3,23),under=sgr(4,24),inv=sgr(7,27);
const pill=(s,bg='#dfe3e8',fg='#141c28')=>PLAIN?`[${s}]`:`${E}${code(C[bg]||bg,1)};${code(fg)}m ${s} ${E}39;49m`;
const link=(url,s)=>PLAIN?`${s} (${url})`:`\x1b]8;;${url}\x1b\\${under(s)}\x1b]8;;\x1b\\`;
const strip=s=>String(s).replace(/\x1b\]8;;.*?\x1b\\/g,'').replace(/\x1b\[[0-9;]*m/g,'');
const wide=c=>c>=0x1f300&&c<=0x1faff;
const len=s=>{let n=0;for(const c of strip(s))n+=wide(c.codePointAt(0))?2:/[\u0300-\u036f\ufe0f\u200d]/.test(c)?0:1;return n};
const pad=(s,n)=>s+' '.repeat(Math.max(0,n-len(s)));
const mid=(s,n)=>{const k=Math.max(0,n-len(s));return' '.repeat(k>>1)+s+' '.repeat(k-(k>>1))};
const wrap=(t,w)=>{const out=[];for(const para of String(t).split('\n')){let l='';for(const x of para.split(' ')){if(l&&len(l)+1+len(x)>w){out.push(l);l=x}else l=l?l+' '+x:x}out.push(l)}return out};
/* put pieces side by side, starting a new line when one is full */
const flow=(a,w,gap=1)=>{const out=[];let l='';for(const x of a){if(l&&len(l)+gap+len(x)>w){out.push(l);l=x}else l=l?l+' '.repeat(gap)+x:x}if(l)out.push(l);return out};
/* colours the puzzles use, matched to ones that read well on light and dark */
const MAP={'#6a9bbd':'azure','#a3c3d6':'azure','#2c4c78':'azure','#2f719c':'azure','#2a68b0':'azure','#c8605a':'coral','#d98a62':'coral','#c06a33':'orange','#b5532a':'orange','#d9a05b':'orange','#c99a63':'gold','#ecdcb8':'gold','#a5437f':'violet','#74ab8c':'leaf','#e3aea6':'rose','#aab2bb':'grey','#8593a6':'grey','#f7f2e6':'fg','#11203a':'fg','#141b1d':'fg','#fbfcfd':'fg','#1c2530':'fg','#16283f':'fg','#8a6449':'grey','#8a98a3':'grey'};
const tone=c=>{if(!c||c==='none')return'fg';if(MAP[c])return MAP[c];const h=c.match(/^hsl\((\d+)/);if(h)return['coral','gold','leaf','azure','violet','rose'][Math.round(h[1]/60)%6];return'faint'};

/* ---- a tiny page: just enough for the puzzles to draw on and change ---- */
class El{
  constructor(tag,at={}){this.tag=tag;this.at=at;this.kids=[];this.cls=new Set((at.class||'').split(/\s+/).filter(Boolean));this.disabled='disabled'in at;this.dataset={i:at['data-i']};
    this.classList={toggle:(c,on)=>{on??=!this.cls.has(c);this.cls[on?'add':'delete'](c)},add:c=>this.cls.add(c),contains:c=>this.cls.has(c)}}
  get firstChild(){return this.kids[0]}
  set innerHTML(h){this.kids=parse(h)}
  setAttribute(k,v){this.at[k]=v}
  querySelectorAll(s){const t=s.startsWith('.')?e=>e.cls.has(s.slice(1)):e=>e.tag===s,out=[];const go=e=>{if(e instanceof El){if(t(e))out.push(e);e.kids.forEach(go)}};this.kids.forEach(go);return out}
  get text(){return this.kids.map(k=>k instanceof El?k.text:k).join('')}
  sty(k){const m=(this.at.style||'').match(new RegExp('(?:^|;)\\s*'+k+':([^;]+)'));return m?m[1].trim():''}
}
const un=s=>s.replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
function parse(h){
  const root=new El('root'),st=[root],re=/<(\/?)([a-z][a-z0-9]*)((?:\s+[\w-]+(?:="[^"]*")?)*)\s*(\/?)>|([^<]+)/gi;let m;
  while(m=re.exec(h)){const top=st[st.length-1];
    if(m[5]!==undefined){top.kids.push(un(m[5]));continue}
    if(m[1]){for(let i=st.length-1;i>0;i--)if(st[i].tag===m[2]){st.length=i;break}continue}
    const at={};for(const a of m[3].matchAll(/([\w-]+)(?:="([^"]*)")?/g))at[a[1]]=a[2]??'';
    const e=new El(m[2],at);top.kids.push(e);if(!m[4]&&!/^(br|use|path|circle|rect|img)$/.test(m[2]))st.push(e)}
  return root.kids}

/* ---- drawing with braille dots: 2 across and 4 down in each character ---- */
class Canvas{
  constructor(w,h){this.w=w;this.h=h;this.d=new Uint8Array(w*h);this.c=Array(w*h);this.t=Array(w*h)}
  dot(x,y,c){x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=2*this.w||y>=4*this.h)return;const i=(y>>2)*this.w+(x>>1);this.d[i]|=[[1,8],[2,16],[4,32],[64,128]][y&3][x&1];if(!(c==='faint'&&this.c[i]&&this.c[i]!=='faint'))this.c[i]=c}
  line(x0,y0,x1,y1,c,dash){const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let i=0;i<=n;i++)if(!dash||i%6<3)this.dot(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,c)}
  put(cx,cy,s,f=x=>x){cx=Math.round(cx);cy=Math.round(cy);if(cy<0||cy>=this.h)return;[...s].forEach((ch,k)=>{const x=cx+k;if(x>=0&&x<this.w)this.t[cy*this.w+x]=f(ch)})}
  lines(){const out=[];for(let y=0;y<this.h;y++){let l='',run='',rc;const end=()=>{if(run)l+=rc===undefined?run:col(rc,run);run=''};
    for(let x=0;x<this.w;x++){const i=y*this.w+x,t=this.t[i],d=this.d[i];if(t!==undefined){end();l+=t;continue}const c=d?this.c[i]:undefined;if(c!==rc){end();rc=c}run+=d?String.fromCharCode(0x2800+d):' '}end();out.push(l)}return out}
}
const num=v=>+v||0;
function svg(e,w){
  const[vx,vy,vw,vh]=e.at.viewBox.split(' ').map(Number),wheel=e.cls.has('wheel'),W=wheel?34:Math.min(w,62),H=wheel?17:Math.max(5,Math.min(13,Math.round(vh/vw*W/2+(vh<=120?1:0)))),K=new Canvas(W,H),X=x=>(x-vx)/vw*(2*W-1),Y=y=>(y-vy)/vh*(4*H-1);
  for(const s of e.kids){if(!(s instanceof El))continue;const a=s.at,stroke=tone(a.stroke),fill=tone(a.fill);
    if(s.tag==='path'){let x=0,y=0,sx=0,sy=0;if(!a.stroke)continue;const dash=a['stroke-dasharray'],c=dash||a.stroke==='#b9c3cc'?'faint':stroke,fat=num(a['stroke-width'])>=4;
      const go=(nx,ny)=>{K.line(X(x),Y(y),X(nx),Y(ny),c,dash);if(fat)K.line(X(x)+1,Y(y),X(nx)+1,Y(ny),c);x=nx;y=ny};
      for(const m of a.d.matchAll(/([MLHVZ])([^MLHVZ]*)/g)){const v=m[2].trim().split(/[\s,]+/).filter(Boolean).map(Number);
        if(m[1]==='M'){[x,y]=v;sx=x;sy=y;for(let i=2;i<v.length;i+=2)go(v[i],v[i+1])}else if(m[1]==='L')for(let i=0;i<v.length;i+=2)go(v[i],v[i+1]);else if(m[1]==='H')go(v[0],y);else if(m[1]==='V')go(x,v[0]);else go(sx,sy)}}
    else if(s.tag==='rect'){if(num(a.width)>=vw&&num(a.height)>=vh)continue;const x0=X(num(a.x)),x1=X(num(a.x)+num(a.width)),y0=Y(num(a.y)),y1=Y(num(a.y)+num(a.height));for(let x=Math.round(x0);x<=x1;x++)for(let y=Math.round(y0);y<=y1;y++)K.dot(x,y,fill)}
    else if(s.tag==='circle'){const r=num(a.r);if(r>20||(wheel&&a.fill==='none'))continue;if(wheel)continue;const cx=Math.floor(X(num(a.cx))/2),cy=Math.floor(Y(num(a.cy))/4);K.put(cx,cy,'●',c=>col(fill,c))}
    else if(s.tag==='text'){const t=s.text,k=a['text-anchor'],x=X(num(a.x))/2-(k==='middle'?t.length/2:k==='end'?t.length:0);let f=dim;
      if(wheel){const i=e.kids.indexOf(s),p=e.kids[i-1],on=p instanceof El&&p.at.fill&&p.at.fill!=='none';f=on?(c=>col('gold',bold(c))):dim}
      K.put(x,Math.min(H-1,Y(num(a.y))/4-(wheel?.6:.5)),t,f)}
    else if(s.tag==='g'){const m=(a.transform||'').match(/translate\(([-\d.]+) ([-\d.]+)\)/);if(m)K.put(X(+m[1]+15)/2,Y(+m[2]+15)/4-.4,'◆',c=>col('coral',c))}}
  const L=K.lines(),blank=l=>!strip(l).trim();while(L.length&&blank(L[0]))L.shift();while(L.length&&blank(L[L.length-1]))L.pop();return L}
/* a year: a row for each month, a dot for each day */
const year=(e,w)=>{const r=rep(12,()=>Array(31).fill(' ')),nm=[];for(const s of e.kids){if(!(s instanceof El))continue;if(s.tag==='text')nm.push(s.text);if(s.tag==='circle'){const y=Math.round((num(s.at.cy)-6)/12),x=Math.round((num(s.at.cx)-34)/10);if(r[y]&&x<31)r[y][x]=s.at.fill==='none'||s.at.stroke?col('gold','◎'):num(s.at.r)<3?dim('·'):col(tone(s.at.fill)==='faint'?'azure':tone(s.at.fill),'●')}}return r.map((a,i)=>dim(pad(nm[i]||'',4))+a.join(w<66?'':' '))};
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i));

/* ---- small things: coins, dice, cards ---- */
const ICON={person:'●',house:'⌂',sun:'☀',rain:'☂',brolly:'☂',sock:'▙',hat:'▟▙',taxi:'taxi',bed:'bed',bus:'bus',flame:'fire',toast:'toast',bug:'◆',pinup:'point up',pinside:'on its side',car:'car',goat:'goat'};
function thing(e){
  const h=e.cls,t=()=>e.kids.filter(k=>!(k instanceof El)||k.tag!=='small').map(k=>k instanceof El?k.text:k).join(''),sm=e.kids.find(k=>k instanceof El&&k.tag==='small'),lab=sm?.text||'',hit=h.has('hit'),weak=h.has('dim')||h.has('faint')||h.has('ghosted');
  let s;
  if(h.has('coin'))s=t().trim()===''?pill(h.has('s')?'silver':'gold',h.has('s')?'#aeb6c0':'gold'):pill(t(),hit?'azure':h.has('s')?'#aeb6c0':'gold',hit?'#ffffff':undefined);
  else if(h.has('die')){const v=e.kids.filter(k=>k instanceof El&&k.tag==='u'&&k.cls.has('p')).length||t();s=weak?dim(` ${v} `):pill(v,hit?'azure':undefined,hit?'#ffffff':undefined)}
  else if(h.has('back'))s=t()?pill(t(),'#8a94a1'):dim('▒▒');
  else if(h.has('card'))s=pill(t(),hit?'#bfd6f2':undefined,h.has('rd')?'#b8322b':'#141c28');
  else if(h.has('ball')){const c=e.sty('--c'),black=/^#(141b1d|1c2530)/.test(c),w=/^#(f7f2e6|fbfcfd)/.test(c),x=t();const g=x==='·'?dim('·'):x?pill(x,black?'#4a5563':w?'#dfe3e8':MAP[c]||(/^hsl/.test(c)?tone(c):'#aeb6c0'),black?'#ffffff':'#141c28'):w?'○':black?col('#5b6675','●'):col(tone(c),'●');s=hit?(x?under(g):g+col('azure','‹')):g}
  else if(h.has('ic')&&/sock/.test(e.querySelectorAll('use')[0]?.at.href)){const b=e.sty('color')==='#141b1d';s=pill(b?'black':'white',b?'#3a4350':undefined,b?'#ffffff':undefined)}
  else if(h.has('ic')){const u=e.querySelectorAll('use')[0]?.at.href?.slice(1),g=ICON[u]||u||'?',raw=e.sty('color'),c=raw==='#141b1d'?'faint':tone(raw);s=(g.length>2?pill(g,c==='fg'||c==='faint'?undefined:c):weak?dim(g):col(c,g))+(hit?col('azure','‹'):'')}
  else if(h.has('chip'))s=weak?dim(`[${t()}]`):pill(t(),hit?'azure':undefined,hit?'#ffffff':undefined);
  else if(h.has('short'))s=col('coral','╷');
  else s=t()||'│';
  return lab?`${s} ${dim(lab)}`:s}
const door=(e,small)=>{const open=e.cls.has('open'),me=e.cls.has('picked'),n=e.kids[1]?.text||'',u=e.querySelectorAll('use')[0]?.at.href;return open?(u==='#car'?pill('car','gold'):dim(small?'·':' goat ')):e.sel?pill(n,'azure','#ffffff'):me?pill(n+(small?'':' yours'),'#bfd6f2'):pill(n)};

/* one element, as a list of lines */
function block(e,w){
  if(!(e instanceof El))return e.trim()?wrap(e.trim(),w):[];
  const h=e.cls,kids=e.kids,sel=s=>e.sel?col('azure','❯ ')+s:'  '+s;
  if(h.has('tk')||(e.tag==='i'&&h.has('coin')))return[thing(e)];
  if(h.has('door'))return[door(e)];
  if(h.has('many')||(h.has('three')&&kids[0]?.cls?.has('door'))){const n=+e.sty('--n')||3,sm=kids.length>5,cw=Math.max(...kids.map(k=>len(door(k,sm))),sm?5:0)+1,out=[];for(let i=0;i<kids.length;i+=n)out.push(kids.slice(i,i+n).map(k=>mid(door(k,sm),cw)).join('').trimEnd());return out}
  if(h.has('box')){const c=e.querySelectorAll('i').map(thing);return[(e.sel?col('azure','❯ '):'  ')+(h.has('picked')?bold:x=>x)('Box '+(+e.dataset.i+1))+(c.length?'  '+c.join(' '):'')]}
  if(e.tag==='button'){return[sel((e.kids.find(k=>k instanceof El&&k.tag==='b')?bold(e.kids.find(k=>k.tag==='b').text)+'  ':'')+e.kids.filter(k=>k.tag==='i').map(thing).join(' '))]}
  if(h.has('dots')){const n=Math.min(+e.sty('--n')||20,Math.floor((w+1)/2)),a=kids.map(k=>{const c=k.cls,g=c.has('bad')?col('azure','●'):c.has('gold')?col('gold','●'):c.has('ok')?'●':dim('·');return c.has('ring')?under(g):g});return rep(Math.ceil(a.length/n),i=>a.slice(i*n,i*n+n).join(' '))}
  if(h.has('strip'))return flow(kids.map(k=>{const v=parseInt(k.sty('--k'))||0;return PLAIN?'#':sgr(code('#'+[75,143,214].map((x,i)=>Math.round(x+([240,214,150][i]-x)*v/100).toString(16).padStart(2,'0')).join(''),1),49)(' ')}),w,0);
  if(h.has('big')){const s=kids.find(k=>k instanceof El&&k.tag==='small')?.text;const n=bold(kids.filter(k=>!(k instanceof El)).join(''));return!s?[n]:len(n)+1+len(s)<=w?[n+' '+dim(s)]:[n,...wrap(s,w).map(dim)]}
  if(h.has('busline')){const p=parseFloat((e.querySelectorAll('b')[0].at.style.match(/\*([\d.]+)/)||[0,.5])[1]),n=Math.min(w-10,46),k=Math.round(p*(n-3));return[pill('bus')+dim('─'.repeat(k))+col('azure',bold('you'))+dim('─'.repeat(n-3-k))+pill('bus')]}
  if(e.tag==='svg')return svg(e,w);
  if(h.has('cal')&&h.has('paper'))return year(kids[0],w);
  if(h.has('paper'))return kids.flatMap(k=>k.tag==='svg'?svg(k,w):wrap(k.text,w).map(dim));
  if(h.has('gp'))return[dim(kids[0].text),...kids.slice(1).flatMap(k=>block(k,w))];
  if(h.has('side')||h.has('duel')){const n=kids.length,g=4,cw=Math.floor((w-g*(n-1))/n),b=kids.map(k=>block(k,cw)),need=b.map(x=>Math.max(...x.map(len)));if(need.every(x=>x<=cw)&&cw>=16){const m=Math.max(...b.map(x=>x.length)),ws=need.map(x=>x+g);return rep(m,i=>b.map((x,j)=>pad(x[i]||'',ws[j])).join('').trimEnd())}return kids.flatMap((k,i)=>[...(i?['']:[]),...block(k,w)])}
  if(h.has('row')||h.has('straws')||h.has('chip')||h.has('duo')||e.tag==='span'||e.tag==='small'){const parts=[],multi=[];for(const k of kids){if(!(k instanceof El)){if(k.trim())parts.push(k.trim());continue}const b=block(k,w);if(b.length===1)parts.push(b[0]);else multi.push(...b)}const r=flow(parts,w,h.has('duo')?1:parts.length>12?1:2);return e.tag==='small'?r.map(dim):[...r,...multi]}
  if(h.has('won')||kids.some(k=>k instanceof El&&k.tag==='span'&&e.tag==='div'&&kids.length===2))return[(h.has('won')?bold:x=>x)(kids.map(k=>k instanceof El?block(k,w).join(' '):k).join('  '))];
  const o=kids.flatMap(k=>block(k,w));return e.tag==='p'?o.map(dim):o}
const board=(root,w)=>root.kids.flatMap((k,i)=>{const b=block(k,w);return i&&b.length?['',...b]:b});

/* ---- charts ---- */
const SER=n=>n===1?['azure']:['orange','azure','violet'];
const short=v=>Math.abs(v)>=1000?(v/1000)+'K':String(v);
function chart(p,o,D,known,w,h){
  const ex=p.odds(o),cs=SER(p.n.length),[lo,hi]=p.mean?(typeof p.mean==='function'?p.mean(o):p.mean):[0,p.top||1],f=v=>(p.mean?String(+v.toFixed(Math.abs(hi-lo)<10?1:0)):(100*v).toFixed(p.top&&p.top<.1?1:0)+'%').replace('-','−');
  h-=1-h%2;const L=6,W=w-L-1,K=new Canvas(W,h),top=Math.max(2,Math.ceil(Math.log10(Math.max(1,D.n))-1e-9)),X=n=>(2*W-1)*Math.log10(n)/top,Y=v=>(4*h-1)*(1-(Math.max(lo,Math.min(hi,v))-lo)/(hi-lo));
  if(known)ex.forEach((v,i)=>{if(v!==null)K.line(0,Y(v),2*W-1,Y(v),ex.lastIndexOf(v)>i?'faint':cs[i],1)});
  if(D.n){const pts=D.pts.concat([[D.n,...p.n.map((_,i)=>D.w[i]/D.n)]]);p.n.forEach((_,i)=>{for(let j=0;j<pts.length;j++){const a=pts[Math.max(0,j-1)],b=pts[j];K.line(X(a[0]),Y(a[i+1]),X(b[0]),Y(b[i+1]),cs[i])}})}
  const g=K.lines(),yl=rep(h,i=>i===0?f(hi):i===h-1?f(lo):i===(h-1)/2?f((lo+hi)/2):'');
  const ax=Array(W).fill(' ');for(let e=0;e<=top;e++){const s=['1','10','100','1K','10K','100K','1M','10M'][e],x=Math.min(W-s.length,Math.max(0,Math.round(X(10**e)/2-s.length/2)));[...s].forEach((c,k)=>ax[x+k]=c)}
  return[...g.map((l,i)=>dim(yl[i].padStart(L-1))+dim('│')+l),dim(' '.repeat(L-1)+'└'+'─'.repeat(W)),dim(' '.repeat(L)+ax.join(''))]}
function bars(p,o,D,known,w){
  const e=p.bars.e(o),c=p.bars.c.map(String),lw=Math.max(...c.map(len)),mx=Math.max(...e,...c.map((_,i)=>D.n?(D.h[i]||0)/D.n:0)),W=Math.max(10,w-lw-18);
  return[dim(pad(p.bars.lab,lw+W+3)+' so far  exact'),...c.map((x,i)=>{const v=D.n?(D.h[i]||0)/D.n:0,k=Math.round(v/mx*W),m=Math.min(W-1,Math.round(e[i]/mx*W));let b='';for(let j=0;j<W;j++)b+=known&&j===m?bold('│'):j<k?col('azure','█'):' ';return`${pad(x,lw)}  ${b} ${(D.n?(100*v).toFixed(1)+'%':'–').padStart(7)} ${(known?(100*e[i]).toFixed(1)+'%':'?').padStart(6)}`})]}
module.exports={El,parse,board,chart,bars,SER,C,col,bold,dim,ital,under,inv,pill,link,strip,len,pad,mid,wrap,flow,rep};
