theme('Later','Placed by order.js.');
const sketch=(vb,body,h='auto',cap='')=>`<div class="paper"><svg viewBox="${vb}" style="height:${h};max-height:230px" aria-hidden="true">${body}</svg>${cap?`<p>${cap}</p>`:''}</div>`;
/* chance of being back at the start after 2n steps on a grid with d directions, and from it the chance of a first return within 1,000 steps */
const HOME={};const homeBy=d=>{if(HOME[d])return HOME[d];const M=500,u=[1];
  for(let n=1;n<=M;n++){const c=lfac(2*n)-2*lfac(n);if(d<3)u[n]=Math.exp(d*(c-2*n*Math.log(2)));else{let s=0;for(let j=0;j<=n;j++)s+=Math.exp(2*(lfac(n)-lfac(j)-lfac(n-j))+lfac(2*j)-2*lfac(j)+c-2*n*Math.log(6));u[n]=s}}
  const f=[0];let t=0;for(let n=1;n<=M;n++){let v=u[n];for(let k=1;k<n;k++)v-=f[k]*u[n-k];f[n]=v;t+=v}return HOME[d]=t};
/* a made-up village: who knows whom */
const LINKS=[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[0,8],[1,2],[1,9],[1,10],[1,11],[5,12],[12,13],[9,13],[6,7]],PALS=rep(14,i=>LINKS.filter(l=>l.includes(i)).map(l=>l[0]===i?l[1]:l[0]));
const village=(a,b)=>{const xy=rep(14,i=>[150+118*Math.cos(6.2832*i/14-1.571),95+78*Math.sin(6.2832*i/14-1.571)]);return sketch('0 0 300 190',LINKS.map(([p,q])=>`<path d="M${xy[p]}L${xy[q]}" stroke="${(p===a&&q===b)||(p===b&&q===a)?'var(--c2)':'var(--faint)'}" stroke-width="${(p===a&&q===b)||(p===b&&q===a)?4:1.5}"/>`).join('')+xy.map((v,i)=>`<circle cx="${v[0]}" cy="${v[1]}" r="${i===a||i===b?12:7}" fill="${i===a?'var(--c1)':i===b?'var(--c2)':'#8593a6'}"/>`).join(''),'210px','Orange is you, blue is the friend.')};
const beat=o=>2/(Math.PI*o.l);
add(
{id:'crooked-coin',t:'Making a crooked coin fair',q:'A bent coin lands heads 70% of the time. We toss it twice. Heads then tails, you win. Tails then heads, I win. Anything else, we toss twice again. Who has the edge?',g:['c',['You','I do','Nobody: it’s fair'],2],act:'Settle it',unit:'rounds',n:['You win'],k:['ways','link'],
 o:[['p','The coin lands heads',[['.7','70% of the time'],['.9','90% of the time'],['.5','half the time']],'.7']],
 go(o,S){const p=+o.p,h=[];for(;;){const a=B(p),b=B(p);if(S)h.push(`<span class="chip">${co(a?'H':'T','sm')} ${co(b?'H':'T','sm')}</span>`);if(a!==b){S&&S(row(seen(h,6)),`${a?'Heads, tails: you win.':'Tails, heads: I win.'} It took ${plural(h.length,'pair')}.`);return[a]}}},odds:()=>[.5],
 w:'The coin loves heads, so the player who needs heads first seems to be in front.',
 s:'Each of us needs one head and one tail. Mine come in the other order, and order makes no difference to how hard they are to get. Whatever the bend does, it does to both of us.',
 l:'John von Neumann described this trick in 1951. Computers use grown-up versions of it to squeeze clean random numbers out of messy physical noise.',
 f:'Bend the coin to 90% heads. It is still perfectly fair, but you’ll be tossing for a while.'},

{id:'first-digits',t:'Numbers that start with 1',q:'Take the populations of thousands of towns. How often does the number start with a 1?',g:['%'],act:'Visit a town',unit:'towns',n:['First digit'],k:['ways'],odds:()=>[Math.log10(2)],
 bars:{c:rep(9,i=>''+(i+1)),lab:'First digit of the town’s population',e:()=>rep(9,i=>Math.log10(1+1/(i+1)))},
 go(o,S){let v=2e5;for(let i=0;i<12;i++)v*=Math.E*(1-U());while(v<100)v*=10;v=Math.floor(v);const d=+String(v)[0];S&&S(big(num(v),'people live here'),`It starts with a ${d}.`);return[d-1]},
 w:'There are nine possible first digits, so one in nine: 11%.',
 s:'Things that grow, grow by percentages. To get from 1,000 to 2,000 a town must double. To get from 8,000 to 9,000 it needs only an eighth more. So towns spend much longer with a 1 in front. A town growing steadily from 1,000 to 10,000 spends about 30% of the time in the ones.',
 l:'River lengths, company accounts, electricity bills. This is Benford’s law, and auditors use it: people who invent figures spread the first digits too evenly.',
 f:'It fails for numbers somebody chose or capped, such as phone numbers, ages or prices ending in 99.'},

{id:'drunk-bird',t:'The bird that can’t get home',q:'On flat ground, a walker taking random steps is certain to come home in the end. A bird flits at random up, down, left, right, forward or back. How likely is it to pass its nest again within 1,000 flits?',g:['%'],act:'Set off',cap:1,unit:'journeys',n:['Got home'],k:['ways','wait'],
 o:[['d','It can move',[['3','in 3 dimensions, a bird'],['2','in 2, on city streets'],['1','in 1, along a line']],'3']],
 go(o,S){const d=+o.d,x=[0,0,0],h=[0];let home=0,c=0;while(c<1000&&!home){x[R(d)]+=R(2)?1:-1;c++;if(S)h.push(Math.hypot(...x));home=x[0]===0&&x[1]===0&&x[2]===0}S&&S(walk([h],0,'Distance from home. Dashed line: home.'),home?`Home after ${plural(c,'step')}.`:`Not home after 1,000 steps. Now ${Math.hypot(...x).toFixed(0)} away.`);return[+home]},odds:o=>[homeBy(+o.d)],
 w:'If a random walker always gets home on the ground, a random flyer should manage it too, given time.',
 s:'Each new direction adds far more places to be lost in. On a line there is one way back. In open air there is so much room that most birds drift off and never cross that one spot again.',
 l:'Scent molecules, particles in a liquid, a search party with no plan. How many directions you can go matters more than how long you keep going.',
 f:'Put the walker on city streets. It gets home most of the time within 1,000 steps, and always if you wait long enough. The bird, given for ever, still makes it only 34% of the time.'},

{id:'friends-of-friends',t:'Your friends’ friends',q:'Pick somebody at random in a village, then one of their friends at random. Who usually has more friends?',g:['c',['The first person','The friend','No difference'],1],act:'Pick someone',unit:'picks',n:['You','Your friend'],k:['filter','average'],mean:[0,8],
 go(o,S){const a=R(14),b=PALS[a][R(PALS[a].length)];S&&S(village(a,b),`You have ${plural(PALS[a].length,'friend')}. Your friend has ${PALS[b].length}.`);return[PALS[a].length,PALS[b].length]},
 odds:()=>[2*LINKS.length/14,sum(PALS.map(f=>sum(f.map(j=>PALS[j].length))/f.length))/14],
 w:'Friendship works both ways, so on average it ought to balance out.',
 s:'Popular people are on a lot of lists. Someone with eight friends gets picked as “the friend” far more often than someone with one.',
 l:'It’s one reason other people’s lives look busier than yours online. It’s useful too: to slow a disease with few vaccines, ask random people to name a friend, and vaccinate the friend.',
 f:'It’s true of every network, except one where everybody has exactly the same number of friends.'},

{id:'class-size',t:'How big is your class?',q:'A college has one lecture class of 200 students and seven classes of 20. It says its average class has 42.5. If you ask the students how big their class is, what’s the average answer?',g:['#',20,200,125.9,15,'students'],act:'Ask around',unit:'questions',n:['Asking a class','Asking a student'],k:['filter','average'],mean:o=>[0,+o.b],
 o:[['b','The big class has',[['100','100'],['200','200'],['400','400']],'200']],
 go(o,S){const b=+o.b,c=R(8)?20:b,s=R(b+140)<b?b:20;S&&S(side(gp('A random class',big(c,'students')),gp('A random student’s class',big(s,'students'))),s===b?'The student is in the big one.':'The student is in a small one.');return[c,s]},odds:o=>[(+o.b+140)/8,(o.b*o.b+7*400)/(+o.b+140)],
 w:'The college has just told you the average. Why would the students say anything else?',
 s:'The college counts classes. You’re asking people, and most of the people are in the big one. 200 students say “200” while only 140 say “20”. Average those 340 answers and you get 126.',
 l:'Trains feel more crowded than the railway’s figures say, because few people are on the empty ones to notice. Neither side is lying.',
 f:'Make the big class 400. The college’s average creeps up. The students’ average leaps.'},

{id:'average-speed',t:'The average speed trap',q:'A trip is 60 km. On half your days you can drive at 90 km/h, on the other half only at 30. That’s 60 km/h on average. How long does the trip take on average?',g:['#',40,120,80,4,'minutes'],act:'Drive',unit:'trips',n:['Minutes'],k:['average'],mean:o=>[0,{45:100,30:140,15:260}[o.s]],
 o:[['s','Slow and fast days',[['45','45 and 75 km/h'],['30','30 and 90 km/h'],['15','15 and 105 km/h']],'30']],
 go(o,S){const v=R(2)?+o.s:120-o.s,t=3600/v;S&&S(row(ic('bus','var(--obj)','xl'),big(Math.round(t)+' min',v+' km/h')),v<60?'A slow day.':'A fast day.');return[t]},odds:o=>[1800/o.s+1800/(120-o.s)],
 w:'60 km at an average of 60 km/h is one hour. It looks like simple division.',
 s:'A slow day costs you an extra hour. A fast day saves only 20 minutes. They don’t cancel, because you spend much more time going slowly. It’s 40 minutes on a fast day and 120 on a slow one. The average is 80, not 60.',
 l:'Any plan built on “the average case”: average demand, average delay, average crowd. The bad days usually cost more than the good days give back.',
 f:'Spread the speeds further apart. The average speed is still 60, and the trip gets longer and longer.'},

{id:'meeting-for-coffee',t:'Will they meet?',q:'Two friends each turn up at a café at a random time between one and two o’clock, wait 15 minutes, then leave. How likely are they to meet?',g:['%'],act:'Try to meet',unit:'dates',n:['They meet'],k:['ways'],
 o:[['w','Each waits',[['5','5 minutes'],['15','15 minutes'],['30','30 minutes']],'15']],
 go(o,S){const w=+o.w,a=60*U(),b=60*U(),m=Math.abs(a-b)<=w;if(S){const x=v=>10+Math.min(60,v)*4.6,bar=(v,y,c)=>`<rect x="${x(v)}" y="${y}" width="${x(v+w)-x(v)}" height="22" rx="4" fill="${c}"/>`,t=v=>'1:'+String(Math.floor(v)).padStart(2,'0');S(sketch('0 0 308 100',`<path d="M10 80H286" stroke="var(--soft)"/>`+[0,15,30,45,60].map(v=>`<path d="M${x(v)} 76V84" stroke="var(--soft)"/><text x="${x(v)}" y="97" text-anchor="middle">${v===60?'2:00':t(v)}</text>`).join('')+bar(a,12,'var(--c1)')+bar(b,42,'var(--c2)'),'auto','Each bar is one friend in the café.'),m?'They meet.':'They miss each other.')}return[+m]},odds:o=>[1-(1-o.w/60)**2],
 w:'Each is there for a quarter of the hour, so a quarter sounds right.',
 s:'It works from both sides. You can arrive while your friend is waiting, or your friend can arrive while you are. That nearly doubles the chance. If you arrive in the middle half hour, 30 of the 60 minutes suit you: an even chance. If you arrive right at the start or the end, only 15 do. Over the whole hour that averages out at 44%.',
 l:'Two people on the same train, two ships in the same strait, two messages at the same moment on one line.',
 f:'Wait half an hour each and you’ll meet three times in four. To be 90% sure takes 41 minutes.'},

{id:'needle-and-floor',t:'The needle and the floorboards',q:'A floor is made of boards, each as wide as a needle is long. You drop the needle at random. How likely is it to land across a crack?',g:['%'],act:'Drop the needle',unit:'drops',n:['Crosses a crack'],k:['ways'],
 o:[['l','Each board is',[['1','one needle wide'],['2','two needles wide'],['4','four needles wide']],'1']],
 go(o,S){const w=+o.l,y=w*U(),a=Math.PI*U(),q=Math.sin(a)/2,h=y-q<0||y+q>w;if(S){const s=w===1?56:w===2?46:30,b=w*s,c=Math.cos(a)*s/2,d=Math.sin(a)*s/2,Y=b+y*s,H=3*b;S(sketch(`0 0 300 ${H}`,`<rect width="300" height="${H}" fill="var(--panel)"/>`+[1,2].map(i=>`<path d="M0 ${i*b}H300" stroke="var(--soft)" stroke-width="2"/>`).join('')+`<path d="M${150-c} ${Y-d}L${150+c} ${Y+d}" stroke="${h?'var(--c1)':'var(--c2)'}" stroke-width="4" stroke-linecap="round"/>`),h?'Across a crack.':'Clear of the cracks.')}return[+h]},odds:o=>[beat(o)],
 w:'The needle just fits, so it seems it must nearly always cross. Or it’s about half, because who knows.',
 s:'It depends on two things: where the needle lands and which way it points. Lying along the boards it hardly ever crosses. Straight across them it nearly always does. All those directions together make a circle, and that lets π in.',
 l:'This puzzle from 1733 is the ancestor of today’s “Monte Carlo” methods, which answer hard questions by trying them at random millions of times.',
 f:'Make the boards twice as wide and the chance exactly halves. You can also run it backwards and use the drops to estimate π.'},

{id:'broken-stick',t:'The broken stick',q:'You snap a stick at two random places. How likely are the three pieces to make a triangle?',g:['%'],act:'Snap it',unit:'sticks',n:['Makes a triangle'],k:['ways','question'],
 o:[['h','How it breaks',[['two','at two random places'],['long','once, then the longer piece again']],'two']],
 go(o,S){let a,b;if(o.h==='two'){a=U();b=U();if(a>b)[a,b]=[b,a]}else{const x=U(),L=Math.max(x,1-x),y=L*U();if(x>=.5){a=y;b=x}else{a=x;b=x+y}}const p=[a,b-a,1-b],t=Math.max(...p)<.5;
  if(S){const c=['var(--c1)','var(--c2)','var(--c3)'],s=v=>10+v*280;let g='';if(t){const[A,Bb,Cc]=p.map(v=>v*170),x=(A*A+Cc*Cc-Bb*Bb)/(2*Cc),y=Math.sqrt(Math.max(0,A*A-x*x)),o=150-Cc/2,Y=132;g=`<g stroke-width="5" stroke-linecap="round"><path d="M${o} ${Y}L${o+x} ${Y-y}" stroke="${c[0]}"/><path d="M${o+x} ${Y-y}L${o+Cc} ${Y}" stroke="${c[1]}"/><path d="M${o} ${Y}H${o+Cc}" stroke="${c[2]}"/></g>`}
   S(sketch('0 0 300 142',`<rect x="${s(0)}" y="8" width="${s(a)-s(0)-1}" height="12" fill="${c[0]}"/><rect x="${s(a)+1}" y="8" width="${Math.max(0,s(b)-s(a)-2)}" height="12" fill="${c[1]}"/><rect x="${s(b)+1}" y="8" width="${s(1)-s(b)-1}" height="12" fill="${c[2]}"/>`+(t?g:'<text x="150" y="84" text-anchor="middle" style="font-size:15px">The longest piece can’t be bridged</text>'),'auto'),t?'A triangle.':'No triangle: one piece is longer than the other two together.')}return[+t]},odds:o=>[o.h==='two'?.25:2*Math.LN2-1],
 w:'Three pieces, three sides. Surely it usually works?',
 s:'It fails whenever any piece is longer than half the stick, because the other two can’t reach across. There are three pieces, and each has a 1 in 4 chance of being that long. Only one can be at a time, so it fails 3 times in 4.',
 l:'Splitting anything at random, such as a budget, an estate or a day, gives very uneven shares far more often than people expect.',
 f:'Snap it once, then snap the longer piece. That sounds like the same thing and gives 39%. “At random” always needs a “how”.'},

{id:'nobody-wins',t:'One winner expected',q:'A lottery sells a million tickets. Each has its own one in a million chance. So there’s one winner on average. How often does nobody win?',g:['%'],act:'Hold the draw',unit:'draws',n:['Winners'],k:['average','many'],odds:o=>[(1-1e-6)**(o.n*1e6)],
 o:[['n','Tickets sold',[['.5','half a million'],['1','a million'],['3','3 million']],'1']],
 bars:{c:['0','1','2','3','4','5+'],lab:'Winners in a draw',e:o=>{const p=rep(5,k=>bin(o.n*1e6,k,1e-6));return[...p,1-sum(p)]}},
 go(o,S){const w=hits(o.n*1e6,1e-6);S&&S(big(w||'None',w===1?'winner':w?'winners':'nobody won'),w?`${plural(w,'winner')} this time.`:'The prize rolls over.');return[Math.min(w,5)]},
 w:'One winner on average sounds like one winner, more or less every time.',
 s:'Some draws have two winners, or three. Those extra winners have to be paid for by draws with none, or the average would be more than one. It works out at 37 draws in 100 with no winner, 37 with exactly one and 26 with more.',
 l:'“We expect one failure a year” still leaves more than a third of years with none, and about a quarter with two or more. A quiet year doesn’t prove the risk has gone.',
 f:'Sell 3 million tickets. Now nobody wins only 5% of the time, but it still happens.'}
);
