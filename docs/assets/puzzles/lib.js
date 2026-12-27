/* Shared tools. A puzzle is one object passed to add(); see p1.js for the simplest ones.
   go(o,S) plays ONE real round and returns one number per name in n. It must never look at odds().
   S is only given when a person is watching: S(html, words) draws the round. odds(o) is worked out separately. */
const R=n=>Math.floor(Math.random()*n),U=Math.random,B=p=>U()<p?1:0,die=()=>1+R(6);
const rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)),sum=a=>a.reduce((x,y)=>x+y,0);
const mix=a=>{for(let i=a.length-1;i>0;i--){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const C=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return r};
const lf=[0];const lfac=n=>{for(let i=lf.length;i<=n;i++)lf[i]=lf[i-1]+Math.log(i);return lf[n]};
const bin=(n,k,p)=>k<0||k>n?0:p<=0?+(k===0):p>=1?+(k===n):Math.exp(lfac(n)-lfac(k)-lfac(n-k)+k*Math.log(p)+(n-k)*Math.log(1-p));
const binSum=(n,p,f)=>{let s=0;for(let k=0;k<=n;k++)if(f(k))s+=bin(n,k,p);return s};
/* how many of n rare chances come up, by jumping from one to the next */
const hits=(n,p)=>{if(p<=0)return 0;let c=0,i=-1;const l=Math.log(1-p);for(;;){i+=1+Math.floor(Math.log(1-U())/l);if(i>=n)return c;c++}};
const Phi=z=>{const t=1/(1+.2316419*Math.abs(z)),d=.3989422804*Math.exp(-z*z/2),q=d*t*(.31938153+t*(-.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));return z>0?1-q:q};
const gauss=()=>Math.sqrt(-2*Math.log(1-U()))*Math.cos(2*Math.PI*U());
const num=v=>v.toLocaleString('en-US'),pc=(v,d=1)=>(100*v).toFixed(d)+'%';
const plural=(n,w)=>`${n} ${w}${n===1?'':'s'}`;

/* ---- things to draw ---- */
const co=(c,x='')=>`<i class="tk coin ${c==='T'?'s':''} ${x}">${c}</i>`;
const PIP={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
const di=(v,x='')=>`<i class="tk die ${x}">${v>6||v<1?`<b>${v}</b>`:rep(9,i=>`<u${PIP[v].includes(i)?' class="p"':''}></u>`).join('')}</i>`;
const RK=['','A','2','3','4','5','6','7','8','9','10','J','Q','K'],SU=['♠','♥','♦','♣'];
const ca=(r,s,x='')=>`<i class="tk card ${s===1||s===2?'rd':''} ${x}"><b>${RK[r]}</b>${SU[s]}</i>`;
const back=(t='',x='')=>`<i class="tk card back ${x}">${t}</i>`;
const ball=(c,x='',t='')=>`<i class="tk ball ${x}" style="--c:${c}">${t}</i>`;
const ic=(id,c='var(--obj)',x='',t='')=>`<i class="tk ic ${x}" style="color:${c}"><svg viewBox="0 0 40 40" aria-hidden="true"><use href="#${id}"/></svg>${t?`<small>${t}</small>`:''}</i>`;
const chip=(t,x='')=>`<i class="tk chip ${x}">${t}</i>`;
const row=(...a)=>`<div class="row">${a.flat().join('')}</div>`;
const gp=(t,...a)=>`<div class="gp"><span>${t}</span>${row(...a)}</div>`;
const side=(...a)=>`<div class="side">${a.flat().join('')}</div>`;
const dots=(n,f,cols=20)=>`<div class="dots" style="--n:${cols}">${rep(n,i=>`<i class="${f(i)}"></i>`).join('')}</div>`;
const big=(t,s='')=>`<div class="big">${t}<small>${s}</small></div>`;
const seen=(a,m=14)=>a.length>m?chip('… '+(a.length-m)+' more')+a.slice(-m).join(''):a.join('');
/* a path over time, drawn as a line; lines = arrays of heights */
const walk=(lines,ref=0,lab='')=>{const all=lines.flat().concat(ref),lo=Math.min(...all),hi=Math.max(...all),y=v=>8+104*(1-(v-lo)/((hi-lo)||1)),L=lines[0].length-1||1;
  return`<div class="paper"><svg viewBox="0 0 320 120" preserveAspectRatio="none"><path d="M0 ${y(ref)}H320" stroke="var(--soft)" stroke-dasharray="4 4"/>${lines.map((l,i)=>`<path d="M${l.map((v,j)=>(320*j/L).toFixed(1)+' '+y(v).toFixed(1)).join('L')}" fill="none" stroke="${['var(--c2)','var(--c2)'][i%2]}" stroke-width="2.500" vector-effect="non-scaling-stroke"/>`).join('')}</svg>${lab?`<p>${lab}</p>`:''}</div>`};
const RED='var(--coral)',BLU='var(--azure)',GLD='var(--gold)',GRN='var(--leaf)',GRY='var(--faint)',INK='var(--ink)',PNK='var(--rose)';
const ALL=[],CH=[];
const theme=(t,d)=>CH.push({t,d,from:ALL.length+1});
const add=(...ps)=>ps.forEach(p=>{p.no=ALL.length+1;p.ch=CH.length;ALL.push(p)});
/* chance that the longest run in n flips is at most m, when each flip changes side with chance s */
const runAtMost=(n,m,s)=>{if(m<1)return 0;let q=Array(m+1).fill(0);q[1]=1;for(let i=1;i<n;i++){const z=Array(m+1).fill(0);for(let r=1;r<=m;r++){z[1]+=q[r]*s;if(r<m)z[r+1]+=q[r]*(1-s)}q=z}return sum(q)};
const longest=a=>{let b=1,r=1;for(let i=1;i<a.length;i++){r=a[i]===a[i-1]?r+1:1;if(r>b)b=r}return b};
