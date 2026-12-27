theme('Mind-benders','Even experts blinked at these. Bring everything you’ve picked up.');
const A9={A:[2,2,4,4,9,9],B:[1,1,6,6,8,8],C:[3,3,5,5,7,7]},BY={A:'C',B:'A',C:'B'},nd=(v,x='')=>`<i class="tk die ${x}"><b>${v}</b></i>`;
const KS={s:[81/87,234/270],l:[192/263,55/80]};
const parr=(g,m)=>g==='A'||(g==='M'&&m)?()=>.495:c=>c%3===0?.095:.745;
add(
{id:'hundred-prisoners',t:'The 100 prisoners',q:'100 prisoners, 100 boxes, each hiding one prisoner’s number. One by one, each may open 50 boxes to find their own. If all succeed, all go free. If one fails, all lose. They can plan beforehand. With the best plan, how likely are they to go free?',g:['%'],act:'Send them in',unit:'attempts',cap:1,n:['All go free'],k:['link','and'],
 o:[['p','The plan',[['l','follow the numbers'],['r','open boxes at random']],'l'],['n','Prisoners',[['10','10'],['100','100']],'100']],
 go(o,S){const n=+o.n;if(o.p==='r'){let w=1,i=0,c=0;for(;i<n;i++){if(R(n)<n/2)c++;else{w=0;if(!S)break}}S&&S(dots(n,j=>j<c?'ok':'bad',n>10?20:10),w?'Every one of them found it!':`${c} found their number, ${n-c} didn’t.`);return[w]}
  const b=mix(rep(n,i=>i)),t=Array(n).fill(-1);let m=0,mi=0,k=0;for(let i=0;i<n;i++)if(t[i]<0){let j=i,c=0;while(t[j]<0){t[j]=k;j=b[j];c++}if(c>m){m=c;mi=k}k++}
  S&&S(dots(n,i=>t[i]===mi?(m>n/2?'bad':'gold'):'ok',n>10?20:10),m>n/2?`The longest loop is ${m} boxes. Everyone on it fails.`:`The longest loop is ${m} boxes. Everyone goes free!`);return[+(m<=n/2)]},
 odds:o=>{const n=+o.n;if(o.p==='r')return[.5**n];let t=0;for(let k=n/2+1;k<=n;k++)t+=1/k;return[1-t]},
 w:'Each has a 50% chance, so a hundred in a row is a decimal point followed by thirty zeros. No plan could fix that, could it?',
 s:'The plan: open the box with your own number, then the box whose number you find inside, and so on. You’re walking round a loop that must lead back to you. If no loop is longer than 50, everyone succeeds together. If one is, more than half of them fail together.',
 l:'They can’t improve anyone’s own chance, which stays at 50%. They tie their luck together, so the failures all fall on the same days. Usually linked risks are bad news. Here they save everybody.',
 f:'Switch the plan to random with 10 prisoners and see how hopeless it is.'},

{id:'simpsons-paradox',t:'Simpson’s paradox',q:'In a real 1986 study of kidney stone treatments, A worked better than B on small stones, and better on large stones too. Which worked better for all patients taken together?',g:['c',['Treatment A','Treatment B','It must be a tie'],1],act:'Treat one patient each',unit:'patients each',n:['A','B'],k:['mix','question'],
 o:[['g','Look at',[['a','all patients'],['s','small stones only'],['l','large stones only']],'a'],['h','Patients were sent to',[['d','A mostly for hard cases (the real study)'],['c','A or B by coin flip']],'d']],
 go(o,S){const r=[0,1].map(t=>{const sm=o.g==='s'||(o.g==='a'&&U()<(o.h==='d'?[87,270][t]/350:357/700));return[sm,B(KS[sm?'s':'l'][t])]});S&&S(side(r.map(([sm,ok],t)=>gp('Treatment '+'AB'[t],ic('person',ok?GRN:RED,'xl',sm?'small stone':'large stone'),chip(ok?'worked':'didn’t work')))),'Notice who gets sent to A.');return r.map(x=>x[1])},
 odds:o=>o.g!=='a'?KS[o.g]:[0,1].map(t=>{const p=o.h==='d'?[87,270][t]/350:357/700;return p*KS.s[t]+(1-p)*KS.l[t]}),
 w:'If A wins in every group, it must win overall. That seems like plain arithmetic.',
 s:'Doctors sent most of the hard cases to A. It’s like two pupils, one sitting the hard exam and the other the easy one, and comparing only their average marks.',
 l:'The best hospital can have the worst death rate because it takes the sickest patients. Always ask who was in each group.',
 f:'Send patients by coin flip instead. Both treatments now get the same mix, and A wins overall as it should. That’s the whole point of randomised trials.'},

{id:'no-best-die',t:'Dice with no best die',q:'Three odd dice. A beats B more often than not, and B beats C more often than not. What happens when A meets C?',g:['c',['A usually wins','C usually wins','It’s even'],1],unit:'rolls',n:['You','House'],k:['second','question'],
 o:[['d','Your die in the simulator',[['A','A (house takes C)'],['B','B (house takes A)'],['C','C (house takes B)']],'A']],
 go(o){const x=A9[o.d][R(6)],y=A9[BY[o.d]][R(6)];return[+(x>y),+(y>x)]},odds:o=>{let w=0;for(const x of A9[o.d])for(const y of A9[BY[o.d]])w+=x>y;return[w/36,1-w/36]},
 async play(u){u.show(Object.entries(A9).map(([k,f],i)=>`<button class="pickrow" data-i="${i}" aria-label="Die ${k}: ${f.join(', ')}"><b>${k}</b>${f.map(v=>nd(v,'sm')).join('')}</button>`).join(''));u.say('Pick a die. The house picks after you. High roll wins.');
  const me='ABC'[await u.tap('.pickrow')],ho=BY[me],x=A9[me][R(6)],y=A9[ho][R(6)];u.show(side(gp('You: '+me,nd(x,x>y?'hit':'')),gp('House: '+ho,nd(y,y>x?'hit':''))));u.end(null,[+(x>y),+(y>x)],x>y?'You win this one.':'The house wins.')},
 w:'If A beats B and B beats C, then A must beat C. That works for height, weight and speed. It doesn’t work for “usually beats”.',
 s:'Think of rock, paper, scissors. Each die wins in its own way: one with a few huge numbers, another by being steadily decent. Being better than isn’t a ladder here, it’s a circle.',
 l:'Sports teams with clashing styles, or votes where A beats B, B beats C and C beats A.',
 f:'Which die would you choose if the house had to pick first?'},

{id:'st-petersburg',t:'The St Petersburg game',q:'A pot starts at 2. Each time a coin lands heads it doubles, and the first tails ends the game and pays you the pot. What would you pay to play once?',g:['#',1,100,null,0,''],note:'There’s no right answer, and that’s the puzzle. On paper the average prize is infinite, yet hardly anyone would pay 25.',act:'Play once',unit:'games',n:['Average prize'],k:['average','ruin'],mean:[0,40],
 o:[['c','The most the house can pay',[['10','1,024'],['20','about a million'],['0','no limit at all']],'0']],
 go(o,S){let k=1;const h=['T'];while(R(2)){k++;if(S)h.unshift('H')}const v=2**(+o.c?Math.min(k,+o.c):k);S&&S(row(h.map(c=>co(c)))+big(num(v),'prize'),v>16?'A big one!':'Pays '+v+'.');return[v]},odds:o=>[+o.c?+o.c+1:null],
 w:'The average is infinite, so you should pay any price. Your gut says that’s ridiculous, and your gut is right.',
 s:'Half the time you get 2. Three times in four you get 4 or less. The infinite average comes entirely from prizes so rare and so large that nobody could ever pay them.',
 l:'Daniel Bernoulli puzzled over it in 1738 and concluded that a coin is worth less the more you already have. That idea is still used to think about risk.',
 f:'Watch the line with no limit. It never settles: it drifts, then leaps. The law of large numbers needs an average to settle on. Now cap the house at 1,024.'},

{id:'two-envelopes',t:'Two envelopes',q:'Two envelopes hold money, one twice as much as the other. You take one. The other holds either half or double, so swapping seems to gain 25% on average. Should you swap?',g:['c',['Yes, swap','No, keep it','Makes no difference'],2],unit:'games',n:['Keep','Swap','Swap if low'],rec:['Kept','Swapped'],k:['order','question'],mean:[0,200],
 o:[['t','“Swap if low” means below',[['50','50'],['100','100'],['150','150']],'100']],
 go(o){const x=10+R(91),b=R(2),m=b?2*x:x,y=b?x:2*x;return[m,y,m<+o.t?y:m]},
 odds:o=>{let a=0,c=0;for(let x=10;x<=100;x++){a+=1.5*x;c+=((x<+o.t?2*x:x)+(2*x<+o.t?x:2*x))/2}return[a/91,a/91,c/91]},
 async play(u){const x=10+R(91),b=R(2),m=b?2*x:x,y=b?x:2*x;u.show(row(chip('✉','env'),chip('✉','env')));u.say('Pick an envelope.');await u.ask(['Left','Right']);u.show(row(chip(m,'env hit'),chip('✉','env')));u.say(`Yours holds ${m}. Keep it or swap?`);const c=await u.ask(['Keep','Swap']);u.show(row(chip(m,'env'+(c?'':' hit')),chip(y,'env'+(c?' hit':''))));u.end(c,c?y:m,(c?y>m:m>y)?'You ended up with the bigger one.':'The other one was bigger.')},
 w:'Half or double looks like a bargain: lose 50 or gain 100. But the same argument would tell you to swap back straight afterwards, and that can’t be right.',
 s:'Give the other envelope to a friend. She can do the same sum, so you both expect to gain 25% by swapping. But swapping adds no money: whatever you gain, she loses. So the sum must be wrong. If the envelopes hold 40 and 80, you either gain 40 or lose 40, with the same chance. “Double” happens only when you hold the 40, and “half” only when you hold the 80.',
 l:'When an argument proves something silly, don’t accept the silliness. Hunt for the step that cheated.',
 f:'If you see the amount and know the range, you can do better. Here a small amount is probably the smaller envelope. Try “swap if low”.'},

{id:'losing-games-win',t:'Two losing games that win',q:'Game A slowly loses you money. Game B slowly loses you money too. What if you choose between them at random each time?',g:['c',['You lose faster','You lose at a similar rate','You win'],2],act:'Play 200 rounds of each',cap:1,unit:'sessions',n:['Only A','Only B','Mixed'],k:['mix','link'],mean:[-8,12],
 go(o,S){const l=['A','B','M'].map(g=>{let c=0;const h=[0];for(let i=0;i<200;i++){const p=g==='A'||(g==='M'&&R(2))?.495:((c%3)+3)%3===0?.095:.745;c+=U()<p?1:-1;if(S)h.push(c)}return[c,h]});S&&S(side(l.map(([c],i)=>gp(['Only A','Only B','Mixed'][i],big((c>0?'+':c<0?'−':'')+Math.abs(c))))),'One session of 200 rounds is mostly noise. Test it many times.');return l.map(x=>x[0])},
 odds:()=>['A','B','M'].map(g=>{let q=[1,0,0],e=0;const p=s=>{const b=s===0?.095:.745;return g==='A'?.495:g==='B'?b:(.495+b)/2};for(let i=0;i<200;i++){const z=[0,0,0];for(let s=0;s<3;s++){e+=q[s]*(2*p(s)-1);z[(s+1)%3]+=q[s]*p(s);z[(s+2)%3]+=q[s]*(1-p(s))}q=z}return e}),
 w:'Mixing two bad things should give you something bad.',
 s:'Game B has a trap: it’s terrible whenever your money is a multiple of 3 and good otherwise. Played alone, it keeps leading you back into the trap. Game A’s random nudges knock you out of it, so you meet B mostly on its good days.',
 l:'It’s called Parrondo’s paradox. The games aren’t independent: what one does changes how good the other is. Don’t try it in a casino, where the games have no such link.',
 f:'What if you remove the link? Then two losing games always make a losing mix.'},

{id:'lost-boarding-pass',t:'The lost boarding pass',q:'100 passengers board a full plane in turn. The first has lost their pass and sits anywhere at random. Everyone else takes their own seat, or a random free one if it’s taken. How likely is the last passenger to get their own seat?',g:['%'],act:'Board the plane',unit:'flights',n:['Last gets own seat'],k:['order'],
 o:[['n','Seats',[['3','3'],['10','10'],['100','100']],'100']],
 go(o,S){const n=+o.n,seat=[];let bump=0,s=R(n);seat[0]=s;/* whoever is bumped picks among seat 1 and the seats of those still to board */
  while(s!==0&&s!==n-1){bump=s;const f=[0];const j=R(n-bump);s=j===0?0:bump+j;seat[bump]=s}
  const last=s===n-1&&n>1?0:n-1;if(S){const own=Array(n).fill('ok');seat.forEach((x,i)=>{own[x]=x===i?'ok':'bad'});if(last===0)own[0]='bad';if(last===n-1)own[n-1]='gold';S(dots(n,i=>own[i],n>10?20:10),last===n-1?'The last passenger gets their own seat.':'The last passenger ends up in seat 1.')}return[+(last===n-1)]},odds:()=>[.5],
 w:'100 passengers of chaos. By the end surely everything is scrambled, and the last seat could be any of them.',
 s:'Only two seats can ever be left for the last passenger: their own, or the first passenger’s. Any other seat would have been taken by its owner by now. And at every random choice along the way, those two were equally likely to be picked.',
 l:'You don’t always need to follow the whole mess. Ask what can possibly be true at the end.',
 f:'Try 3 seats, then 100. The answer doesn’t move at all.'},

{id:'sleeping-beauty',t:'Sleeping Beauty',q:'She sleeps while a fair coin is flipped. Heads: she’s woken once. Tails: she’s woken twice, with no memory of the first time. She wakes. How likely is it, for her, that the coin landed heads?',g:['c',['1 in 2','1 in 3'],null],note:'There’s no agreed answer. Philosophers and mathematicians still argue about this one, and both camps have good reasons.',act:'Run the experiment',unit:'rounds',n:['Per coin flip','Per waking'],k:['question'],
 go(o,S){const h=R(2);this.buf??=[];let w;if(S){const x=w=h?[1]:[0,0];S(row(co(h?'H':'T'))+row(x.map((_,i)=>ic('bed','var(--obj)','xl',i?'wakes again':'wakes'))),h?'Heads. One waking.':'Tails. Two wakings, and she can’t tell them apart.')}else{if(!this.buf.length)this.buf=R(2)?[1]:[0,0];w=this.buf.pop()}return[h,w]},odds:()=>[1/2,1/3],
 w:'It feels as though there must be one correct number. The trouble is hiding in the question: how likely, counted over what?',
 s:'The case for 1 in 2: the coin was fair, and she knew she’d be woken either way, so she has learned nothing. The case for 1 in 3: repeat it 100 times and there are about 150 wakings, and only 50 of them follow heads. Bet on every waking and you should bet on tails.',
 l:'Two people can agree on every fact and still give different odds, because they’re counting different things.',
 f:'Both lines in the simulator are right. One counts coin flips, the other counts wakings. Which one would you want to be right about?'}
);
