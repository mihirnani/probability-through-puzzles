theme('Counting the ways','Some results are likelier simply because there are more ways to get there.');
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],LEN=[31,28,31,30,31,30,31,31,30,31,30,31];
const day=d=>{let m=0;while(d>=LEN[m])d-=LEN[m++];return[m,d+1]};
const cal=(days,me=-1)=>{const c={};days.forEach(d=>c[d]=(c[d]||0)+1);let s='',d=0;
  LEN.forEach((n,m)=>{s+=`<text x="0" y="${m*12+10}">${MON[m]}</text>`;for(let i=0;i<n;i++,d++)if(!c[d])s+=`<circle cx="${34+i*10}" cy="${m*12+6}" r="2.200" fill="var(--faint)"/>`});
  Object.keys(c).forEach(k=>{const[m,i]=day(+k),x=34+(i-1)*10,y=m*12+6;s+=(me<0&&c[k]>1)||+k===me?`<circle cx="${x}" cy="${y}" r="8" fill="var(--gold)" stroke="var(--ink)" stroke-width="0"/><text x="${x}" y="${y+4}" text-anchor="middle" style="font-weight:700;fill:#141c28">${c[k]}</text>`:`<circle cx="${x}" cy="${y}" r="4.200" fill="var(--c2)"/>`});
  if(me>=0&&!c[me]){const[m,i]=day(me);s+=`<circle cx="${34+(i-1)*10}" cy="${m*12+6}" r="7" fill="none" stroke="var(--c2)" stroke-width="2.500"/>`}
  return`<div class="paper cal"><svg viewBox="0 0 346 146" role="img" aria-label="A year, one row per month, dots for birthdays">${s}</svg></div>`};
const noMatch=(n,d)=>{let q=1;for(let i=0;i<n;i++)q*=(d-i)/d;return q};
const anyRepeat=(n,d)=>{const s=new Set;for(let i=0;i<n;i++){const x=R(d);if(s.has(x))return 1;s.add(x)}return 0};
add(
{id:'why-seven',t:'Two dice: why seven?',q:'You roll two dice and add them up. Which total comes up most?',g:['#',2,12,7,0],act:'Roll two',unit:'rolls',n:['Total'],k:['ways'],
 bars:{c:rep(11,i=>''+(i+2)),lab:'Total of two dice',e:()=>rep(11,i=>(6-Math.abs(i-5))/36)},
 go(o,S){const a=die(),b=die();S&&S(row(di(a),di(b)),`${a} + ${b} = ${a+b}.`);return[a+b-2]},
 w:'Eleven totals are possible, from 2 to 12. It’s easy to treat them as equals.',
 s:'Whatever the first die shows, the second can still rescue a seven. A twelve needs both dice to be perfect. Seven always has a way in.',
 l:'Board games lean on this. In Catan the 6 and 8 hexes pay best, because 7 is reserved for the robber.',
 f:'Which totals tie with each other? 6 and 8, 5 and 9, and so on: the hill is the same on both sides.'},

{id:'galileo-dice',t:'Three dice: 9 or 10?',q:'With three dice, 9 can be made from six different combinations, and so can 10. Which total comes up more?',g:['c',['Nine','Ten','The same'],1],act:'Roll three',unit:'rolls',n:['Nine','Ten'],k:['ways'],top:.25,
 go(o,S){const d=[die(),die(),die()],t=sum(d);S&&S(row(d.map(x=>di(x,t===9||t===10?'hit':''))),`Total ${t}.`);return[+(t===9),+(t===10)]},odds:()=>[25/216,27/216],
 w:'Six recipes each, so they ought to tie. Gamblers noticed they didn’t quite, and Galileo was asked to explain.',
 s:'Paint the dice red, green and blue. The recipe 3-3-3 happens in just one way. The recipe 2-3-4 happens in six, depending on which die shows what. Nine is stuck with 3-3-3.',
 l:'Counting descriptions instead of actual ways is one of the most common slips in probability.',
 f:'The gap is about 1 roll in 100. Watch how many rolls the simulator needs before the lines clearly separate.'},

{id:'lottery-123456',t:'Lottery ticket 1-2-3-4-5-6',q:'Is 1-2-3-4-5-6 a worse lottery ticket than six scattered numbers? This mini lottery draws 3 balls from 10.',g:['c',['Less likely to win','Just as likely','More likely'],1],act:'Draw 3 balls',unit:'draws',n:['1-2-3','4-7-9'],k:['ways'],top:.05,
 go(o,S){const b=mix(rep(10,i=>i+1)).slice(0,3).sort((x,y)=>x-y),j=b.join('-');S&&S(row(b.map(x=>ball(GLD,'lg',x))),j==='1-2-3'||j==='4-7-9'?`${j} wins!`:`${j}. Neither ticket wins.`);return[+(j==='1-2-3'),+(j==='4-7-9')]},odds:()=>[1/120,1/120],
 w:'1-2-3 looks special and results look random, so it seems it could never come up.',
 s:'The balls can’t read. Your scattered ticket is just as special: it’s exactly one combination too. We lump all the messy ones together as “random-looking” and compare 1-2-3 with the whole crowd.',
 l:'There’s one real reason to avoid 1-2-3-4-5-6: lots of people play it. If it won, you’d share the prize.',
 f:'Pick any ticket and wait for it by hand. You’ll feel just how rare “any particular one” is.'},

{id:'birthday',t:'Shared birthdays',q:'23 strangers are in a room. How likely is it that at least two share a birthday?',g:['%'],unit:'rooms',n:['Match'],rec:['When you bet yes','When you bet no'],k:['pairs','never'],
 o:[['n','People in the room',['5','10','15','20','23','30','40','50','60'].map(x=>[x,x]),'23']],
 go:o=>[anyRepeat(+o.n,365)],odds:o=>[1-noMatch(+o.n,365)],
 async play(u,o){u.show(cal([]));u.say(`${o.n} people walk in. Will any two share a birthday?`);const b=await u.ask(['Yes, a match','No match']),d=rep(+o.n,()=>R(365)),h=new Set(d).size<d.length,m=d.filter((x,i)=>d.indexOf(x)<i).map(x=>{const[a,c]=day(x);return c+' '+MON[a]});
  u.show(cal(d));u.end(b,+(h===!b),(h?`Match on ${[...new Set(m)].slice(0,2).join(' and ')}. `:'No match. ')+(h===!b?'You called it!':'You lost the bet.'))},
 w:'You picture someone matching you. With 22 others and 365 days, that is indeed unlikely.',
 s:'But the bet is about any two people. Every new arrival can match everybody already there. 23 people make 253 pairs, and each pair is a small chance.',
 l:'It’s why two people at a party share a birthday more often than anyone expects, and why computer security has to plan for “collisions”.',
 f:'Set it to 40 people and bet yes. You’ll win about nine times in ten.'},

{id:'your-birthday',t:'Someone with your birthday',q:'You walk into a room of 100 people. How likely is it that at least one of them has your birthday?',g:['%'],act:'Walk in',unit:'rooms',n:['Someone matches you'],k:['pairs','never'],
 o:[['n','Other people',[['23','23'],['100','100'],['253','253'],['365','365']],'100']],
 go(o,S){const me=R(365);let h=0;const d=[];for(let i=0;i<o.n;i++){const x=R(365);if(x===me)h++;if(S)d.push(x)}S&&S(cal(d,me),h?`${h===1?'One person shares':h+' people share'} your birthday.`:'Nobody. Your day is the blue ring.');return[+(h>0)]},odds:o=>[1-(364/365)**o.n],
 w:'If 23 people are enough for a match, then 100 should make mine a certainty.',
 s:'Last time everybody was looking for everybody. Now only you are looking. 100 people, 100 chances, no pairs piling up.',
 l:'“What are the odds that this would happen to me?” and “…that it would happen to somebody?” are different questions with very different answers.',
 f:'You need 253 others to reach 50%. Remember that number? It’s how many pairs there are among 23 people.'},

{id:'shuffled-before',t:'Has this shuffle ever happened before?',q:'You give a pack of 52 cards a really good shuffle. Has that exact order probably ever existed before?',g:['c',['Yes, surely by now','Almost certainly never','About 50-50'],1],act:'Shuffle 12 times',unit:'sessions',n:['An order repeats'],k:['ways','pairs'],
 o:[['f','Cards in the mini pack',[['6','3 cards (6 orders)'],['24','4 cards (24 orders)'],['120','5 cards (120 orders)'],['720','6 cards (720 orders)']],'120']],
 go(o,S){const f=+o.f,n={6:3,24:4,120:5,720:6}[f],s=new Set,a=[];let w=0;for(let i=0;i<12;i++){const j=mix(rep(n,x=>x+1)).join('');if(s.has(j))w=1;s.add(j);if(S)a.push(j)}S&&S(row(a.map(j=>chip(j,a.filter(x=>x===j).length>1?'hit':''))),w?'An order came up twice.':'Twelve different orders.');return[w]},odds:o=>[1-noMatch(12,+o.f)],
 w:'People have been shuffling cards for centuries. Surely every order has come up by now.',
 s:'Imagine every person on Earth shuffling once a second since the universe began. They’d have covered far less than a trillionth of a trillionth of all the orders. Yours is almost certainly new.',
 l:'The same explosion protects your passwords: each extra character multiplies the possibilities.',
 f:'Real packs can’t be simulated, so this one uses mini packs. Add one card at a time and see how quickly repeats vanish.'},

{id:'flush-or-straight',t:'Flush or straight?',q:'In five-card poker, which is rarer: a flush (all one suit) or a straight (five in a row)?',g:['c',['The flush','The straight','Equally rare'],0],act:'Deal five',unit:'hands',n:['Flush','Straight'],k:['ways'],top:.012,
 go(o,S){const h=[];while(h.length<5){const c=R(52);if(!h.includes(c))h.push(c)}const s=h.map(c=>c>>2).map((_,i)=>h[i]&3),r=h.map(c=>c>>2).sort((a,b)=>a-b);const f=+s.every(x=>x===s[0]);let t=+r.every((x,i)=>!i||x===r[i-1]+1);if(r[0]===0&&r[1]===9&&r[2]===10&&r[3]===11&&r[4]===12)t=1;S&&S(row(h.sort((a,b)=>(a>>2)-(b>>2)).map(c=>ca((c>>2)+1,c&3))),f&&t?'A straight flush!':f?'A flush!':t?'A straight!':'Neither.');return[f,t]},odds:()=>[4*C(13,5)/C(52,5),10*4**5/C(52,5)],
 w:'There are only four suits but thirteen ranks, so matching suits might feel easier.',
 s:'In a straight, each card can be any suit, and that freedom multiplies: 4 × 4 × 4 × 4 × 4 versions of every run. A flush spends all its freedom on staying in one suit.',
 l:'Poker ranks its hands by exactly this count, which is why a flush beats a straight.',
 f:'Both are so rare that you need +100K hands to see the lines separate. Rare events need patience.'},

{id:'hats',t:'Hats returned at random',q:'Ten guests get their hats back completely at random. How likely is it that nobody gets their own?',g:['%'],act:'Hand out hats',unit:'parties',n:['Nobody gets their own'],k:['ways','never'],
 o:[['n','Guests',[['3','3'],['5','5'],['10','10'],['100','100']],'10']],
 go(o,S){const h=mix(rep(+o.n,i=>i)),m=h.filter((x,i)=>x===i).length;S&&S(+o.n>10?dots(+o.n,i=>h[i]===i?'gold':'ok'):row(h.map((x,i)=>ic('hat',`hsl(${x*360/o.n} 42% 72%)`,'lg'+(x===i?' hit':''),`${i+1} got ${x+1}`))),m?`${m===1?'One guest has':m+' guests have'} the right hat.`:'Everybody has the wrong hat.');return[+(m===0)]},
 odds:o=>{let s=0,f=1;for(let k=0;k<=Math.min(+o.n,20);k++){if(k)f*=k;s+=(k%2?-1:1)/f}return[s]},
 w:'With more guests there are more chances for somebody to be lucky, so “nobody” should fade away.',
 s:'More guests means more chances, but each guest has more wrong hats to be handed. The two pull equally hard, and on average exactly one person gets their own hat, whether there are 5 guests or 5,000.',
 l:'It’s the maths of Secret Santa. Draw names from a hat and nearly two times in three somebody draws themselves.',
 f:'Go from 5 guests to 100. The answer barely moves from 37%.'},

{id:'friends-together',t:'Three friends seated together',q:'Ten people are seated at random in a row. You and two friends are among them. How likely are the three of you to sit side by side?',g:['%'],act:'Seat everyone',unit:'seatings',n:['All together'],k:['ways'],
 o:[['n','Seats',[['5','5'],['10','10'],['20','20']],'10']],
 go(o,S){const n=+o.n,p=mix(rep(n,i=>i)).slice(0,3),w=+(Math.max(...p)-Math.min(...p)===2);S&&S(row(rep(n,i=>ic('person',p.includes(i)?GLD:'var(--faint)',p.includes(i)&&w?'hit':''))),w?'All together!':'Split up.');return[w]},odds:o=>[(o.n-2)/C(+o.n,3)],
 w:'It’s only ten seats, so sitting together doesn’t seem much to ask.',
 s:'There are 8 places for a block of three, and 120 ways to scatter three people over ten seats. Being apart has almost all the room.',
 l:'If an airline doesn’t seat your family together, it needn’t be a plot. Random seating splits nearly everyone.',
 f:'With 20 seats it falls below 2%.'},

{id:'missing-cards',t:'Two missing cards',q:'In a card game, two trumps are missing. Your two opponents hold 13 cards each. Are the two trumps more likely split or together?',g:['c',['Split, one each','Together in one hand','Exactly equal'],0],act:'Deal',unit:'deals',n:['Split','Together'],k:['ways','clue'],
 o:[['h','Cards in each hand',[['1','1'],['2','2'],['5','5'],['13','13']],'13']],
 go(o,S){const h=+o.h,d=mix([1,1,...rep(2*h-2,()=>0)]),a=sum(d.slice(0,h)),s=+(a===1);S&&S(side([d.slice(0,h),d.slice(h)].map((x,i)=>gp(i?'Right':'Left',x.sort((p,q)=>q-p).map(c=>c?ca(1,0,'sm hit'):back('','sm'))))),s?'Split.':'Both in one hand.');return[s,1-s]},odds:o=>[o.h/(2*o.h-1),1-o.h/(2*o.h-1)],
 w:'Each trump goes left or right like a coin flip, so it looks like 50-50.',
 s:'Once the first trump lands in a hand, it takes up a place. That hand has 12 places left, the other has 13. The second trump leans gently the other way.',
 l:'Bridge players live on this small edge. It’s the same reason that taking a card out changes what’s left.',
 f:'Shrink the hands. With one card each, the trumps must be split.'},

{id:'four-children',t:'Four children: two of each?',q:'A family has four children. What’s the most likely mix, if boys and girls are equally likely?',g:['c',['Two of each','Three of one, one of the other','All the same'],1],act:'Meet a family',unit:'families',n:['Two of each','Three and one','All the same'],k:['ways'],
 go(o,S){const c=rep(4,()=>R(2)),g=sum(c),i=g===2?0:g%2?1:2;S&&S(row(c.map(x=>ic('person',x?PNK:'var(--azure)','xl'))),['Two of each.','Three and one.','All the same.'][i]);return[+(i===0),+(i===1),+(i===2)]},odds:()=>[6/16,8/16,2/16],
 w:'Two of each is the balanced one, so it feels like the natural favourite.',
 s:'“Three and one” is really two results in one name: three girls and a boy, or three boys and a girl. And the odd one out can be any of the four children.',
 l:'The most balanced result is often the single most likely, but still not likely.',
 f:'Three girls and a boy, taken alone, is only 25%. How you name the groups decides which one wins.'},

{id:'matching-pins',t:'When do two PINs match?',q:'Everyone picks a random four-digit PIN. How big must a group be before it’s more likely than not that two people have the same one?',g:['#',10,2000,119,40,'people'],act:'Check a group',unit:'groups',n:['Two PINs match'],k:['pairs'],top:1,
 o:[['n','Group size',[['50','50'],['119','119'],['200','200'],['400','400']],'119']],
 go(o,S){if(!S)return[anyRepeat(+o.n,1e4)];const a=rep(+o.n,()=>String(R(1e4)).padStart(4,'0')),d=a.find((x,i)=>a.indexOf(x)<i);S(big(d||'—',d?'chosen twice':'no PIN chosen twice')+row(a.slice(0,18).map(x=>chip(x)),chip('…')),d?`Two of the ${o.n} people share ${d}.`:'All different.');return[+!!d]},odds:o=>[1-noMatch(+o.n,1e4)],
 w:'10,000 PINs, so half of that, 5,000 people, feels right.',
 s:'It’s the birthday puzzle with a longer year. Pairs grow much faster than people: 119 people make over 7,000 pairs.',
 l:'Real people pick 1234 and birth years, so matches come sooner. Any system that hands out “unique” random codes needs far more codes than you’d guess.',
 f:'At 400 people a match is almost certain, though they use only 4% of the codes.'}
);
