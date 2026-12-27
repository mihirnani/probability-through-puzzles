theme('Several events','Both, either, at least one. Chances combine in ways that surprise almost everybody.');
const lights=(n,p)=>rep(n,()=>B(p));
add(

{id:'at-least-one',t:'At least one head in two',q:'You toss a coin twice. How likely is at least one head?',g:['%'],act:'Toss',unit:'tries',n:['At least one head'],k:['never'],
 o:[['n','Tosses',[['2','2'],['3','3'],['5','5'],['10','10']],'2']],
 go(o,S){const c=rep(+o.n,()=>R(2)),w=+c.some(x=>x);S&&S(row(c.map(x=>co(x?'H':'T',x?'hit':''))),w?'Yes, a head.':'No heads at all.');return[w]},odds:o=>[1-.5**o.n],
 w:'Half plus half makes a whole, so it can feel certain. But that counts the people who get two heads twice.',
 s:'Don’t chase all the ways to win. Ask how you could miss: only by getting tails and tails again, a quarter of the time. Everything else wins.',
 l:'“At least one” hides in many questions. At least one late train, one typo, one bug.',
 f:'Whenever you hear “at least one”, flip it round and ask for “none”. It turns a mess into one short chain.'},

{id:'six-in-four',t:'A six in four rolls',q:'You roll a die four times. How likely is at least one six?',g:['%'],act:'Roll',unit:'tries',n:['At least one six'],k:['never'],
 o:[['n','Rolls',[['1','1'],['4','4'],['6','6'],['12','12']],'4']],
 go(o,S){const d=rep(+o.n,die),w=+d.includes(6);S&&S(row(d.map(x=>di(x,x===6?'hit':''))),w?'There’s a six.':'No six.');return[w]},odds:o=>[1-(5/6)**o.n],
 w:'Four rolls at one in six looks like four sixths, or 67%. But by that sum, six rolls would guarantee a six, and you know they don’t.',
 s:'Count the unlucky instead. Of 100 players, about 83 miss the first roll. Then 69, 58, and finally 48 have missed them all. The other 52 won.',
 l:'A French gambler, the Chevalier de Méré, is said to have made steady money on this very bet in the 1600s. An edge of 2 points is plenty if you play all night.',
 f:'With 6 rolls you still miss about a third of the time.'},



{id:'socks',t:'Matching socks in the dark',q:'A drawer holds 10 black and 10 white socks, all loose. In the dark, how many must you grab to be certain of a matching pair?',g:['#',2,20,3,0,'socks'],act:'Grab socks',unit:'mornings',n:['Matching pair'],k:['ways'],
 o:[['n','Socks you grab',[['2','2'],['3','3']],'2']],
 go(o,S){const d=mix(rep(20,i=>i%2)).slice(0,+o.n),w=+(new Set(d).size<d.length);S&&S(row(d.map(x=>ic('sock',x?'var(--white)':'var(--black)','lg'))),w?'A matching pair.':'Odd socks.');return[w]},odds:o=>[+o.n>2?1:9/19],
 w:'Twenty socks in the dark sounds hopeless, so people say 11.',
 s:'There are only two colours. Grab three socks and two of them must share. The size of the drawer never comes into it.',
 l:'The same thought proves that two people in any big city have exactly the same number of hairs on their heads.',
 f:'Grab only 2 and you match a little under half the time, because the first sock has left its colour one short.'},


{id:'rainy-weekend',t:'50% rain Saturday, 50% Sunday',q:'There’s a 50% chance of rain on Saturday and 50% on Sunday, and the days don’t affect each other. How likely is rain at some point in the weekend?',g:['%'],act:'Live a weekend',unit:'weekends',n:['Some rain'],k:['never','link'],
 o:[['c','The two days are',[['i','unrelated'],['s','always the same'],['d','always opposite']],'i']],
 go(o,S){const a=R(2),b=o.c==='i'?R(2):o.c==='s'?a:1-a;S&&S(side(gp('Saturday',ic(a?'rain':'sun',a?'var(--azure)':GLD,'xl')),gp('Sunday',ic(b?'rain':'sun',b?'var(--azure)':GLD,'xl'))),a||b?'You got wet.':'A dry weekend!');return[+(a||b)]},odds:o=>[{i:.75,s:.5,d:1}[o.c]],
 w:'50 + 50 = 100, so it sounds certain. But that adds the doubly wet weekends in twice.',
 s:'Four equally likely weekends: wet-wet, wet-dry, dry-wet, dry-dry. Only one of them is dry.',
 l:'Real weather lingers, so a wet Saturday makes a wet Sunday more likely. That pulls the true answer below 75%.',
 f:'Change how the days are linked. The same two 50% forecasts can mean a 50%, 75% or 100% chance of rain.'},

{id:'backups',t:'Do backups really protect you?',q:'A pump fails 10% of the time, so you add an identical backup. But half of all failures come from power cuts that hit both. How often do both fail?',g:['%'],act:'Run a day',unit:'days',n:['Both fail'],k:['link','and'],
 o:[['c','Failures caused by shared power cuts',[['0','none'],['0.02','a fifth'],['0.05','half']],'0.05']],
 go(o,S){const c=+o.c,q=(.1-c)/(1-c),z=B(c),a=z||B(q),b=z||B(q);S&&S(side(gp('Main pump',ball(a?RED:GRN,'lg',a?'✕':'✓')),gp('Backup',ball(b?RED:GRN,'lg',b?'✕':'✓'))),z?'Power cut. Both down.':a&&b?'Both failed by bad luck.':a||b?'One failed, the other coped.':'Both running.');return[+(a&&b)]},odds:o=>{const c=+o.c,q=(.1-c)/(1-c);return[c+(1-c)*q*q]},
 w:'One in ten, twice, is one in a hundred. That sum quietly assumes the two pumps have nothing in common.',
 s:'A second umbrella is no help if both are in the car you left at home. A backup only protects you from troubles it doesn’t share. Out of 100 days, about 5 bring a power cut that stops both pumps. Two separate breakdowns on the same day add hardly anything.',
 l:'Spare generators in the same flooded basement, two copies of a file on the same laptop, investments that all fall together.',
 f:'Remove the shared power cuts and the risk drops from about 5% to 1%. The best upgrade isn’t a third pump, it’s a separate power supply.'},

{id:'chain-of-steps',t:'Twenty steps, each 99% safe',q:'A process has 20 steps. Each goes right 99% of the time. How often does the whole thing go right?',g:['%'],act:'Run it',unit:'runs',n:['No mistakes'],k:['and'],
 o:[['n','Steps',[['20','20'],['100','100'],['300','300']],'20'],['p','Each step works',[['0.99','99%'],['0.999','99.9%']],'0.99']],
 go(o,S){const l=rep(+o.n,()=>B(+o.p)),w=+l.every(x=>x);S&&S(dots(+o.n,i=>l[i]?'ok':'bad'),w?'Perfect run.':`${plural(+o.n-sum(l),'step')} went wrong.`);return[w]},odds:o=>[o.p**o.n],
 w:'99% sounds like “always”, and twenty times “always” should still be “always”.',
 s:'Each step lets 1 run in 100 slip away. Twenty steps give failure twenty separate chances to find you. That costs about 18 runs in 100. It isn’t quite 20, because a run that has already gone wrong can’t be spoiled again.',
 l:'Hospitals and airlines use checklists for this reason: when there are many steps, “very careful” isn’t careful enough.',
 f:'With 100 steps, most runs contain a mistake. Now make each step 99.9% safe and see how much that buys.'},

{id:'linda',t:'Is more detail more likely?',q:'Meera is outspoken and marched for women’s rights as a student. Which is more likely today?',g:['c',['She works in a bank','She works in a bank and is active in women’s rights','Equally likely'],0],act:'Meet someone like Meera',unit:'people',n:['Bank','Bank and activist'],k:['and'],
 go(o,S){const b=B(.05),a=B(.6);S&&S(row(ic('person',b?GLD:'var(--obj)','xl'))+row(chip(b?'works in a bank':'works elsewhere',b?'hit':''),chip(a?'activist':'not an activist')),b&&a?'Both at once.':b?'A bank worker, but not an activist.':'Not a bank worker.');return[b,+(b&&a)]},odds:()=>[.05,.03],
 w:'The second description fits her better, and a good story feels more likely than a thin one. In Tversky and Kahneman’s famous 1983 version, about a woman called Linda, 85% of people picked the detailed option.',
 s:'Put everyone who works in a bank in a room. Now ask the activists to stand. They’re all still in the room, so there can’t be more of them.',
 l:'Vivid predictions are the ones to doubt: “prices will fall because of a drought and then a strike” must be less likely than “prices will fall”.',
 f:'Would you have answered differently if asked “of 100 people like Meera, how many…”? Most people do better that way.'},

{id:'one-in-a-million',t:'One in a million, in a big city',q:'Something has a one in a million chance of happening to you today. In a city of a million people, how likely is it to happen to somebody today?',g:['%'],act:'Live one day',unit:'days',n:['Happens to someone'],k:['many','never'],
 o:[['n','People',[['100000','100,000'],['1000000','1 million'],['5000000','5 million']],'1000000']],
 go(o,S){const h=hits(+o.n,1e-6);S&&S(row(h?rep(Math.min(h,12),()=>ic('person',GLD,'lg hit')):ic('person','var(--faint)','lg')),h?`It happened to ${h===1?'one person':h+' people'} today.`:'Nobody today.');return[+(h>0)]},odds:o=>[1-(1-1e-6)**o.n],
 w:'One in a million is shorthand for “never”. For you, today, it nearly is.',
 s:'You hold one ticket and the city holds a million. The papers don’t report the 999,999 people it didn’t happen to. On average it happens to one person a day. But some days it happens to two or three, so other days must have nobody: about 37 days in 100.',
 l:'Somebody wins the lottery, dreams of a friend who then calls, meets a neighbour abroad. Amazing for them, routine for the world.',
 f:'With 5 million people it happens almost every day.'},

{id:'drawing-straws',t:'Drawing straws: first or last?',q:'Five friends draw straws. One is short. Should you draw first or last to avoid it?',g:['c',['First','Last','Doesn’t matter'],2],act:'Draw straws',unit:'rounds',n:['First gets it','Last gets it'],k:['order'],
 o:[['n','Friends',[['3','3'],['5','5'],['10','10']],'5']],
 go(o,S){const n=+o.n,h=mix(rep(n,i=>+(i===0))),i=h.indexOf(1);S&&S(`<div class="straws">${h.map((x,j)=>`<i class="tk ${x?'short':''}"><small>${j+1}</small></i>`).join('')}</div>`,`Person ${i+1} drew the short straw.`);return[+(i===0),+(i===n-1)]},odds:o=>[1/o.n,1/o.n],
 w:'Going first seems risky with all the straws still there. Going last seems risky if it comes down to you.',
 s:'Suppose everyone draws but nobody looks until the end. Now the order plainly can’t matter, and looking earlier doesn’t move any straws.',
 l:'The same goes for scratch cards from a fresh roll, or picking the first or last envelope.',
 f:'What if people announce as they go? Your chance changes as news arrives, but before anyone draws, every place in the queue is worth the same.'},

{id:'underdog',t:'The underdog: one game or best of three?',q:'You win 40% of games against a stronger friend. To have the best chance of winning the match, what do you ask for?',g:['c',['One game','Best of three','Makes no difference'],0],act:'Play both',unit:'matches',n:['One game','Longer match'],k:['small','dilute'],
 o:[['n','Longer match',[['3','best of 3'],['7','best of 7'],['25','best of 25']],'3']],
 go(o,S){const a=B(.4),n=+o.n,need=(n+1)/2,g=[];let w=0,l=0;while(w<need&&l<need){const x=B(.4);x?w++:l++;if(S)g.push(ball(x?GLD:'var(--faint)','sm',x?'W':'L'))}const b=+(w===need);S&&S(side(gp('One game',ball(a?GLD:'var(--faint)','',a?'W':'L')),gp('Longer match',g)),`One game: ${a?'won':'lost'}. Longer match: ${b?'won':'lost'}.`);return[a,b]},
 odds:o=>[.4,binSum(+o.n,.4,k=>k>+o.n/2)],
 w:'More games feels like more chances to win.',
 s:'More games also means more chances for skill to show. Luck is the underdog’s friend, and a long match drowns it out. Your 40% for one game drops to about 35% for best of three.',
 l:'Cup upsets happen in single matches, and league champions are rarely flukes. If you’re the favourite, ask for the long version.',
 f:'In a best of 25, your 40% shrinks to about 15%.'}
);
