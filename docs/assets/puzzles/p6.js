theme('False alarms','A good alarm can be wrong most of the time. It depends on how rare the thing is.');
const alarm=(x,r,a,rs,as,yes,no)=>({g:['%'],k:['rare'],n:[yes],
 o:[['r','How common it is',rs,r],['a','The test is right',as,a]],
 odds:o=>{const g=o.a/o.r,j=(1-o.a)*(1-1/o.r);return[g/(g+j)]},
 go(o,S,l){let s=0;for(;;){const t=U()<1/o.r;if((U()<+o.a)===t){S&&S(row(ic('person',t?RED:'var(--obj)','xl hit',t?yes:no)),`After ${plural(s,'clear result')}, a positive. ${t?`It’s real: ${yes.toLowerCase()}.`:`A false alarm: ${no}.`}`);return[+t]}s++;if(l)l.voids++}},
 voids:(o,v)=>`${v} negative results were passed over to find these positives.`,...x});
const ONEIN=[['2','1 in 2'],['10','1 in 10'],['100','1 in 100'],['1000','1 in 1,000']],ACC=[['0.9','90% of the time'],['0.99','99% of the time'],['0.999','99.9% of the time']];
add(

alarm({id:'rare-illness',t:'Positive test, rare illness',q:'An illness affects 1 person in 1,000. A test for it is right 99% of the time, for the ill and the healthy. You’re picked at random, and test positive. How likely are you to be ill?',act:'Test until a positive',unit:'positives',
 w:'99% right sounds like 99% ill. In several studies, many doctors have made the same slip.',
 s:'Fill a hall with 100,000 people. 100 are ill, and 99 of them test positive. But of the 99,900 healthy people, about 999 test positive too. You’re standing in that crowd of 1,098, and only 99 of them are ill.',
 l:'That’s why a positive screening result usually leads to a second test, not straight to treatment. If you have symptoms, you’re not a random person, and the odds are different.',
 f:'Raise it to 1 in 10. The test hasn’t improved, but its verdict means much more.'},'1000','0.99',ONEIN,ACC,'Ill','healthy'),

{id:'second-positive',t:'A second positive test',q:'An illness affects 1 person in 1,000, and a test for it is right 99% of the time. You test positive twice, and the two tests make their mistakes independently. How likely are you to be ill now?',g:['%'],act:'Test twice',unit:'double positives',n:['Ill'],k:['rare','link'],
 o:[['c','The second test',[['i','makes its own mistakes'],['s','repeats the first one’s mistakes']],'i']],
 go(o,S,l){for(;;){const t=U()<.001,a=B(.99),b=o.c==='i'?B(.99):a;if(t?a&&b:!a&&!b){S&&S(row(chip('+','hit'),chip('+','hit'),ic('person',t?RED:'var(--obj)','xl')),t?'Really ill.':'Healthy. Two false alarms.');return[+t]}if(l)l.voids++}},cap:1,
 voids:(o,v)=>`${v} other people were tested to find these.`,
 odds:o=>{const e=o.c==='i'?.01**2:.01,h=o.c==='i'?.99**2:.99;return[.001*h/(.001*h+.999*e)]},
 w:'If one positive meant only 9%, two might seem to give 18%.',
 s:'The first positive moved you out of the general crowd and into a small one, where 9 in 100 are ill. The second test starts from there, and in that crowd illness isn’t rare any more. About 98 of the 99 ill people test positive again, but only about 10 of the 999 healthy ones. That’s 98 out of 108, or 91%.',
 l:'This is how evidence should work: the answer to one question becomes the starting point for the next.',
 f:'Now let the second test repeat the first one’s mistakes. It adds nothing at all. A second opinion is only worth having if it’s really a second one.'},

{id:'spam-filter',t:'The spam filter',q:'40% of your mail is spam. The word “prize” is in 20% of spam but only 1% of real mail. A message says “prize”. How likely is it to be spam?',g:['%'],act:'Next “prize” message',unit:'messages',n:['Spam'],k:['rare','clue'],
 o:[['s','Share of mail that’s spam',[['0.05','5%'],['0.4','40%'],['0.8','80%']],'0.4']],
 go(o,S,l){for(;;){const s=B(+o.s);if(U()<(s?.2:.01)){S&&S(row(chip('✉ …you’ve won a <b>prize</b>…',s?'hit':'')),s?'Spam.':'A real one. You did win the raffle.');return[s]}if(l)l.voids++}},voids:(o,v)=>`${v} messages without the word were skipped.`,
 odds:o=>[.2*o.s/(.2*o.s+.01*(1-o.s))],
 w:'“Only 20% of spam says prize” sounds like a weak clue.',
 s:'What matters isn’t how common the word is in spam, but how much more common than in real mail. Twenty times more is a loud signal. In 1,000 messages, 80 of the 400 spam ones say “prize”, and only 6 of the 600 real ones do. That’s 80 out of 86.',
 l:'Early spam filters worked exactly this way, adding up thousands of small word clues.',
 f:'If hardly any of your mail is spam, the same word is only a coin flip.'},

{id:'taxi-witness',t:'The taxi witness',q:'85% of a city’s taxis are green, 15% blue. A taxi hits a car at night. A witness says it was blue, and witnesses get the colour right 80% of the time. How likely is it that the taxi was blue?',g:['%'],act:'Hear a witness',unit:'“blue” reports',n:['Really blue'],k:['rare'],
 o:[['b','Blue taxis',[['0.15','15%'],['0.5','50%'],['0.85','85%']],'0.15']],
 go(o,S){for(;;){const b=B(+o.b),r=B(.8);if((b&&r)||(!b&&!r)){S&&S(row(ic('taxi',b?'var(--azure)':GRN,'xl')),b?'It was blue.':'It was green. The witness was mistaken.');return[b]}}},odds:o=>[.8*o.b/(.8*o.b+.2*(1-o.b))],
 w:'We trust the witness, 80%, and forget about the taxis on the road. Tversky and Kahneman made this puzzle famous.',
 s:'Take 100 taxis at night. The witness calls 12 of the 15 blue ones blue. But he also calls 17 of the 85 green ones blue. Most “blue” reports come from green taxis. 12 right out of 29 is 41%.',
 l:'If you spot a rare bird, a common bird in odd light is the better bet.',
 f:'With equal numbers of taxis, the witness is worth exactly his 80%.'},

{id:'dna-match',t:'A DNA match in a big database',q:'A crime-scene sample would match an innocent person 1 time in 100,000. Police search a database of 500,000 people that includes the culprit, and pull out one match at random. How likely is it to be the culprit?',g:['%'],act:'Search the database',unit:'searches',n:['The culprit'],k:['many','rare'],
 o:[['n','People searched',[['10','10 suspects'],['100000','100,000'],['500000','500,000'],['5000000','5 million']],'500000']],
 go(o,S){const f=hits(+o.n-1,1e-5),c=+(R(f+1)===0);S&&S(row(ic('person',RED,'xl'+(c?' hit':''),'culprit'),rep(Math.min(f,20),i=>ic('person','var(--obj)',(!c&&!i?'hit ':'')+'lg'))),`${f?f+1+' matches':'1 match'}. You pulled out ${c?'the culprit':'an innocent person'}.`);return[c]},
 odds:o=>[(1-(1-1e-5)**o.n)/(o.n*1e-5)],
 w:'“One in 100,000” sounds like near-certain guilt.',
 s:'Ask 500,000 people a question that one in 100,000 answers yes by luck, and about five innocent people say yes. The culprit is one face in a line-up of six. Sometimes fewer than five innocent people match, and that lifts the culprit’s share from one in six to about one in five.',
 l:'The confusion has a name, the prosecutor’s fallacy: “unlikely to match if innocent” isn’t the same as “unlikely to be innocent if matched”.',
 f:'Search just 10 people who had other reasons to be suspected. Now a match is damning.'},

{id:'safe-negative',t:'How safe is a negative?',q:'In an outbreak, 30% of people with your symptoms have the bug. The test catches 80% of cases, and clears 95% of healthy people. You test negative. How likely are you to be clear?',g:['%'],act:'Test until a negative',unit:'negatives',n:['Truly clear'],k:['rare'],
 o:[['p','People like you who have it',[['0.01','1%'],['0.3','30%'],['0.7','70%']],'0.3']],
 go(o,S,l){for(;;){const s=B(+o.p),pos=B(s?.8:.05);if(!pos){S&&S(row(ic('person',s?RED:'var(--obj)','xl')),s?'Negative, but infected. The test missed it.':'Negative, and truly clear.');return[1-s]}if(l)l.voids++}},voids:(o,v)=>`${v} positive results were set aside.`,
 odds:o=>[(1-o.p)*.95/((1-o.p)*.95+o.p*.2)],
 w:'It’s easy to answer 80% or 95%, straight from the leaflet. Neither one answers your question.',
 s:'Of 100 people like you, 30 have it and 6 of them slip through. 70 are clear, and about 66 test negative. So of 72 negatives, 6 are wrong. The other 66 are right: 92%.',
 l:'A negative test lowers your risk from 30% to 8%. That’s a big drop, but not to zero.',
 f:'If 70% of people like you have it, a negative is hardly better than one in three wrong.'},

{id:'smoke-alarm',t:'The smoke alarm',q:'There’s a real fire on 1 evening in 10,000, and your alarm nearly always catches it. Burnt toast sets it off on 1 evening in 200. It’s ringing. How likely is a fire?',g:['%'],act:'Wait for the alarm',unit:'alarms',cap:1,n:['Real fire'],k:['rare','good'],top:.2,
 go(o,S,l){for(;;){const f=U()<1e-4;if(f?U()<.99:U()<.005){S&&S(row(ic(f?'flame':'toast',f?'var(--coral)':'#c99a63','xl')),f?'A real fire!':'Toast.');return[+f]}if(l)l.voids++}},voids:(o,v)=>`${v} quiet evenings went by.`,
 odds:()=>[1e-4*.99/(1e-4*.99+.9999*.005)],
 w:'It’s an alarm. Alarms mean danger.',
 s:'In 10,000 evenings there’s one fire and about 50 rounds of burnt toast. So about 1 ring in 50 is a real fire.',
 l:'So should you ignore it? No. Checking takes a minute, and missing a fire could cost everything. How likely something is, and how much it matters, are two separate questions.',
 f:'Would you want a quieter alarm that also missed one fire in ten? Most people, on reflection, wouldn’t.'},


{id:'seatbelts',t:'“Most crash victims wore seatbelts”',q:'In an imaginary town, 95% of people wear seatbelts, and a belt halves your risk of dying in a crash. What share of the people who die were wearing one?',g:['%'],act:'Next fatal crash',unit:'deaths',n:['Was belted'],k:['rare','filter'],
 o:[['w','People who belt up',[['0.5','50%'],['0.8','80%'],['0.95','95%'],['1','everyone']],'0.95']],
 go(o,S,l){for(;;){const w=B(+o.w);if(U()<(w?.1:.2)){S&&S(row(ic('person',w?'var(--azure)':'var(--obj)','xl')),w?'Was wearing a belt.':'Was not wearing a belt.');return[w]}if(l)l.voids++}},voids:(o,v)=>`${v} people survived their crashes.`,
 odds:o=>[.5*o.w/(.5*o.w+1-o.w)],
 w:'“90% of victims wore seatbelts” sounds like proof that belts are dangerous.',
 s:'If everyone wore one, every victim would be belted. That wouldn’t make belts deadly, it would make them popular. Take 100 drivers, 95 belted and 5 not. The 5 run double the risk, so they count for 10. That makes 95 out of 105, or 90%.',
 l:'You’ll see this with vaccines, helmets and safe drivers. Don’t ask what share of victims did it. Ask how often it goes wrong for those who do and those who don’t.',
 f:'Slide the share of belt-wearers up. The belt works exactly as well throughout, while the headline gets scarier.'}
);
