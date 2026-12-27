theme('Clues change the odds','News arrives, and the odds move. How you got the news matters as much as what it says.');
const pic=c=>`<svg viewBox="0 0 100 132" aria-hidden="true"><use href="#${c?'car':'goat'}"/></svg>`;
const monty=(x,k,host)=>({n:['Stick','Switch'],rec:['When you stuck','When you switched'],g:['%'],gi:1,unit:'games',
 o:[['k','Doors',[['3','3'],['4','4'],['5','5'],['10','10'],['100','100']],k],['host','Host',[['knows','Knows where the car is'],['forgets','Forgot, opens at random']],host]],
 odds:o=>o.host==='knows'?[1/o.k,1-1/o.k]:[.5,.5],
 go(o,S,l){const k=+o.k;return[0,1].map(sw=>{for(;;){const car=R(k),p=R(k);let left;if(o.host==='knows'&&p!==car)left=car;else{left=R(k-1);if(left>=p)left++}if(car!==p&&car!==left){if(l)l.voids++;continue}return(sw?left:p)===car?1:0}})},
 voids:(o,v)=>o.host==='forgets'?`The host revealed the car by accident ${v} times. Those games are thrown out and dealt again.`:'',
 async play(u,o){const k=+o.k,car=R(k),bigD=k===3;
  u.show(`<div class="${bigD?'three':'many'}" style="--n:${k<=5?k:10}">${rep(k,i=>`<button class="door" data-i="${i}"><span></span><span class="leaf">${i+1}</span></button>`).join('')}</div>`);
  const D=u.el.querySelectorAll('.door'),set=(open,p,end)=>D.forEach((d,i)=>{const op=open(i);if(op)d.firstChild.innerHTML=pic(i===car);d.classList.toggle('open',op);d.classList.toggle('picked',i===p);d.disabled=end||op||p>=0;d.setAttribute('aria-label',`Door ${i+1}, ${op?(i===car?'car':'goat'):'closed'}${i===p?', your pick':''}`)});
  set(()=>false,-1);u.say(`One door hides a car, the other ${k-1} hide goats. Pick a door.`);
  const p=await u.tap('.door');let left;if(o.host==='knows'&&p!==car)left=car;else{left=R(k-1);if(left>=p)left++}
  set(i=>i!==p&&i!==left,p);
  if(car!==p&&car!==left){u.say('Oops! The host opened the car by accident. This game doesn’t count.');return}
  u.say(o.host==='knows'?`The host knows where the car is, and opens ${k===3?'a goat':k-2+' goats'}. Stick or switch?`:`The host guessed, and happened to open ${k===3?'a goat':'only goats'}. Stick or switch?`);
  const s=await u.ask([`Stick with ${p+1}`,`Switch to ${left+1}`]),f=s?left:p;set(()=>true,f,true);u.end(s,+(f===car),`You ${s?'switched':'stuck'} and ${f===car?'won the car!':`got a goat. The car was behind door ${car+1}.`}`)},...x});
const bag=(t,a)=>gp(t,a);
add(
{id:'even-six',t:'It’s even. Is it a six?',q:'Someone rolls a die behind a screen and truthfully says “it’s even”. How likely is it to be a six?',g:['%'],act:'Roll behind the screen',unit:'rolls',n:['Six'],k:['clue','ways'],
 o:[['h','You hear',[['e','“it’s even”'],['3','“it’s more than 3”'],['4','“it’s more than 4”']],'e']],
 go(o,S){const ok=d=>o.h==='e'?d%2===0:d>+o.h;let d;do d=die();while(!ok(d));S&&S(gp('Still possible',rep(6,i=>di(i+1,'sm'+(ok(i+1)?'':' faint'))))+row(di(d,d===6?'hit':'')),d===6?'It was a six.':`It was a ${d}.`);return[+(d===6)]},odds:o=>[o.h==='4'?.5:1/3],
 w:'Some people stay at one in six, because the die didn’t change. The die didn’t, but what you know did.',
 s:'A clue is an eraser. Rub out 1, 3 and 5. Three faces are left, all as good as each other.',
 l:'Every later puzzle in this group is this one in disguise: rub out what the clue rules out, then look at what’s left.',
 f:'“More than 4” rubs out four faces. Now it’s 50-50.'},

{id:'red-heart',t:'It’s red. Is it a heart?',q:'A card is drawn from a full pack and you hear one true clue. Which clue tells you nothing about whether it’s a heart?',g:['c',['“It’s red”','“It’s a picture card”','“It’s not a spade”'],1],act:'Draw a card',unit:'draws',n:['Heart'],k:['clue'],
 o:[['h','You hear',[['r','“it’s red”'],['f','“it’s a picture card”'],['n','“it’s not a spade”']],'r']],
 go(o,S){let r,s;do{r=1+R(13);s=R(4)}while(!(o.h==='r'?s===1||s===2:o.h==='f'?r>10:s!==0));S&&S(row(ca(r,s,s===1?'hit':'')),s===1?'A heart.':'Not a heart.');return[+(s===1)]},odds:o=>[{r:.5,f:.25,n:1/3}[o.h]],
 w:'Every clue feels as if it should help a little. It’s news, after all.',
 s:'“Picture card” rubs out plenty of cards, but evenly from all four suits. What’s left has the same proportions as before.',
 l:'An impressive fact can be useless. Ask whether it would be more common if your idea were true. If not, it changes nothing.',
 f:'Switch between the clues and see where the line settles: 50%, 25%, 33%.'},

{id:'boxes',t:'Three boxes',q:'One box holds two gold coins, one holds two silver, one holds one of each. You draw a gold coin from a random box. How likely is the other coin in that box to be gold too?',g:['%'],unit:'games',n:['Same','Different'],rec:['When you bet same','When you bet different'],k:['ways','clue'],
 odds:()=>[2/3,1/3],go(){return[0,1].map(d=>{const x=['HH','HT','TT'][R(3)],s=R(2);return(x[s]===x[1-s])===!d?1:0})},
 async play(u){const b=mix(['HH','HT','TT']),sd=R(2),nm=c=>c==='H'?'gold':'silver',m=c=>`<i class="coin ${c==='T'?'s':''}"></i>`;
  const draw=(p,all)=>u.show('<div class="three">'+b.map((x,i)=>`<button class="box${i===p?' picked':''}" data-i="${i}" aria-label="Box ${i+1}${all?`: ${nm(x[0])} and ${nm(x[1])}`:''}"${p>=0?' disabled':''}><span class="slot">${all?m(x[i===p?sd:0])+m(x[i===p?1-sd:1]):i===p?m(x[sd])+'<i class="coin q">?</i>':''}</span><span class="crate">${i+1}</span></button>`).join('')+'</div>');
  draw(-1);u.say('Pick a box.');const p=await u.tap('.box');draw(p);const x=b[p];u.say(`You draw a ${nm(x[sd])} coin. Is the other one in that box the same?`);
  const c=await u.ask(['Same','Different']),w=+((x[0]===x[1])===!c);draw(p,1);u.end(c,w,`The other coin was ${nm(x[1-sd])}. ${w?'You win!':'You lose.'}`)},
 w:'You think: it’s the double gold box or the mixed one, so fifty-fifty. But those two boxes weren’t equally likely to show you gold.',
 s:'The double gold box had two ways to hand you a gold coin, the mixed box just one. Shorter still: two of the three boxes hold a matching pair, and you picked a box at random.',
 l:'When two stories both fit what you saw, prefer the one that would have shown it to you more often.',
 f:'Bet “same” every time, whichever metal you draw. You win two times in three.'},

{id:'at-least-one-girl',t:'Two children, at least one girl',q:'From all two-child families with at least one girl, we pick one at random. How likely is it that both children are girls?',g:['%'],act:'Pick a family',unit:'families',n:['Both girls'],k:['question','ways'],
 go(o,S){let a,b;do{a=R(2);b=R(2)}while(!a&&!b);S&&S(side(gp('Elder',ic('person',a?PNK:'var(--azure)','xl')),gp('Younger',ic('person',b?PNK:'var(--azure)','xl'))),a&&b?'Two girls.':'One girl, one boy.');return[+(a&&b)]},odds:()=>[1/3],
 w:'One child is a girl, the other is a coin flip: 50%. That would be right if we’d pointed at a particular child. We didn’t.',
 s:'Line up 100 two-child families: about 25 girl-girl, 25 girl-boy, 25 boy-girl, 25 boy-boy. Send home the boy-boy families. Of the 75 left, only 25 have two girls.',
 l:'“At least one of our tests failed” and “the first test failed” sound alike and mean very different things.',
 f:'The next two puzzles change one or two words in this one. Guess before you peek.'},

{id:'elder-girl',t:'Two children, the elder a girl',q:'We pick a random two-child family whose elder child is a girl. How likely is it that both are girls?',g:['%'],act:'Pick a family',unit:'families',n:['Both girls'],k:['question'],
 go(o,S){let a,b;do{a=R(2);b=R(2)}while(!a);S&&S(side(gp('Elder',ic('person',PNK,'xl')),gp('Younger',ic('person',b?PNK:'var(--azure)','xl'))),b?'Two girls.':'A girl, then a boy.');return[b]},odds:()=>[.5],
 w:'If you just learned that the last answer was 1 in 3, you may be tempted to repeat it.',
 s:'Same 100 families. “The elder is a girl” sends home 50 of them: boy-boy and boy-girl. Of the 50 left, half have a second girl.',
 l:'A clue about a particular person leaves everyone else untouched. A clue about “one of them” tangles the whole group together.',
 f:'Compare the two sorting rules. One sends home a quarter of families, the other a half.'},

{id:'tuesday-girl',t:'A girl born on a Tuesday',q:'From all two-child families with at least one girl born on a Tuesday, we pick one at random. How likely are two girls?',g:['%'],act:'Pick a family',unit:'families',n:['Both girls'],k:['question','ways'],
 go(o,S){let a,b,c,d;do{a=R(2);b=R(7);c=R(2);d=R(7)}while(!(a&&b===1)&&!(c&&d===1));const D=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];S&&S(side(gp('Elder',ic('person',a?PNK:'var(--azure)','xl',D[b])),gp('Younger',ic('person',c?PNK:'var(--azure)','xl',D[d]))),a&&c?'Two girls.':'One girl, one boy.');return[+(a&&c)]},odds:()=>[13/27],
 w:'What could Tuesday possibly have to do with it?',
 s:'It’s about who gets through the door. A family with two girls has two chances of a Tuesday girl, so more of them get in. The fussier the rule, the closer it comes to pointing at one particular child.',
 l:'How a group was selected can matter more than what you know about it. That goes for surveys, reviews and success stories.',
 f:'What if the rule were “a girl born on 3 March”? Then it’s all but 50%.'},

monty({id:'monty',t:'Monty Hall',q:'Three doors, one car, two goats. You pick a door. The host, who knows where the car is, opens another door to show a goat. If you switch to the last door, how likely are you to win?',k:['clue','good'],
 w:'Two doors are left, so it feels like 50-50, and switching feels like you’d kick yourself if you were wrong.',
 s:'Your first pick is wrong two times in three. When it is, the host has to dodge the car, so the door he leaves shut is the one hiding it. Switching wins whenever your first guess was wrong.',
 l:'When this ran in a magazine column in 1990, thousands of readers wrote in to insist the correct answer was wrong. You’re in good company.',
 f:'Set the doors to 100. The host opens 98 goats and leaves one door shut. Now does switching feel obvious?'},'3','knows'),

monty({id:'monty-100',t:'Monty with 100 doors',q:'100 doors, one car. You pick one. The host, who knows, opens 98 doors, all goats. If you switch to the one he left shut, how likely are you to win?',k:['clue'],
 w:'If you still feel some pull towards “two doors, 50-50”, that’s the old habit talking.',
 s:'You picked one door out of 100: almost surely a goat. Then someone who knows the answer walked past 98 doors and carefully skipped one. That skipped door is shouting.',
 l:'Extreme versions are a great thinking tool. If a puzzle feels muddy, make the numbers huge and look again.',
 f:'Slide back down to 10, 5, 4, 3 doors. The logic never changes, it just gets quieter.'},'100','knows'),

monty({id:'monty-forgets',t:'The forgetful host',q:'The same three doors, but the host has forgotten where the car is. He opens another door at random and it happens to be a goat. Now how likely is switching to win?',k:['clue','filter'],
 w:'You saw exactly the same thing: your door, a goat, one door left. How can the answer be different?',
 s:'The host who knew was forced to help you. This one was just lucky. And he’s more likely to be lucky when you’re already sitting on the car, which cancels out the advantage of switching.',
 l:'“He didn’t object” means a lot from someone who’d have noticed, and nothing from someone who wasn’t listening.',
 f:'Switch the host’s memory back on and off, and watch the lines jump.'},'3','forgets'),

{id:'three-prisoners',t:'The three prisoners',q:'One of three prisoners, picked at random, will go free. You’re one of them. You ask the guard to name one of the other two who’ll stay, and he says “B will stay”. What’s your chance of going free now?',g:['%'],act:'Ask the guard',unit:'rounds',n:['You','Unnamed'],k:['clue'],
 go(o,S){const f=R(3),s=f===0?1+R(2):3-f;S&&S(row(['You','B','C'].map((t,i)=>ic('person',i===f?GLD:'var(--faint)','xl'+(i===f?' hit':''),t))),`The guard names ${'?BC'[s]}. ${f===0?'You go free.':'The one he didn’t name goes free.'}`);return[+(f===0),+(f!==0)]},odds:()=>[1/3,2/3],
 w:'Two of you are left, so your chance seems to have risen from a third to a half.',
 s:'Before you asked, you already knew that at least one of the others would stay. The guard could always name somebody. He told you nothing about yourself, but plenty about the one he didn’t name.',
 l:'It’s Monty Hall in a different costume. You’re your first door, the guard is the host, and the unnamed prisoner is the door left shut.',
 f:'Would you swap places with the unnamed prisoner? You should. He goes free twice as often.'},

{id:'which-bag',t:'Which bag did this come from?',q:'One bag is 70% red balls, the other 30% red. You choose a bag blindly and draw three balls, putting each back. All three are red. How likely is it that you’re holding the mostly red bag?',g:['%'],act:'Draw from a bag',unit:'bags',n:['Mostly red bag'],k:['clue','ways'],
 o:[['n','Reds in a row you see',[['1','1'],['2','2'],['3','3'],['5','5']],'3']],
 go(o,S){let b;do b=R(2);while(!rep(+o.n,()=>B(b?.7:.3)).every(x=>x));S&&S(row(rep(+o.n,()=>ball(RED,'lg')))+row(rep(10,i=>ball(i<(b?7:3)?RED:'var(--white)','sm'))),`It was the mostly ${b?'red':'white'} bag.`);return[b]},odds:o=>[.7**o.n/(.7**o.n+.3**o.n)],
 w:'Most people say around 75 or 80%. We tend to move our beliefs in the right direction, but not far enough.',
 s:'Each red is over twice as easy to get from the red bag. Three in a row multiplies that: it would happen 34 times in 100 with the red bag, and under 3 times in 100 with the other.',
 l:'Small clues that agree add up fast, as long as they’re really separate clues. Three friends who read the same article are one clue.',
 f:'Even a single red takes you from 50% to 70%.'},

{id:'meet-a-child',t:'You meet one of the two children',q:'Your new neighbour has two children. You run into one of them at random, and she’s a girl. How likely are both to be girls?',g:['%'],act:'Meet a child',unit:'meetings',n:['Both girls'],k:['question','filter'],
 go(o,S){let c,i;do{c=[R(2),R(2)];i=R(2)}while(!c[i]);S&&S(side(gp('You met',ic('person',PNK,'xl')),gp('The other',ic('person',c[1-i]?PNK:'var(--azure)','xl'))),c[1-i]?'Two girls.':'The other is a boy.');return[c[1-i]]},odds:()=>[.5],
 w:'You now know that the family has at least one girl. Isn’t that the 1-in-3 puzzle again?',
 s:'Two-girl families show you a girl every time. Mixed families do it only half the time. That doubles the weight of the two-girl families, and brings it back to even.',
 l:'The very same fact, “there’s at least one girl”, gives 33% or 50% depending on how you came to know it. That’s this whole chapter in a sentence.',
 f:'Think of a third way to learn it, and ask who would have been filtered out.'},

{id:'rude-dates',t:'Why are good-looking dates so rude?',q:'In a town, looks and kindness are completely unrelated. You only date people whose looks and kindness add up to enough. Among the people you date, the good-looking ones will be…',g:['c',['less kind','equally kind','kinder'],0],act:'Survey the town',unit:'dates',n:['Good-looking','Plain'],k:['filter'],
 o:[['t','You date',[['1','anyone good enough overall'],['0','anyone at all']],'1']],
 go(o,S){const t=+o.t,d=hi=>{let l,k;do{l=(hi?.5:0)+U()/2;k=U()}while(l+k<=t);return+(k>.5)};
  if(S){const p=rep(110,()=>[U(),U()]);S(`<div class="paper"><svg viewBox="0 0 320 190" style="height:auto"><path d="M${t?'20 10V10L300 170H300V10Z':'20 10H300V170H20Z'}" fill="var(--panel)"/><path d="M20 10V170H300" fill="none" stroke="var(--soft)"/>${p.map(([l,k])=>`<circle cx="${20+280*l}" cy="${170-160*k}" r="4" fill="${l+k>t?'var(--c2)':'var(--faint)'}"/>`).join('')}<text x="300" y="186" text-anchor="end">better looking</text><text x="26" y="20">kinder</text></svg></div>`,'Blue dots are people you’d date. Compare the left and right halves.')}
  return[d(1),d(0)]},
 odds:o=>+o.t?[2/3,1]:[.5,.5],
 w:'Your experience is real: the lookers you date are ruder. So it seems to be a fact about good-looking people.',
 s:'It’s a fact about your door policy. Plain people only got in if they were very kind. Good-looking people got in even when they weren’t. You never meet the plain and rude.',
 l:'“Books that become films are better than the films.” Only great books and decent films reach you. It’s known as Berkson’s paradox, and it haunts studies done only on hospital patients.',
 f:'Date anyone at all and the pattern disappears.'},

{id:'lost-card',t:'A card is lost, unseen',q:'A card falls out of the pack and is lost. Nobody saw which. Does that change the chance that the top card is an ace?',g:['c',['Yes, it falls','Yes, it rises','No'],2],act:'Lose cards, draw one',unit:'draws',n:['With cards lost','Full pack'],k:['order','clue'],top:.25,
 o:[['l','Cards lost, unseen',[['1','1'],['26','26'],['51','51']],'1']],
 go(o,S){const d=mix(rep(52,i=>i)),t=d[+o.l],b=R(52);S&&S(side(gp(`After losing ${o.l}`,ca((t>>2)+1,t&3,t<4?'hit':'')),gp('From a full pack',ca((b>>2)+1,b&3,b<4?'hit':''))),t<4||b<4?'An ace!':'No ace.');return[+(t<4),+(b<4)]},odds:()=>[1/13,1/13],
 w:'If an ace went missing there’d be fewer left. That’s true, but it’s only one side of the story.',
 s:'A lost card nobody saw is no different from a card at the bottom of the pack. You never look at that one either.',
 l:'A missing piece of information changes nothing until you see it. Ignorance has no weight.',
 f:'Lose 51 cards. The one that’s left is still an ace 1 time in 13.'}
);
