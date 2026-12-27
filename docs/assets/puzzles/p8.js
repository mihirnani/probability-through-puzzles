theme('Waiting and wandering','How long until it happens, and where do you end up?');
const BEAT=['HHH','HHT','HTH','HTT','THH','THT','TTH','TTT'],reply=s=>(s[1]==='H'?'T':'H')+s[0]+s[1],hOdds=s=>s[0]===s[1]?(s[1]===s[2]?7/8:3/4):2/3;
const waitFor=(p,S)=>{let s='',c=0;const a=[];for(;;){const f=R(2)?'H':'T';c++;if(S)a.push(f);s=(s+f).slice(-p.length);if(s===p)return S?[c,a]:c}};
const EXP=n=>n*C(n,n/2)/2**n;
add(
{id:'until-a-six',t:'How long until a six?',q:'You roll a die until the first six. On which roll is that six most likely to come?',g:['c',['The first','The sixth','No roll is likelier than another'],0],act:'Roll until a six',unit:'runs',n:['Roll of the first six'],k:['wait','memory'],
 bars:{c:[...rep(12,i=>''+(i+1)),'13+'],lab:'The roll on which the first six came',e:()=>[...rep(12,i=>(5/6)**i/6),(5/6)**12]},
 go(o,S){const h=[];let c=0,d;do{d=die();c++;if(S)h.push(di(d,d===6?'hit':''))}while(d!==6);S&&S(row(seen(h,12)),`It took ${plural(c,'roll')}.`);return[Math.min(c,13)-1]},
 w:'One in six, so the sixth roll feels like its natural home.',
 s:'To arrive on the sixth roll, a six must first fail to show up five times. The first roll needs no such luck: it’s the only one that always gets a chance.',
 l:'Light bulbs, buses, phone calls: with steady random events, the most likely moment is always soon, though the average wait may be long.',
 f:'You wait 6 rolls on average, but half the time you’re done within 4. A few very long waits pull the average up.'},

{id:'every-toy',t:'Collecting every toy',q:'Each cereal box hides one of six toys, at random. On average, how many boxes until you have all six?',g:['#',6,60,14.7,2,'boxes'],act:'Collect them all',unit:'collections',n:['Boxes needed'],k:['wait','ways'],mean:o=>[0,{3:10,6:30,12:75}[o.n]],
 o:[['n','Toys in the set',[['3','3'],['6','6'],['12','12']],'6']],
 go(o,S){const n=+o.n,h=Array(n).fill(0);let c=0,g=0;while(g<n){const x=R(n);c++;if(!h[x]++)g++}S&&S(row(h.map((x,i)=>ball(`hsl(${i*360/n} 42% 72%)`,'lg','×'+x))),`${c} boxes for the full set. One toy turned up ${Math.max(...h)} times.`);return[c]},odds:o=>[o.n*sum(rep(+o.n,i=>1/(i+1)))],
 w:'Six toys, so maybe eight or nine boxes. The first few are so easy that it seems nearly done.',
 s:'The first box always helps. When only one toy is missing, five boxes in six are useless, and that last toy alone takes six boxes on average. The six waits average 1, 1.2, 1.5, 2, 3 and 6 boxes: 14.7 in all.',
 l:'Football stickers, finding every bug, meeting every neighbour. The last few always take the longest. Swapping with friends is the way out.',
 f:'Double the set to 12 and you need more than double the boxes.'},

{id:'why-the-bus-takes-so-long',t:'Why the bus takes so long',q:'Buses come every 10 minutes on average, but at completely random times. You turn up whenever. How long will you wait on average?',g:['#',1,30,10,1,'minutes'],act:'Go to the stop',unit:'waits',n:['Minutes waited'],k:['wait','filter'],mean:[0,20],
 o:[['b','Buses run',[['c','like clockwork'],['r','at random']],'r']],
 go(o,S){let g,w;if(o.b==='c'){g=10;w=10-U()*10}else{const me=200+U()*50;let t=0,p=0;while(t<=me){p=t;t+=-10*Math.log(1-U())}g=t-p;w=t-me}
  if(S){const x=100*(g-w)/g;S(`<div class="busline"><svg viewBox="0 0 40 40"><use href="#bus"/></svg><b style="left:calc(44px + (100% - 88px)*${(x/100).toFixed(3)})">you</b><svg viewBox="0 0 40 40"><use href="#bus"/></svg></div>`,`You landed in a ${g.toFixed(0)}-minute gap and waited ${w.toFixed(0)} ${Math.round(w)===1?'minute':'minutes'}.`)}return[w]},odds:o=>[o.b==='c'?5:10],
 w:'A gap of 10 minutes, and you arrive in the middle on average: 5 minutes. That’s right only if the gaps are all the same.',
 s:'Throw a dart at the timetable. It’s far more likely to land in a long gap than a short one. You aren’t sampling the buses, you’re sampling the gaps, and the big gaps take up most of the day.',
 l:'The average class looks smaller to the school than to the pupils, because most pupils sit in the big ones. And your friends probably have more friends than you.',
 f:'Switch to clockwork buses. The same number of buses, and half the wait.'},

{id:'random-walk-home',t:'The random walk home',q:'Someone takes 100 steps, each randomly left or right. On average, how far from the start do they end up?',g:['#',0,60,8,2,'steps'],act:'Start walking',unit:'walks',n:['Steps from start'],k:['dilute','wait'],mean:o=>[0,{36:12,100:20,400:40}[o.n]],
 o:[['n','Steps',[['36','36'],['100','100'],['400','400']],'100']],
 go(o,S){let p=0;const h=[0];for(let i=0;i<o.n;i++){p+=R(2)?1:-1;if(S)h.push(p)}S&&S(walk([h],0,'Dashed line: the starting point'),`Ended ${plural(Math.abs(p),'step')} from the start.`);return[Math.abs(p)]},odds:o=>[EXP(+o.n)],
 w:'Left and right cancel out, so perhaps zero. Or with 100 steps, perhaps 50.',
 s:'They cancel, but never perfectly. The leftover grows, but slowly: four times as many steps takes you only twice as far.',
 l:'A smell crossing a room, a share price wobbling, a rumour drifting. Things that move at random spread far more slowly than things that know where they’re going.',
 f:'It’s also why the law of large numbers works. The leftover grows, but much more slowly than the number of steps.'},

{id:'against-the-casino',t:'Going broke against the casino',q:'You have 20 coins and want 40. You bet 1 at a time on red at roulette, a 48.6% bet. How likely are you to reach 40 before you’re broke?',g:['%'],act:'Start betting',cap:1,unit:'evenings',n:['Reached 40'],k:['ruin','dilute'],
 o:[['b','Each bet',[['1','1 coin'],['5','5 coins'],['20','all 20']],'1']],
 go(o,S){let m=20;const b=+o.b,h=[20];while(m>0&&m<40){m+=U()<18/37?b:-b;if(S)h.push(m)}S&&S(walk([h],20,'Your coins. Dashed line: where you started.'),`${m?'You made it to 40':'Broke'} after ${plural(h.length-1,'bet')}.`);return[+(m>=40)]},
 odds:o=>{const n=20/o.b,r=19/18;return[(1-r**n)/(1-r**(2*n))]},
 w:'48.6% is almost 50-50, so doubling your money should be nearly a coin flip.',
 s:'A tiny slope hardly matters for one step. Walk hundreds of steps on it and you end up at the bottom.',
 l:'A small edge, repeated, is how casinos, banks and insurers stay in business. Time is on the side of whoever has the edge.',
 f:'Bet all 20 at once. If you must gamble on a losing game, one bold bet gives you nearly twice the chance of many timid ones. Not playing is better still.'},

{id:'coins',t:'Coin duel',q:'You choose heads-tails-heads. I choose heads-heads-tails. We flip one coin until one of those runs appears. How likely are you to win?',g:['%'],gi:0,unit:'duels',n:['You','House'],rec:['Duels you won','Duels the house won'],k:['second','memory'],
 o:[['p','Your run in the simulator',BEAT.map(p=>[p,p+' (house: '+reply(p)+')']),'HTH']],
 go(o){const a=o.p,h=reply(a);let s='';for(;;){s=(s+(R(2)?'H':'T')).slice(-3);if(s===a)return[1,0];if(s===h)return[0,1]}},odds:o=>[1-hOdds(o.p),hOdds(o.p)],
 async play(u){u.show('<div class="pats">'+BEAT.map((p,i)=>`<button data-i="${i}" aria-label="${p.split('').join(' ')}">${[...p].map(c=>co(c)).join('')}</button>`).join('')+'</div>');u.say('Pick any run of three. The house answers with its own.');
  const me=BEAT[await u.tap('button')],ho=reply(me),f=[];let skip=false;u.say('Flipping…');u.ask(['Skip to the end']).then(()=>skip=true);
  const draw=w=>u.show(`<div class="duel"><div class="${w===1?'won':''}">You<span>${[...me].map(c=>co(c)).join('')}</span></div><div class="${w===0?'won':''}">House<span>${[...ho].map(c=>co(c)).join('')}</span></div></div>`+row(seen(f.map((c,i)=>co(c,w!==undefined&&i>=f.length-3?'hit':'')),16)));
  for(;;){f.push(R(2)?'H':'T');const s=f.slice(-3).join(''),w=s===me?1:s===ho?0:undefined;if(!skip||w!==undefined)draw(w);if(w!==undefined)return u.end(null,[w,1-w],w?'Your run came first. You win!':`The house’s run came first, after ${f.length} flips.`);if(!skip)await u.wait(450)}},
 w:'Any three flips are as likely as any other three, so it looks perfectly even.',
 s:'The house picks a run whose ending is your beginning. So when your run is just getting started, the house’s has often just finished.',
 l:'If someone kindly lets you choose first, wonder why.',
 f:'Try every run. Whatever you pick, the house wins at least two times in three.'},

{id:'hh-or-ht',t:'Which comes sooner, HH or HT?',q:'You flip until you see two heads in a row. I flip my own coin until I see a head followed by a tail. Who usually waits longer?',g:['c',['You, waiting for HH','Me, waiting for HT','The same'],0],act:'Both flip',unit:'races',n:['HH','HT'],k:['wait','second'],mean:[0,12],
 go(o,S){if(!S)return[waitFor('HH'),waitFor('HT')];const a=waitFor('HH',1),b=waitFor('HT',1),v=x=>row(seen(x[1].map((c,i)=>co(c,'sm'+(i>=x[1].length-2?' hit':''))),10));S(gp('HH',v(a))+gp('HT',v(b)),`HH took ${a[0]} flips, HT took ${b[0]}.`);return[a[0],b[0]]},odds:()=>[6,4],
 w:'Both have a 1 in 4 chance on any two flips, so the waits should match.',
 s:'Think about a near miss. Waiting for HT, once you have a head, another head does no harm: you’re still one step away. Waiting for HH, a tail sends you right back to the start.',
 l:'Two goals can be equally hard on paper and very different in practice. Ask what a failure costs: one step, or all of them?',
 f:'HH arrives in clumps. HHH contains it twice. So it’s just as common overall, but the gaps between clumps are longer.'},

{id:'ladybird-clock',t:'The ladybird on the clock',q:'A ladybird starts at 12 on a clock face. Each step it moves one number, left or right at random, until it has visited every number. Which is most likely to be the last one visited?',g:['c',['6, the farthest away','1 or 11, right next door','All eleven are equally likely'],2],act:'Let it wander',unit:'walks',n:['Last number visited'],k:['order','wait'],
 bars:{c:rep(11,i=>''+(i+1)),lab:'Last number to be visited',e:()=>Array(11).fill(1/11)},
 go(o,S){const v=Array(12).fill(0);v[0]=1;let p=0,left=11,c=0;while(left){p=(p+(R(2)?1:11))%12;c++;if(!v[p]){v[p]=1;left--}}S&&S(`<svg class="wheel" viewBox="-60 -60 120 120"><circle r="58" fill="var(--panel)"/>${rep(12,i=>{const a=i*Math.PI/6,x=44*Math.sin(a),y=-44*Math.cos(a);return`<circle cx="${x}" cy="${y}" r="10" fill="${i===p?'var(--faint)':'none'}"/><text x="${x}" y="${y+5}" text-anchor="middle" style="font:700 13px var(--sans)" fill="${INK}">${i||12}</text>`}).join('')}<g transform="translate(-15 -15) scale(.75)" style="color:${RED}"><use href="#bug" width="40" height="40"/></g></svg>`,`${p} was last, after ${c} steps.`);return[p-1]},
 w:'Six is farthest away, so surely it gets left till last.',
 s:'For any number to be last, the ladybird must first reach one of its neighbours, and then go all the way round to the other without touching it. From that neighbour, the journey is the same whichever number you chose.',
 l:'Symmetry can hide. When a problem looks lopsided, look for a moment when it starts to look the same for everybody.',
 f:'Even 1, right next door, is last as often as 6. Play a few rounds and catch it happening.'}
);
