/* ten later puzzles. order.js decides where they sit */
const EUL=(()=>{let a=[0,1];for(let n=2;n<=52;n++){const b=Array(n+1).fill(0);for(let k=1;k<=n;k++)b[k]=k*(a[k]||0)+(n-k+1)*(a[k-1]||0);a=b}return a})();
const RIF={};const passesAfter=s=>{if(RIF[s])return RIF[s];const a=2**s;let t=0;for(let r=1;r<=52;r++)if(r<=a)t+=r*Math.exp(Math.log(EUL[r])+lfac(52+a-r)-lfac(52)-lfac(a-r)-52*s*Math.log(2));return RIF[s]=t};
/* one riffle: cut near the middle, then drop cards from the two halves in proportion to what is left */
const riffle=d=>{let k=0;for(let i=0;i<d.length;i++)k+=R(2);const a=d.slice(0,k),b=d.slice(k),o=[];let i=0,j=0;while(i<a.length||j<b.length)U()*(a.length-i+b.length-j)<a.length-i?o.push(a[i++]):o.push(b[j++]);return o};
const passes=d=>{const at=[];d.forEach((c,i)=>at[c]=i);let r=1;for(let c=1;c<d.length;c++)if(at[c]<at[c-1])r++;return r};
const strip=d=>`<div class="strip">${d.map(c=>`<i style="--k:${(c/51*100).toFixed(0)}%"></i>`).join('')}</div>`;
const pois=m=>{let k=0,p=U();const l=Math.exp(-m);while(p>l){k++;p*=U()}return k};
const names=m=>{let q=0;for(let g=0;g<10;g++)q=Math.exp(m*(q-1));return q};
const NEW52=rep(52,i=>i);
add(
{id:'seven-shuffles',t:'How many shuffles mix a pack?',q:'A new pack of cards is in perfect order. You riffle it: cut it in two and let the halves fall together. How many riffles until it’s properly mixed?',g:['#',1,30,7,1,'riffles'],act:'Riffle the pack',unit:'packs',n:['Your pack','A mixed pack'],k:['clump','ways'],mean:[0,32],
 o:[['s','Riffles',[['1','1'],['2','2'],['3','3'],['5','5'],['7','7'],['10','10']],'3']],
 go(o,S){let d=NEW52;for(let i=0;i<+o.s;i++)d=riffle(d);const a=passes(d),b=passes(mix(NEW52.slice()));S&&S(strip(d)+big(a,a===1?'pass to pick the cards up in order':'passes to pick the cards up in order'),`After ${plural(+o.s,'riffle')}. A mixed pack needs about 26.`);return[a,b]},odds:o=>[passesAfter(+o.s),26.5],
 w:'Two or three riffles leave the pack looking a mess, so it feels thoroughly mixed.',
 s:'Lay the pack out and pick the cards up in their original order, going through from left to right as many times as you need. A new pack takes one pass. A mixed one takes about 26. Each riffle can at most double the number: 2, 4, 8, 16, 32. So four riffles can’t possibly be enough, and it takes about seven to get close.',
 l:'Dave Bayer and Persi Diaconis worked this out in 1992. Most people at a kitchen table stop far too soon, and a good card player can use the order that’s left.',
 f:'Set it to 5, then 7, then 10. After about seven the two lines are hard to tell apart.'},

{id:'bigger-number',t:'Guess the bigger number',q:'I write two different whole numbers from 1 to 100 on two cards, choosing them however I like. You turn over one card at random. Can you say whether it’s the bigger one, and be right more than half the time?',g:['c',['No, half is the best you can do','Yes, however I choose them','Only if you know how I choose'],1],act:'Play a round',unit:'rounds',n:['You’re right'],k:['question','clue'],
 o:[['h','I choose',[['any','two numbers at random'],['near','two next-door numbers'],['far','one small, one large']],'any']],
 go(o,S){let x,y;if(o.h==='near'){x=1+R(99);y=x+1}else if(o.h==='far'){x=1+R(20);y=81+R(20)}else{x=1+R(100);do y=1+R(100);while(y===x)}if(R(2))[x,y]=[y,x];const z=1.5+R(99),say=x>z,w=+(say===(x>y));S&&S(row(chip(x,'env hit'),chip(y,'env ghosted')),`Your secret number is ${z}. ${x} is ${say?'above':'below'} it, so you say “${say?'bigger':'smaller'}”. The other card is ${y}. ${w?'Right!':'Wrong.'}`);return[w]},
 odds:o=>[.5+.5*{any:101/3,near:1,far:80}[o.h]/99],
 w:'You know nothing about how the numbers were picked, so one number on its own seems to tell you nothing.',
 s:'Think of a secret number of your own, at random. If the card beats it, say “bigger”. If not, say “smaller”. When your secret number happens to fall between the two cards, you’re certain to be right. When it doesn’t, you’re right half the time. Half, plus a bit, is more than half.',
 l:'Something can be better than a coin flip even when it looks as if you know nothing. A small edge doesn’t have to be a visible one.',
 f:'Let me pick next-door numbers. Your edge shrinks to half a percentage point, but I can never take it away.'},

{id:'two-bags',t:'Two bags, fifty balls',q:'You have 25 white balls and 25 black ones, and two bags. Put them in any way you like. I’ll pick a bag at random, then a ball from it. What’s the best chance of white you can arrange?',g:['%'],act:'Pick a ball',unit:'picks',n:['White'],k:['mix','question'],
 o:[['a','You put',[['one','1 white in one bag, the rest in the other'],['half','a mixture in both'],['split','white in one, black in the other']],'one']],
 go(o,S){const A={one:[1,0,24,25],half:[13,12,12,13],split:[25,0,0,25]}[o.a],b=R(2),W=A[2*b],K=A[2*b+1],w=+(R(W+K)<W);S&&S(side(...[0,1].map(i=>gp(`${i?'Second':'First'} bag: ${A[2*i]} white, ${A[2*i+1]} black`,i===b?ball(w?'#fbfcfd':'#1c2530','lg hit'):ball('var(--faint)','lg')))),w?'White.':'Black.');return[w]},
 odds:o=>[{one:.5+.5*24/49,half:.5*13/25+.5*12/25,split:.5}[o.a]],
 w:'Half the balls are white, so half looks like the ceiling.',
 s:'I choose a bag first, and I choose it fairly whether it holds one ball or 49. So put a single white ball in one bag. Half the time that’s a certain win. The other bag still has 24 whites among 49, almost half. Half of the time a sure white, half of the time nearly even: about 74% in all.',
 l:'Drawing election districts works like this. Moving people between groups, without changing anybody, can change the result.',
 f:'Put all the whites in one bag and all the blacks in the other. You’re back to 50%. The gain comes from not wasting whites.'},

{id:'seventh-game',t:'Does it go to game seven?',q:'Two equally good teams play until one has won four games. Which is more likely: that it’s over in six games, or that it goes to a seventh?',g:['c',['Over in six','Goes to seven','Exactly the same'],2],act:'Play a series',unit:'series',n:['Over in six','Goes to seven'],k:['ways','order'],
 o:[['p','One team wins each game',[['.5','half the time'],['.6','60% of the time'],['.7','70% of the time']],'.5']],
 go(o,S){let a=0,b=0;const g=[];while(a<4&&b<4){const w=B(+o.p);w?a++:b++;if(S)g.push(ball(w?GLD:'var(--faint)','',w?'A':'B'))}const n=a+b;S&&S(row(g),`${a>b?'A':'B'} wins ${Math.max(a,b)}–${Math.min(a,b)}. ${n} games.`);return[+(n===6),+(n===7)]},
 odds:o=>{const p=+o.p,q=1-p;return[10*(p**4*q*q+q**4*p*p),20*p**3*q**3]},
 w:'A seventh game needs the teams to stay level all the way, which sounds rarer. Or commoner, because they’re equal.',
 s:'Skip to the moment after game five, with nobody through yet. The score must be 3–2. If the leader wins game six, it’s over in six. If the other team wins, it goes to seven. That’s one fair coin toss.',
 l:'When a real series goes the distance, people see grit and drama. Equal teams would do it nearly a third of the time by luck alone.',
 f:'Make one team stronger. Now six is likelier than seven, because the leader after five is usually the better team.'},

{id:'beat-the-champion',t:'Two wins in a row',q:'You play three games and need two wins in a row. You beat the champion 40% of the time and the club player 80%. They must take turns. Would you rather face the champion twice or the club player twice?',g:['c',['Champion, club, champion','Club, champion, club','It makes no difference'],0],act:'Play both orders',unit:'matches',n:['Champion twice','Club player twice'],k:['and','ways'],
 o:[['p','You beat the champion',[['.2','20% of the time'],['.4','40% of the time'],['.6','60% of the time']],'.4']],
 go(o,S){const f=q=>{const g=q.map(p=>B(p));return[+(g[1]&&(g[0]||g[2])),g]},p=+o.p,a=f([p,.8,p]),b=f([.8,p,.8]),dr=(g,l)=>row(g.map((w,i)=>`<span class="duo">${ball(w?GLD:'var(--faint)','',w?'W':'L')}<small>${l[i]}</small></span>`));
  S&&S(side(gp('Champion twice',dr(a[1],['champ','club','champ'])),gp('Club player twice',dr(b[1],['club','champ','club']))),a[0]&&b[0]?'Both work.':a[0]?'Champion twice works.':b[0]?'Club player twice works.':'Neither works.');return[a[0],b[0]]},
 odds:o=>{const f=(a,b)=>b*(1-(1-a)**2),p=+o.p;return[f(p,.8),f(.8,p)]},
 w:'Meeting the hardest opponent twice sounds like asking for trouble.',
 s:'Two in a row out of three means you must win the middle game. Lose that and it’s over. So put the easy opponent in the middle. You then have two tries at beating the champion, and you only need one. That works out at 51%, against 38% the other way round.',
 l:'Find the step that everything depends on, and make that one safe. Give yourself several tries at the hard part.',
 f:'Make the champion nearly unbeatable, at 20%. Facing them twice is still better.'},

{id:'record-years',t:'Record-breaking years',q:'A village has measured its rainfall for 100 years. The climate never changes: every year is pure chance. How many of those years were the wettest so far? The first year counts.',g:['#',1,50,5.19,1.5,'record years'],act:'Live 100 years',unit:'villages',n:['Record years'],k:['order','ways'],mean:[0,10],
 o:[['n','Years measured',[['10','10'],['100','100'],['1000','1,000']],'100']],
 go(o,S){let m=-1;const h=[];for(let i=1;i<=+o.n;i++){const x=U();if(x>m){m=x;h.push(i)}}S&&S(row(h.map(y=>chip('year '+num(y),y===h.at(-1)?'hit':''))),`${plural(h.length,'record')}. The last was in year ${num(h.at(-1))}.`);return[h.length]},odds:o=>[sum(rep(+o.n,i=>1/(i+1)))],
 w:'A hundred years is a long time, so there should have been plenty of chances to break the record.',
 s:'The second year is a record half the time, since either of the two could be the wetter. The third is a record one time in three, the tenth one time in ten. The better the record, the longer it stands.',
 l:'It gives you a test. If a place keeps setting heat records late in its history, far more often than this, the climate isn’t standing still. Sports records keep falling for the same kind of reason: the athletes are changing.',
 f:'Measure for 1,000 years. You’d expect only two or three more records in all that extra time.'},

{id:'numbered-taxis',t:'How many taxis?',q:'A city’s taxis are numbered 1, 2, 3 and so on. You notice five of them at random, and the highest number is 60. What’s your best guess for how many taxis there are?',g:['#',60,200,71,8,'taxis'],act:'Spot five taxis',unit:'days',n:['The highest number','Highest plus a gap'],k:['clue','filter'],mean:o=>[0,1.4*o.n],
 o:[['n','Taxis there really are',[['50','50'],['100','100'],['400','400']],'100']],
 go(o,S){const N=+o.n,s=new Set;while(s.size<5)s.add(1+R(N));const a=[...s].sort((x,y)=>x-y),m=a[4],e=m*1.2-1;S&&S(row(a.map((x,i)=>chip(x,i===4?'hit':''))),`Highest: ${m}. Add a gap and you’d guess ${Math.round(e)}. There are really ${N}.`);return[m,e]},odds:o=>[5*(+o.n+1)/6,+o.n],
 w:'60 is the highest you’ve seen, so 60 feels like the natural answer. But that assumes you happened to see the very last taxi.',
 s:'Your five numbers cut the line from 1 to the last taxi into six stretches. On average they’re the same length. Five of them take you up to 60, so each is about 12, less a little for the taxis you saw. Add one more stretch on the end: about 71.',
 l:'In the Second World War, Allied statisticians did this with serial numbers from captured German tanks. Their estimates turned out to be far better than the spies’.',
 f:'Try 50 or 400 taxis. The simple guess always comes out about a sixth too low. The other is right on average.'},

{id:'quiz-order',t:'Which question first?',q:'A quiz offers you two questions. You’d get the easy one right 80% of the time, for 100 coins. You’d get the hard one right half the time, for 200. A wrong answer ends the quiz, but you keep what you’ve won. Which should you take first?',g:['c',['The easy one','The hard one','It makes no difference'],0],act:'Play both ways',unit:'quizzes',n:['Easy first','Hard first'],k:['average','good'],mean:[0,300],
 o:[['p','You’d get the hard one right',[['.5','half the time'],['.6','60% of the time'],['.7','70% of the time']],'.5']],
 go(o,S){const e=B(.8),h=B(+o.p),a=e?100+(h?200:0):0,b=h?200+(e?100:0):0;S&&S(side(gp('Easy first',big(a,e?h?'both right':'then stopped':'out at once')),gp('Hard first',big(b,h?e?'both right':'then stopped':'out at once'))),a===b?'No difference this time.':a>b?'Easy first did better.':'Hard first did better.');return[a,b]},odds:o=>[.8*(100+200*o.p),+o.p*280],
 w:'On its own, the hard question is worth more: half of 200 beats 80% of 100. So it seems right to go for it first.',
 s:'The first question is also your ticket to the second. Start with the hard one and half the time you never see the easy one. Start with the easy one and you nearly always get your shot at the big prize. Over 100 quizzes, easy first earns 16,000 coins and hard first 14,000.',
 l:'It’s the same in any chain of steps where one failure stops everything, such as job interviews. What counts is the reward, and also how likely the step is to end the game.',
 f:'Raise your chance on the hard one to 70%. Now it should go first, just.'},

{id:'surname',t:'Will your surname survive?',q:'In an old village, surnames pass from father to son. Each man has one son on average: some have none, some have several. How likely is a man’s surname to have died out after ten generations?',g:['%'],act:'Follow a family',unit:'families',n:['Died out'],k:['ruin','average'],
 o:[['m','Sons per man, on average',[['0.8','0.8'],['1','1'],['1.2','1.2']],'1']],
 go(o,S){let n=1;const h=[1];for(let g=0;g<10;g++){let k=0;for(let i=0;i<n;i++)k+=pois(+o.m);n=k;if(S)h.push(n);if(!n&&!S)break}S&&S(walk([h],0,'Men with the surname, over ten generations'),n?`${plural(n,'man').replace('mans','men')} still ${n===1?'carries':'carry'} the name.`:`Gone after ${plural(h.indexOf(0),'generation')}.`);return[+(n===0)]},odds:o=>[names(+o.m)],
 w:'One son each keeps the numbers level, so the names ought to carry on.',
 s:'The village stays the same size, but the names don’t share it evenly. Every generation, some men have no sons and their line stops for good. A name can grow again after a bad patch, but not after reaching zero.',
 l:'Francis Galton asked this in the 1870s about vanishing noble families. The same sums describe new mutations, computer viruses and nuclear chain reactions.',
 f:'Give each man 1.2 sons on average. About 69% of names still die out, nearly all of them early. The rest take over the village.'},

{id:'two-umbrellas',t:'Two umbrellas',q:'You own two umbrellas and walk between home and work. If it’s raining and there’s one where you are, you take it. If it’s dry, you never bother. It rains on half your walks. How often do you walk in the rain with none?',g:['%'],act:'Go for a walk',unit:'walks',n:['Soaked'],k:['wait','link'],
 o:[['p','It rains on',[['.1','1 walk in 10'],['.5','half your walks'],['.9','9 walks in 10']],'.5']],
 go(o,S){const p=+o.p;let here=R(3),r;for(let i=0;i<120;i++){r=B(p);here=2-here+(r&&here?1:0)}r=B(p);const w=+(r&&!here),um=n=>n?rep(n,()=>ic('brolly',BLU,'lg')).join(''):chip('none');S&&S(row(ic(r?'rain':'sun',r?'var(--azure)':GLD,'xl'))+side(gp('Where you are',um(here)),gp('At the other end',um(2-here))),w?'Raining, and both umbrellas are at the other end. Soaked.':r?'Raining, but there’s an umbrella here.':'Dry. You leave the umbrellas behind.');return[w]},odds:o=>[o.p*(1-o.p)/(3-o.p)],
 w:'Two umbrellas for two places sounds like complete cover. Or, if you’re gloomy, a good fraction of the rainy walks.',
 s:'You’re only caught when both umbrellas have drifted to the other end. That takes a rainy walk or two that way and then a dry walk back, when you leave them behind. So it needs the weather to keep changing its mind.',
 l:'Shared bikes, trolleys and delivery vans drift to the wrong end in the same way. Somebody has to be paid to bring them back.',
 f:'Make it rain nearly always and you’re almost never caught, because the umbrellas travel with you.'}
);
