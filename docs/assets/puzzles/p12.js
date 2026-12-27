/* Twelve everyday puzzles, added when the dice and cards were thinned out. order.js decides where each one goes. */
theme('Everyday','Placed by order.js.');
/* the exact chance that a poll of n, from N people of whom K agree, passes the test f */
const pollOdds=(N,K,n,f)=>{let l=0,t=0,g=0;const L=[0];for(let k=0;k<n;k++){l+=Math.log((K-k)/(k+1)*(n-k)/(N-K-n+k+1));L.push(l)}const m=Math.max(...L);L.forEach((v,k)=>{const w=Math.exp(v-m);t+=w;if(f(k))g+=w});return g/t};
const HOT={r:.4,b:.8},COOL={r:.1,b:.2};
const seaside=(want,days)=>{for(;;){const hot=days==='all'?B(.5):+(days==='hot'),d=hot?HOT:COOL;if(B(d.b)===want)return[hot,B(d.r)]}};
const sea=(want,days)=>{const h=days==='all'?.5:days==='hot'?1:0,a=h*(want?HOT.b:1-HOT.b),c=(1-h)*(want?COOL.b:1-COOL.b);return(a*HOT.r+c*COOL.r)/(a+c)};
add(
{id:'slower-queue',t:'The other queue is faster',q:'A supermarket has three queues, all the same length. You join one. How likely is it that at least one of the others moves faster than yours?',g:['%'],act:'Join a queue',unit:'visits',n:['Another queue was faster'],k:['many','filter'],
 o:[['n','Queues',[['2','2'],['3','3'],['5','5'],['10','10']],'3']],
 go(o,S){const t=rep(+o.n,()=>4+8*U()),b=Math.min(...t),w=t[0]>b;S&&S(side(gp('Yours',chip(t[0].toFixed(1)+' min',w?'':'hit')),gp('The others',t.slice(1).map(x=>chip(x.toFixed(1)+' min',x===b?'hit':'')))),w?'Somebody else got through first.':'You picked the fastest one.');return[+w]},odds:o=>[1-1/o.n],
 w:'It feels like bad luck, or a talent for choosing badly.',
 s:'One of the three queues will be the fastest, and it’s equally likely to be any of them. So yours is the fastest one time in three. The other two times, you stand there and watch somebody overtake you.',
 l:'Lanes in traffic, lines at passport control. When your own queue is the quick one, you’re busy moving and don’t look round. So you mostly remember the slow days.',
 f:'With ten queues, there’s a faster one nine times in ten. Many shops now use one line for all the tills, so nobody can pick the wrong one.'},

{id:'doubled-risk',t:'“Doubles your risk”',q:'A headline says that eating a certain snack every day doubles your risk of a rare illness. Without the snack, 1 person in 1,000 gets ill. If 1,000 people eat it every day, how many extra people get ill?',g:['#',0,100,1,0,'extra people'],act:'Follow 1,000 people',unit:'groups',n:['Ill without the snack','Ill with the snack'],k:['rare','average'],mean:[0,4],
 o:[['b','Usual risk',[['0.001','1 in 1,000'],['0.002','1 in 500']],'0.001']],
 go(o,S){const a=hits(1000,+o.b),b=hits(1000,2*o.b);S&&S(side(gp('1,000 without the snack',big(a,'ill')),gp('1,000 with it',big(b,'ill'))),b>a?'More illness with the snack this time.':b<a?'Fewer with the snack this time. The numbers are so small that luck can hide the difference.':'No difference this time.');return[a,b]},odds:o=>[1000*o.b,2000*o.b],
 w:'“Doubles” is a big word. It makes you picture a lot of ill people.',
 s:'Double of what? One person in 1,000 would have been ill anyway. Now it’s two. That is one extra person, and the other 998 eat the snack and stay well.',
 l:'News about food, medicines and phones. The headline gives you the “doubles” and leaves out the “of what”. Ask for both numbers out of 1,000 people, with it and without it.',
 f:'Doubling isn’t always small. If the usual risk were 1 in 10, the snack would make 100 extra people ill in every 1,000.'},

{id:'dinner-on-time',t:'Dinner for six',q:'Six friends are meeting for dinner, and nobody orders until everybody is there. Each one is on time 4 times in 5. How often does dinner start on time?',g:['%'],act:'Book a table',unit:'dinners',n:['Dinner started on time'],k:['chain'],
 o:[['n','Friends',[['2','2'],['4','4'],['6','6'],['10','10']],'6'],['p','Each is on time',[['0.8','4 times in 5'],['0.9','9 times in 10'],['0.95','19 times in 20']],'0.8']],
 go(o,S){const a=rep(+o.n,()=>B(+o.p)),w=a.every(x=>x);S&&S(row(a.map(x=>ic('person',x?'var(--azure)':'#c8605a',x?'':'dim',x?'':'late'))),w?'Everybody is here. You can order.':`${plural(a.filter(x=>!x).length,'friend')} late, so everybody waits.`);return[+w]},odds:o=>[o.p**o.n],
 w:'Everybody is fairly reliable, so the evening should be too.',
 s:'Picture 100 dinners. The first friend is on time for 80 of them. The second is on time for 80% of those, which leaves 64. Then 51, 41, 33, and after the sixth friend only 26.',
 l:'Meetings, building work, connecting flights. Anything that must wait for the last person runs late far more often than any one person does.',
 f:'Order when five of the six are there, and you start on time about two evenings in three.'},

{id:'overbooked',t:'The overbooked plane',q:'A plane has 100 seats. Each passenger turns up 95 times in 100, so the airline sells 105 tickets. How often is somebody left without a seat?',g:['%'],act:'Board the plane',unit:'flights',n:['Somebody has no seat'],k:['many','average'],
 o:[['n','Tickets sold',[['102','102'],['105','105'],['108','108']],'105']],
 go(o,S){let c=0;const a=[];for(let i=0;i<+o.n;i++){const x=B(.95);c+=x;S&&a.push(x)}S&&S(dots(+o.n,i=>a[i]?'bad':''),`${c} passengers turned up for 100 seats. ${c>100?`${c-100} of them can’t fly.`:'Everybody fits.'}`);return[+(c>100)]},odds:o=>[binSum(+o.n,.95,k=>k>100)],
 w:'On average about 100 people turn up, and there are 100 seats. So it should nearly always work out.',
 s:'“About 100 on average” means that some days it’s 97 and some days it’s 103. The airline has aimed for the middle, and the number of people lands above it on roughly four flights in ten.',
 l:'Hotels, clinics and restaurants do it too. If you plan for exactly the average, you’ll often be caught out.',
 f:'Sell 102 tickets instead. Now somebody is left behind on only about 3 flights in 100.'},

{id:'safe-so-far',t:'No accidents so far',q:'A new machine has a hidden fault that strikes, at random, on 1 day in 50. How likely is it to run for its first 30 days without any trouble?',g:['%'],act:'Run the machine',unit:'machines',n:['No trouble at all'],k:['chain','many'],
 o:[['n','Days',[['10','10'],['30','30'],['100','100']],'30'],['p','The fault strikes',[['0.05','1 day in 20'],['0.02','1 day in 50'],['0.005','1 day in 200']],'0.02']],
 go(o,S){let f=0;const n=+o.n;for(let i=1;i<=n;i++)if(B(+o.p)){f=i;break}S&&S(dots(n,i=>f&&i+1===f?'gold':f&&i+1>f?'':'bad'),f?`The fault struck on day ${f}.`:`${n} quiet days. It looks perfectly safe, and it isn’t.`);return[+!f]},odds:o=>[(1-o.p)**o.n],
 w:'Thirty days without trouble looks like proof that the machine is safe.',
 s:'Take 100 of these faulty machines. Each day about 1 in 50 of those still running breaks down. After 30 days about 45 have failed. The other 55 look perfect, with exactly the same fault inside.',
 l:'“We’ve always done it this way and nothing has happened.” When trouble is rare, a quiet month is what you’d expect from a safe machine and from a dangerous one.',
 f:'Run it for 100 days. A quiet record that long happens only 13 times in 100, so now it starts to mean something.'},

{id:'opinion-poll',t:'How many people should you ask?',q:'A poll of 1,000 people, picked at random, gives a good picture of a town of 100,000. How many people would you need for an equally good picture of a country of 1 billion?',g:['c',['About 1,000','About 100,000','About 10 million'],0],act:'Run a poll',unit:'polls',n:['Within 3 points of the truth'],k:['average'],
 o:[['N','People living there',[['100000','100,000'],['1000000000','1 billion']],'1000000000'],['n','People asked',[['100','100'],['400','400'],['1000','1,000']],'1000']],
 go(o,S){const N=+o.N,n=+o.n;let K=.52*N,k=0;for(let i=0;i<n;i++)if(U()*(N-i)<K){k++;K--}const w=Math.abs(100*k-52*n)<=3*n;S&&S(big(pc(k/n),`said yes, out of ${num(n)} people asked`),`The truth is 52%. ${w?'Close enough.':'More than 3 points away.'}`);return[+w]},odds:o=>[pollOdds(+o.N,Math.round(.52*o.N),+o.n,k=>Math.abs(100*k-52*o.n)<=3*o.n)],
 w:'A country is 10,000 times bigger than the town, so surely you must ask a lot more people.',
 s:'Think of tasting soup. If it’s well stirred, one spoonful tells you as much about a huge pot as about a small pan. What matters is the size of the spoon, not the size of the pot.',
 l:'Opinion polls, and checks on food and factory goods. Polls mostly go wrong for another reason: the soup wasn’t stirred. Some kinds of people are easier to reach, or keener to answer.',
 f:'Ask only 100 people and you land within 3 points only about half the time. To halve the error, you must ask four times as many.'},

{id:'the-tonic',t:'The tonic that does nothing',q:'Nine colds in ten are gone within a week, whatever you do. You give a useless tonic to three friends with colds. How likely are all three to be well a week later?',g:['%'],act:'Hand out the tonic',unit:'groups',n:['Everybody got better'],k:['chain','regress'],
 o:[['n','Friends',[['1','1'],['3','3'],['10','10']],'3'],['p','Colds gone in a week',[['0.5','half'],['0.9','9 in 10']],'0.9']],
 go(o,S){const a=rep(+o.n,()=>B(+o.p)),w=a.every(x=>x);S&&S(row(a.map(x=>ic('person',x?'var(--azure)':'#c8605a','',x?'well':'still ill'))),w?'“It worked for all of us!”':'Not everybody is well yet.');return[+w]},odds:o=>[o.p**o.n],
 w:'Three people took it and three got better. It’s hard to argue with that.',
 s:'They’d have got better anyway. Of 100 such groups, about 90 see the first friend get well, 81 the first two and 73 all three. The tonic can take the credit without doing any of the work.',
 l:'Cold cures, back pain, bad moods, a noise in the car that goes away. The question isn’t “did they get better?” but “did they do better than people who took nothing?”',
 f:'Change it to an illness that only half the people get over in a week. Now three out of three happens 1 time in 8, and starts to look interesting.'},

{id:'twenty-tests',t:'Twenty tests of a useless sweet',q:'A sweet has no effect on health at all. Researchers test it against 20 different illnesses. Each test has a 1 in 20 chance of a false alarm. How likely is it that at least one test says the sweet does something?',g:['%'],act:'Run the tests',unit:'studies',n:['At least one false alarm'],k:['many','filter'],
 o:[['n','Illnesses tested',[['1','1'],['5','5'],['20','20'],['100','100']],'20']],
 go(o,S){const n=+o.n,a=rep(n,()=>B(.05)),c=sum(a);S&&S(dots(n,i=>a[i]?'bad':''),c?`${plural(c,'false alarm')}. Tomorrow’s headline: “Sweet linked to illness.”`:'Nothing found, and no headline.');return[+(c>0)]},odds:o=>[1-.95**o.n],
 w:'Each test is wrong only 1 time in 20, so the results ought to be trustworthy.',
 s:'Each test stays quiet 19 times in 20. But all twenty have to stay quiet, and that happens only 36 times in 100. The other 64 times, at least one gives a false alarm.',
 l:'Surprising findings about food, and shopping sites that try dozens of small changes. If somebody shows you the one test that “worked”, ask how many they tried.',
 f:'With 100 tests, a false alarm is almost certain. The cure is simple: take the one that “worked” and test it again.'},

{id:'true-or-false',t:'Passing by guessing',q:'A test has ten true-or-false questions, and six right answers is a pass. You know nothing and guess every one. How likely are you to pass?',g:['%'],act:'Take the test',unit:'tests',n:['Passed'],k:['ways'],
 o:[['n','Questions',[['10','10'],['20','20'],['50','50']],'10'],['c','Answers to choose from',[['2','2'],['4','4']],'2']],
 go(o,S){const n=+o.n,a=rep(n,()=>+(R(+o.c)===0)),c=sum(a),w=c>=.6*n;S&&S(dots(n,i=>a[i]?'bad':'',10),`${c} right out of ${n}. ${w?'A pass!':'Not a pass.'}`);return[+w]},odds:o=>[binSum(+o.n,1/o.c,k=>k>=Math.round(.6*o.n))],
 w:'Guessing should get you five, and five isn’t enough.',
 s:'You get exactly five right only about a quarter of the time. The other three quarters split evenly between “fewer than five” and “more than five”. More than five is a pass, so that’s about 38%.',
 l:'A short test measures luck as well as knowledge. That goes for quizzes, job interviews and trial days.',
 f:'Make it 50 questions, with the same 60% to pass. Guessing now gets you through only about 1 time in 10. With four answers to choose from, almost never.'},

{id:'old-houses',t:'They don’t build them like they used to',q:'In an imaginary town, builders have always built half their houses well and half badly. After 100 years, 80% of the good houses are still standing, but only 10% of the bad ones. What share of the old houses you see were built well?',g:['%'],act:'Visit an old house',unit:'old houses',n:['It was built well'],k:['filter'],
 o:[['b','Bad houses that last',[['0','none'],['0.1','10%'],['0.4','40%'],['0.8','80%']],'0.1']],
 go(o,S,l){for(;;){const g=B(.5);if(U()<(g?.8:+o.b)){S&&S(row(ic('house',g?'var(--azure)':'#c8605a','xl',g?'built well':'built badly')),g?'Solid as a rock.':'A bad one that somehow lasted.');return[g]}if(l)l.voids++}},voids:(o,v)=>`${v} other houses fell down long ago.`,
 odds:o=>[.8/(.8+ +o.b)],
 w:'The old houses really are better than the new ones, so the old builders must have been better.',
 s:'Of 100 houses built back then, 50 were good and 40 of those still stand. The other 50 were bad, and only 5 are left. So 40 of the 45 old houses you see are good ones. The rest of the evidence has been knocked down.',
 l:'Old music, old furniture, and advice from people who dropped out and got rich. You see what lasted. Ask what happened to the rest.',
 f:'If bad houses lasted as long as good ones, half of the old houses would be bad, just like the new ones.'},

{id:'ice-cream',t:'Ice cream and rescues',q:'At a seaside town, more swimmers need rescuing on days when more ice cream is sold. If ice cream were banned, what would happen to the number of rescues?',g:['c',['It would fall','Nothing much','It would rise'],1],act:'Compare two days',unit:'pairs of days',n:['Rescue on a busy ice-cream day','Rescue on a quiet ice-cream day'],k:['filter'],
 o:[['d','Look at',[['all','all days'],['hot','hot days only'],['cool','cool days only']],'all']],
 go(o,S){const[h1,a]=seaside(1,o.d),[h2,b]=seaside(0,o.d),f=(t,h,r)=>gp(t,ic(h?'sun':'rain',h?'#c99a63':'var(--azure)','',h?'hot':'cool'),chip(r?'rescue':'no rescue',r?'hit':''));S&&S(side(f('Lots of ice cream sold',h1,a),f('Little ice cream sold',h2,b)),'Look at the weather too.');return[a,b]},odds:o=>[sea(1,o.d),sea(0,o.d)],
 w:'The two go up together, so it’s natural to think that one causes the other.',
 s:'Hot weather does both. It sells ice cream, and it brings people into the water. Compare only hot days with other hot days and the link is gone: there are just as many rescues whether or not the ice cream sold well.',
 l:'“People who do this live longer.” “Children who have that do better at school.” Before you believe that one thing causes another, look for a third thing that could be behind both.',
 f:'Switch between all days, hot days and cool days. The gap between the two lines appears only when you mix the weather together.'},

{id:'average-pay',t:'Paid less than average',q:'In an imaginary country the average pay is 50,000 a year. Most people earn a middling amount, and a few earn a great deal. How many people earn less than the average?',g:['%'],act:'Ask somebody',unit:'people',n:['Earns less than average'],k:['average'],
 o:[['s','How uneven pay is',[['0.2','only slightly'],['0.8','a few are rich'],['1.5','a few are very rich']],'0.8']],
 go(o,S){const s=+o.s,z=gauss(),w=z<s/2;S&&S(row(ic('person',w?'var(--azure)':'#c8605a','xl')),`Earns ${num(100*Math.round(500*Math.exp(s*z-s*s/2)))} a year. ${w?'Below the average.':'Above the average.'}`);return[+w]},odds:o=>[Phi(o.s/2)],
 w:'“Average” sounds like the middle. So half should be below it and half above.',
 s:'Take ten people. Nine earn 30,000 and one earns 230,000. The average is 50,000, and nine of the ten earn less than that. A few big numbers pull the average up and leave most people below it.',
 l:'Pay, house prices, the size of a town, the number of followers. When a few are huge, ask for the person in the middle of the line instead. That is called the median.',
 f:'Make pay only slightly uneven, and nearly half of the people are above average again.'}
);
