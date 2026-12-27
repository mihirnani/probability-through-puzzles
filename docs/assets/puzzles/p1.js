theme('One event','A single thing happens, or it doesn’t. This is where every other puzzle starts.');
add(
{id:'coin-toss',t:'A coin toss',q:'You toss an ordinary coin once. How likely is heads?',g:['%'],act:'Toss',unit:'tosses',n:['Heads'],k:['mean','dilute'],
 go(o,S){const h=R(2);S&&S(row(co(h?'H':'T')),h?'Heads.':'Tails.');return[h]},odds:()=>[.5],
 s:'Two sides, and nothing about the coin prefers either. So we split our belief evenly between them.',
 l:'“Fifty-fifty” is only right when neither side has an edge. Most yes-or-no questions in life aren’t like that.',
 f:'Toss it ten times by hand. You’ll often get six or seven of one side. That isn’t a broken coin, it’s what fair looks like up close.'},

{id:'rolling-six',t:'Rolling a six',q:'You roll one die. How likely is a six?',g:['%'],act:'Roll',unit:'rolls',n:['Six'],k:['ways','dilute'],
 go(o,S){const d=die();S&&S(row(di(d,d===6?'hit':'')),d===6?'A six!':`A ${d}.`);return[+(d===6)]},odds:()=>[1/6],
 w:'Sixes feel rarer than other numbers because in board games they’re the ones we wait for. Nobody remembers waiting for a three.',
 s:'Six faces, all alike. The die doesn’t know which one you want.',
 l:'Anything split into equal shares works this way: one guest in six gets the coin in the cake.',
 f:'Before each roll, say “four” instead of “six” in your head. Nothing changes except which number you notice.'},

{id:'chance-of-rain',t:'What “70% chance of rain” means',q:'The forecast says 70% chance of rain. The day stays dry. Was the forecast wrong?',g:['c',['Yes, it was wrong','No, you can’t tell from one day'],1],act:'Live one day',unit:'days',n:['Rain'],k:['mean','dilute'],
 o:[['p','The forecast says',[['0.3','30% chance'],['0.7','70% chance'],['0.9','90% chance']],'0.7']],
 go(o,S){const r=B(+o.p);S&&S(row(ic(r?'rain':'sun',r?'var(--azure)':GLD,'xl')),r?'It rained.':'It stayed dry.');return[r]},odds:o=>[+o.p],
 w:'We hear “70%” as “yes, it will rain”. Then a dry day feels like a broken promise.',
 s:'Picture 100 days that all start like this one. It rains on 70 and stays dry on 30. You get to live just one of them, and it might be one of the 30.',
 l:'To judge a forecaster, collect all the days they said 70% and see if it rained on about 7 in 10. A forecaster who is never wrong at 70% is getting it wrong: they should have said 100%.',
 f:'Set it to 90% and live 20 days. You’ll usually meet a dry one.'},

{id:'loaded-coin',t:'Is this coin loaded?',q:'One coin is fair. Its twin lands heads 60% of the time. You’re handed one at random, flip it 20 times, and name it. How often will you be right?',g:['%'],unit:'coins',n:['Right'],k:['small','dilute'],
 o:[['n','Flips you get',[['10','10'],['20','20'],['50','50'],['100','100'],['200','200']],'20'],['p','Loaded coin lands heads',[['0.6','60%'],['0.75','75%']],'0.6']],
 go(o){const L=R(2),n=+o.n;let h=0;for(let i=0;i<n;i++)h+=B(L?+o.p:.5);return[+((h>=n*(.5+ +o.p)/2-1e-9)===!!L)]},
 async play(u,o){const L=R(2),n=+o.n;u.show(big('?','mystery coin'));u.say(`You get ${n} flips.`);await u.ask(['Flip them all']);
  const f=rep(n,()=>B(L?+o.p:.5)),h=sum(f);u.show(row(f.slice(0,60).map(x=>co(x?'H':'T','sm'))));u.say(`${h} heads in ${n} flips. Which coin is it?`);
  const c=await u.ask(['Loaded','Fair']);u.end(0,+(c===(L?0:1)),`It was the ${L?'loaded':'fair'} coin. ${c===(L?0:1)?'You got it!':'It fooled you.'}`)},
 odds:o=>{const n=+o.n,p=+o.p,t=k=>k>=n*(.5+p)/2-1e-9;return[(binSum(n,p,t)+binSum(n,.5,k=>!t(k)))/2]},
 w:'Twenty flips feels like plenty of evidence. We expect a small sample to look like a tidy miniature of the truth.',
 s:'The loaded coin averages 12 heads in 20, the fair one 10. But luck alone easily moves the count by two or three. You’re trying to hear a whisper in a noisy room.',
 l:'“I tried it for a week and it worked.” Small tests of small effects mostly measure luck.',
 f:'Raise it to 200 flips. The coin is no more loaded than before, but now you can hear it.'},

{id:'uneven-spinner',t:'A spinner with uneven slices',q:'A spinner has three slices: gold covers half, red covers 30%, blue covers the rest. How likely is blue?',g:['%'],gi:2,act:'Spin',unit:'spins',n:['Gold','Red','Blue'],k:['ways'],
 go(o,S){const a=U(),i=a<.5?0:a<.8?1:2;S&&S(`<svg class="wheel" viewBox="-54 -60 108 114"><circle r="52" fill="var(--panel)"/><path d="M0 0V-48A48 48 0 0 1 0 48Z" fill="${GLD}"/><path d="M0 0V48A48 48 0 0 1 -45.65 -14.83Z" fill="${RED}"/><path d="M0 0L-45.65 -14.83A48 48 0 0 1 0 -48Z" fill="${BLU}"/><path d="M0 -42L5 6H-5Z" fill="${INK}" transform="rotate(${a*360})"/><circle r="7" fill="${INK}"/></svg>`,['Gold.','Red.','Blue.'][i]);return[+(i===0),+(i===1),+(i===2)]},
 odds:()=>[.5,.3,.2],
 w:'Three possible results can whisper “one in three each”. But we’re counting names, not size.',
 s:'Cut the wheel into 10 equal wedges. Gold owns five, red three, blue two. Now each wedge really is equally likely.',
 l:'“Either I get the job or I don’t” has two results too. That doesn’t make it 50%.',
 f:'Watch the three lines in the simulator. Each one settles at the size of its slice.'},

{id:'red-heart-ace',t:'Red card, heart or ace?',q:'You draw one card from a full pack. How likely is it to be a heart?',g:['%'],gi:1,act:'Draw a card',unit:'draws',n:['Red','Heart','Ace'],k:['ways'],
 go(o,S){const r=1+R(13),s=R(4);S&&S(row(ca(r,s)),[s===1||s===2?'Red':'Black',s===1&&'a heart',r===1&&'an ace'].filter(Boolean).join(', ')+'.');return[+(s===1||s===2),+(s===1),+(r===1)]},
 odds:()=>[1/2,1/4,1/13],
 s:'It’s one card, but every question sorts the pack into different piles: two colours, four suits, thirteen ranks. More piles, thinner piles.',
 l:'The more precise a prediction, the less likely it is to come true. “It’ll rain this week” is safer than “it’ll rain at 3pm on Tuesday”.',
 f:'Can one card be all three? Yes: the ace of hearts, and only 2 cards in 52 are red aces.'},

{id:'ratio-trap',t:'Better odds: 1 in 10 or 8 in 100?',q:'Draw a red ball and you win. The small bag has 1 red in 10. The big bag has 8 red in 100. Which do you choose?',g:['c',['Small bag','Big bag','No difference'],0],act:'Draw from both',unit:'draws',n:['Small bag','Big bag'],k:['ways'],
 go(o,S){const a=+(R(10)<1),b=+(R(100)<8);S&&S(side(gp('Small bag',ball(a?RED:'var(--white)',a?'hit':'')),gp('Big bag',ball(b?RED:'var(--white)',b?'hit':''))),a&&b?'Both red!':a?'Red from the small bag.':b?'Red from the big bag.':'No red this time.');return[a,b]},odds:()=>[.1,.08],
 w:'Eight chances to win feels better than one. We see the winners and overlook the crowd they’re hiding in.',
 s:'Pour ten small bags together. You’d have 100 balls with 10 red. The big bag has only 8.',
 l:'In a 1994 experiment by Denes-Raj and Epstein, many people chose 9 red in 100 over 1 in 10, even though they could see the odds. “Kills 1,300 in 10,000” can also sound worse than “kills 14 in 100”, though it’s lower.',
 f:'What would make the bags equal? Two more red balls in the big one.'},

{id:'not-a-six',t:'Not rolling a six',q:'You lose only if a die shows six. How likely are you to survive one roll?',g:['%'],act:'Roll',unit:'rolls',n:['Safe'],k:['never'],
 go(o,S){const d=die();S&&S(row(di(d,d===6?'hit':'')),d===6?'Six. Out!':`${d}. Safe.`);return[+(d<6)]},odds:()=>[5/6],
 s:'Something either happens or it doesn’t, so the two chances always fill the whole cake. Know one slice and you know the other.',
 l:'A “1 in 6 risk” and an “83% success rate” are the same fact in different clothes. Notice which one you’re being shown.',
 f:'Turning a question around looks trivial here. A few puzzles from now it becomes your best trick.'},

{id:'random-you',t:'Can you pick at random?',q:'You tap left or right as randomly as you can, while a simple machine tries to guess each tap. How often would it be right against someone truly random?',g:['%'],unit:'taps',n:['Machine right'],k:['clump','memory'],
 o:[['s','The tapper switches sides',[['0.5','half the time (random)'],['0.6','60% of the time'],['0.7','70% of the time']],'0.5']],
 go(o){const last=R(2),next=B(+o.s)?1-last:last,guess=+o.s>.5?1-last:R(2);return[+(guess===next)]},odds:o=>[Math.max(.5,+o.s)],
 async play(u){const M=this.mem??={h:[],c:{},hit:0};const key=()=>M.h.slice(-3).join('');
  const k=key(),c=M.c[k]||[0,0],g=c[0]===c[1]?R(2):c[0]>c[1]?0:1;
  u.show(row(M.h.slice(-16).map(x=>chip(x?'→':'←')).join('')||chip('← →'))+big(M.h.length?`${M.hit} of ${M.h.length}`:'Ready','guessed by the machine'));
  u.say(M.h.length<30?'The machine has already guessed. Tap a side, as randomly as you can.':'Above half, it has found your habits.');
  const t=await u.ask(['← Left','Right →']);(M.c[k]??=[0,0])[t]++;M.h.push(t);const hit=+(g===t);M.hit+=hit;u.end(0,hit,hit?'It guessed that one.':'You fooled it.',true)},
 w:'Being random feels easy: just don’t think. But habits do the thinking for you.',
 s:'A coin has no idea what it did last time. You do. You feel you’ve “done left enough”, so you switch, and the machine learns that.',
 l:'Hand-picked passwords, lottery numbers and “random” checks all have human patterns in them. That’s why computers and dice do the picking when it matters.',
 f:'Give it 50 taps. Then try again using real coin flips to choose, and watch the machine drop back to about half.'},

{id:'drawing-pin',t:'The drawing pin',q:'Toss a drawing pin. It lands point up or on its side. How likely is point up for this pin?',g:['%'],act:'Toss the pin',unit:'tosses',n:['Point up'],k:['dilute','ways'],
 o:[['p','Which pin',[['0.62','Pin A'],['0.37','Pin B'],['0.81','Pin C']],'0.62']],
 go(o,S){const u=B(+o.p);S&&S(row(ic(u?'pinup':'pinside',GLD,'xl')),u?'Point up.':'On its side.');return[u]},odds:o=>[+o.p],
 w:'Two results, so it’s tempting to say 50%. But a pin isn’t symmetric like a coin, and no amount of thinking will tell you the answer.',
 s:'For coins and dice you can reason. For pins, people and markets you have to watch what happens and count.',
 l:'Insurers don’t deduce how often phones get dropped. They count dropped phones.',
 f:'Switch to pin B or C and toss it 100 times before looking. How close do you get?'}
);
