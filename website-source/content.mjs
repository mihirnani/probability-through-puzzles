// Plain-words pages. Lines: '## heading', '@fig name', '@try id id', everything else is a paragraph (*em*, **strong**).
export const INTRO={slug:'introduction',t:'A short introduction to chance',q:'What does it mean to say something has a 30 per cent chance of happening?',body:`
A probability is a number between 0 and 1 that measures how likely something is: 0 for what cannot happen, 1 for what must, and the numbers in between for everything else. That sounds simple. Where the number comes from, and what it promises you, is the interesting part.

## It began with an unfinished game

Two players, Ann and Ben, each put 32 gold coins into a pot. They play a series of rounds, each a fair contest that either is equally likely to win. The first to win three rounds takes all 64 coins. Ann has won two rounds and Ben one when the game is interrupted. How should they divide the pot?

In 1494 Luca Pacioli proposed splitting it by rounds already won. That goes wrong quickly: stop a long game after one round and the leader would take everything, though he is nowhere near winning.

In 1654 Blaise Pascal and Pierre de Fermat found the way out. Forget what has been won. Look at what could still happen. Ann needs one more win and Ben needs two, so two more rounds would settle it, and those rounds can go four ways: Ann–Ann, Ann–Ben, Ben–Ann, Ben–Ben. Ann takes the pot in the first three. She should get three-quarters of it.

That move, from what has happened to the range of what might happen, is the founding idea of the subject.

@fig points

## What the number means

There are three everyday readings, and most people slide between them without noticing.

**It counts equally likely cases.** A fair die has six faces and a six is one of them, so the chance is one in six. This gives exact numbers without a single roll. It has nothing to say about a loaded die.

**It is what happens in the long run.** Roll the loaded die 10,000 times. If a six comes up 2,300 times, the chance is about 23 per cent. This handles the loaded die easily. It struggles with things that happen only once, such as one particular court appeal.

**It is how strongly you believe something,** and how you would bet. This handles one-off events, but reasonable people can disagree.

The good news is that all three obey the same rules, so you can get the arithmetic right even while the meaning is argued over.

@try loaded-coin drawing-pin

## What “30 per cent” commits you to

Whichever reading you prefer, a probability is a claim you can check. One wet day does not prove a forecaster wrong when she said “30 per cent”. But look at all the days she said it. It should have rained on about 3 in 10 of them.

A forecaster who passes this test is called calibrated. An overconfident one says “90 per cent” far too readily.

@fig calib

@try chance-of-rain

## First, list what can happen

Before you can say how likely something is, you need a list of what could happen, and the items on it have to be equally likely if you plan to count them.

Roll two dice. The totals run from 2 to 12, but they are not eleven equal chances. There is only one way to make 2 and there are six ways to make 7. Follow each die separately and you get 36 equally likely results.

@fig dice

@try why-seven galileo-dice

## “Or” and “at least one”

What is the chance of at least one six on two dice? One in six plus one in six looks right, and isn’t. The double six is on both lists, so you have counted it twice.

There is often an easier way in. “At least one” is the opposite of “none”, and “none” is usually a single simple question. Ask how it could *never* happen, and take that away from the whole.

@fig overlap

@try at-least-one six-in-four

## News changes the odds

A probability is always relative to what you know. Before two dice are thrown, the chance of a double is 1 in 6. If you are told that the total was 8, most of the ways the dice could have fallen are ruled out. Only five are left, and one of them is a double. The chance is now 1 in 5.

Learning something shrinks the world. You cross out whatever no longer fits and count again among the rest.

@fig shrink

@try even-six red-heart

## What luck does not do

A coin has no memory. After five heads in a row, the sixth toss is as open as the first. The long run evens out because early streaks get swamped by later tosses, and not because the coin makes up for them.

@try after-five-heads red-is-due

That is enough to start. The puzzles will take you the rest of the way, and each one ends with a plain explanation of what just happened.`};

export const EXP=[
{slug:'more-ways',t:'More ways, more likely',q:'Why are some results common and others rare, when every hand is as likely as the next?',p:['flush-or-straight','lottery-123456','shuffled-before','missing-cards','friends-together','galileo-dice','why-seven','four-children'],body:`
Any particular five cards are exactly as likely as any other five. A royal flush in spades is no rarer than one specific hand of rubbish.

What makes a *kind* of hand rare is how few hands belong to it. There are about 2.6 million different poker hands. Just 40 of them are straight flushes. More than half have nothing at all.

@fig poker

Poker’s ranking is simply this list in order of rarity.

## The same idea elsewhere

A lottery draw of 1-2-3-4-5-6 looks like a miracle and is as likely as any other ticket. It stands out because we put it in a tiny group, “neat sequences”, and every other draw in an enormous one, “the usual mess”.

So when something seems remarkable, ask two things. How many ways could *something like this* have come up? And how many ways are there in all?

## Where people slip

**Counting labels instead of ways.** A ticket wins or loses, but that does not make it fifty-fifty.

**Counting the same thing twice.** Pick kings then queens, or queens then kings, and you have the same two pairs. If your method can reach one result by two routes, it will count it twice.`},
{slug:'pairs',t:'Why 23 people are enough',q:'How can a shared birthday be likely in a room so small?',p:['birthday','your-birthday','matching-pins'],body:`
Put 23 people in a room and it is slightly more likely than not that two of them share a birthday. Most people guess a number nearer 180.

The guess answers a different question: how many people before someone shares *my* birthday? That one does need a crowd, about 253 others, because each of them has only a 1 in 365 chance of matching you.

But nobody asked about you. Any two people will do. Among 23 people there are 253 different pairs, and each pair is a fresh chance to match.

@fig birthday

The pairs grow much faster than the people. Double the room and you have roughly four times as many. That is why the curve climbs so steeply.

## Beyond birthdays

The same thing happens whenever many items are drawn from a fixed set of possibilities. Four-digit PINs start clashing after about a hundred and twenty people, not thousands. It is also why random codes and reference numbers have to be far longer than you would expect.

## Real birthdays

Births are not spread evenly over the year. That makes a match slightly *more* likely, because people bunch up in the busy months.`},
{slug:'false-alarms',t:'Why good tests raise false alarms',q:'You test positive. Why might you still probably be well?',p:['detector','rare-illness','second-positive','spam-filter','taxi-witness','safe-negative','smoke-alarm','lie-detector','dna-match','seatbelts'],body:`
A disease affects 1 in 100 people. A test catches 90 per cent of those who have it, and wrongly flags 9 per cent of those who don’t. You test positive. How likely is it that you are ill?

Many people say about 90 per cent, and published surveys have found many doctors doing the same. The answer is about 9 per cent.

To see why, stop thinking in percentages and picture people.

@fig screen

Nothing about the test is wrong. The false alarms are a small share of a very large group, and the true cases are a large share of a very small one. The healthy simply outnumber the sick.

## The number everyone forgets

How common the thing is before any test is called the base rate. Move it and the same test means something quite different. Give this one to people who already have symptoms, where perhaps half are ill, and a positive result is right about nine times in ten.

A second positive helps too, as long as it can go wrong for a *different* reason. If something harmless about you set off the first test, it may well set off the second.

## A witness is a test

In a city, 85 per cent of taxis are Green and 15 per cent are Blue. A witness to a hit-and-run says the cab was Blue. Tested in the same light, she gets colours right 80 per cent of the time.

Out of 100 such accidents she would say “Blue” for 12 of the 15 Blue cabs, and wrongly for 17 of the 85 Green ones. So when she says Blue, she is right 12 times in 29, about 41 per cent. Her word is real evidence, since it lifted Blue from 15 to 41 per cent. The cab was still more likely Green.

*This page is about how the arithmetic works. What a real result means for you depends on the test and on you, so ask the doctor who ordered it.*`},
{slug:'how-you-know',t:'How you found out matters',q:'Why do the same words change the odds by different amounts?',p:['at-least-one-girl','elder-girl','tuesday-girl','meet-a-child','monty','monty-100','monty-forgets','three-prisoners','boxes','which-bag','lost-card','even-six','red-heart','drawing-straws','two-aces'],body:`
A family has two children. You learn that at least one is a boy. What is the chance that both are?

It depends on how you learned it.

**You asked.** “Is at least one of your children a boy?” “Yes.” That rules out two girls and leaves three equally likely families. In one of them both are boys, so the chance is 1 in 3.

**You met one.** You bump into the parent with one child, picked at random, and he is a boy. A family with two boys was *certain* to show you a boy. A mixed family would have done so only half the time. So two-boy families are over-represented among the families you would meet this way, and the chance rises to 1 in 2.

@fig family

In both cases you could truthfully say, “I know that at least one child is a boy.” The words are the same. What you learned is not.

## Monty Hall is the same puzzle

The host opens a door and shows you a goat. Did he know where the car was? If he knew and had to avoid it, his choice tells you something, and switching wins two times in three. If he opened a door by accident and it happened to hide a goat, switching gains you nothing.

## A habit worth having

Before you update on a piece of news, ask: *would I have heard this anyway?* Think about each way the world could be, and how likely it was to send you this particular message. More likely to send it means more likely to be true.`},
{slug:'chains-and-backups',t:'Chains, backups and shared causes',q:'When can you multiply chances, and when does it mislead you?',p:['chain-of-steps','backups','traffic-lights','two-heads','rainy-weekend','hundred-prisoners','losing-games-win'],body:`
Two events are independent when learning that one has happened leaves the chance of the other exactly where it was. For independent events, and only for them, you can multiply.

Multiplying cuts both ways. A chain where every link must hold gets weaker with each link. A set of backups where any one will do gets stronger with each backup, provided they really do fail separately.

@fig backups

## One event, every backup

Suppose something can knock out all the backups at once: a power cut, a flood, the same bug in every copy. Then no number of backups can get you past that shared risk.

At the Fukushima Daiichi plant in March 2011 the diesel generators were the backup for the power lines. The earthquake cut the lines, and the tsunami it caused flooded most of the generators. One event defeated both.

## The mortgages that failed together

Take five mortgages, each with a 5 per cent chance of default. If they fail separately, all five going is a 1 in 3 million event.

Now add a bad year. One year in ten there is a housing slump, and defaults jump to 30 per cent. In ordinary years they are lower, so that each loan is exactly as risky as before. The chance of losing all five becomes about 1 in 4,100, nearly 800 times higher. This is, in simplified form, part of what went wrong before 2008.

## Before you multiply

Ask what single thing could make these events happen together. Shared weather, shared genes, a shared supplier and a shared mistake are the usual culprits.`},
{slug:'who-gets-counted',t:'Who gets counted',q:'Why can a pattern be real in the group you see and absent everywhere else?',p:['rude-dates','lucky-manager','jar-auction','monty-forgets'],body:`
A law firm interviews anyone who is very talented or very well connected. Among all applicants the two have nothing to do with each other. In the interview room, they seem to be opposites: the well-connected candidates are, on average, less talented.

Nobody is hiding anything. The firm made the pattern by choosing whom to see. Someone with no connections could only have got in on talent.

@fig select

This is called Berkson’s paradox, after Joseph Berkson, who noticed in 1946 that two unrelated diseases can look linked among hospital patients, because having either one makes you more likely to be in hospital.

## Where you’ve seen it

Restaurants in prime spots seem to have worse food. A good site *or* good food is enough to stay in business, so the ones with neither are gone.

Good-looking dates seem ruder. You went out with people who were attractive or kind, and never met those who were neither.

## The question to ask

Whenever you see a pattern in a group, ask how the group was put together. Who had to pass what test to be in front of you, and who is missing?`},
{slug:'evidence-in-court',t:'Two numbers that jailed people',q:'What goes wrong when a tiny probability is read out in court?',p:['dna-match','taxi-witness','one-in-a-million','linda','longest-streak'],body:`
Blood at a crime scene is of a type shared by 1 per cent of people, and the defendant has it. “There is only a 1 per cent chance that an innocent person would match,” says the prosecutor. “So there is only a 1 per cent chance that he is innocent.”

The first sentence is fine. The second is a different claim altogether. In a city of a million adults, about 10,000 people share that blood type. If nothing else points to the defendant, he is one of 10,000.

@fig match

This mistake is called the prosecutor’s fallacy. Its mirror image is the defence’s: “10,000 people match, so the evidence is worthless.” It isn’t. It cut a million suspects to 10,000, and combined with other evidence it can be decisive.

## People v Collins, 1968

In Los Angeles in 1964 a woman’s purse was snatched by a blonde woman with a ponytail, who fled in a yellow car driven by a bearded Black man. A couple who fitted the description were charged. The prosecutor suggested a probability for each feature, had them multiplied, and offered the jury 1 in 12 million. They convicted.

The Supreme Court of California reversed the husband’s conviction. The figures were guesses. The features were linked, since men with beards often have moustaches too. And even if the number had been right, it was the chance that a *random* couple would match, not the chance that this couple was innocent.

## Sally Clark

Sally Clark, an English solicitor, lost two baby sons. At her trial in 1999 an expert put the chance of two cot deaths in a family like hers at 1 in 73 million. She was convicted of murder.

He had squared the chance of one death, as if a second had nothing to do with the first. Shared genes and a shared home could make it far likelier. And the number was never the chance that she was innocent. Two murders by the same mother are extremely rare as well, and what matters is how the two rare explanations compare.

Her convictions were quashed in 2003, chiefly because medical evidence pointing to a natural cause had not been disclosed. She died in 2007.

## The question to ask

When you hear “the chance of this happening by accident is one in a million”, ask: how likely is it under the *other* explanation? And how many chances did it have to happen?`},
{slug:'at-random',t:'What “at random” means',q:'How do you pick a point at random when there are infinitely many?',p:['uneven-spinner','random-you','meeting-for-coffee','needle-and-floor','broken-stick'],body:`
With dice you can count. With a dartboard, a moment in the day or a point on a line there are infinitely many possibilities, and counting fails. So you measure instead. A bus comes every 20 minutes and you turn up whenever. The chance of waiting less than 5 minutes is 5 out of 20.

With two random things, length becomes area. Two friends each arrive at a random time between one and two o’clock and wait 15 minutes. Every possible pair of arrival times is a point in a square, and they meet if the point lands in the band along the diagonal.

@fig meet

## A needle that knows about circles

Drop a needle on a floor of boards as wide as the needle is long. How often does it land across a crack? About 64 times in 100. The exact answer is 2 divided by π, a number about circles, in a problem with only straight lines in it.

@fig needle

The circle was hidden in the drop. A needle can point in any direction, and all the directions together make a circle.

## Impossible and zero are different

What is the chance that you arrive at *exactly* seven and a half minutes past, to infinite precision? Zero. Yet you do arrive at some exact instant, and every one of them had zero chance. When there are infinitely many possibilities, things with zero probability happen all the time.

## Say how you are choosing

“Pick one at random” is only half an instruction. Joseph Bertrand showed in 1889 that asking for a random line across a circle has three sensible answers, because there are three natural ways to choose the line. If two careful people get different answers, check whether they meant the same thing by “random”.`},{slug:'luck-does-not-repay',t:'Luck is drowned, not repaid',q:'If things even out in the long run, isn’t a win due after a run of losses?',p:['after-five-heads','red-is-due','exactly-half','two-hospitals','loaded-coin','coin-toss','rookie-season','does-shouting-work','underdog'],body:`
On 18 August 1913, at the casino in Monte Carlo, the roulette ball fell on black 26 times in a row. The story goes that gamblers lost fortunes betting on red as the run went on. Red, surely, was overdue.

It wasn’t. The wheel has no memory, and red’s chance on the 27th spin was what it always is.

But doesn’t it all even out in the end? Yes, and here is how. Say you toss a coin 20 times and get 15 heads: five more than you’d expect. Now toss it 10,000 more times. The coin owes you nothing, so expect 5,000 heads from those. You finish with about 5,015 out of 10,020.

The share of heads has gone from 75 per cent to almost exactly 50. The extra five heads are still there. Nothing paid them back. They were drowned.

@fig drown

The two pictures show the same tosses. On the left, the *share* of heads settles. On the right, the *number* of extra heads wanders further and further from zero. Both are true at once, and mixing them up is the gambler’s fallacy.

## Small numbers swing more

The settling takes time, so small groups give extreme results more often. Tiny schools top the league tables, and tiny schools prop them up. A small hospital has more lopsided days than a big one.

## Last year’s star

The same thing explains why the best performer usually slips. To come top you need skill and a lucky year. The skill carries over and the luck doesn’t. Nobody was jinxed, and shouting at the worst performer didn’t fix him either.`},
{slug:'random-walks',t:'Where a random walk takes you',q:'If every step is a coin toss, where do you end up?',p:['random-walk-home','against-the-casino','coin-race','ladybird-clock','double-up','coins','hh-or-ht','losing-games-win','drunk-bird'],body:`
Toss a coin. Step forward for heads, back for tails, and repeat. After 10,000 steps you are typically about 100 steps from where you began. Not zero, and nothing like 10,000.

Distance grows slowly. To get twice as far takes four times as long.

## Who is ahead?

Now make it a race. Every toss, one player gains a point on the other. You would expect the lead to change hands often. It doesn’t.

@fig lead

The likeliest result is that one player leads almost the whole way, and an even split of the lead is the *least* likely. If you play one toss a day for a year, there is a 41 per cent chance that one of you will be ahead for at least nine-tenths of it.

So a long lead is weak evidence of skill. Once someone gets in front, the walk has to come all the way back to zero before the lead can change, and it can take its time.

## Why the casino wins

Roulette tilts the coin very slightly: 18 reds in 37 pockets. You have 100 coins and want to double them. How should you bet?

@fig roulette

One bold bet gives you nearly an even chance. A hundred timid ones give you almost none. Each bet hands the house another small slice, and slices add up faster than luck does.

## Finding the way home

A walker on a street, or on a flat grid of streets, is certain to come back to the start sooner or later. In three dimensions there is about a two in three chance of never returning. The mathematician Shizuo Kakutani is said to have put it this way: a drunk man will find his way home, but a drunk bird may get lost forever.`},
{slug:'what-averages-hide',t:'What an average hides',q:'What is a bet worth, and is that what you should expect to get?',p:['win-what-you-roll','jackpot','extended-warranty','until-a-six','every-toy','st-petersburg','two-envelopes','push-your-luck','sure-or-flip','one-in-a-million','average-speed','nobody-wins'],body:`
The average of a die is 3.5. Nobody has ever rolled one.

An average, or “expected value”, is what you’d get per go if you played for a very long time. It’s the right way to price a bet you make often. It isn’t a forecast of what will happen this time.

Take the wait for a first six. The average is six rolls. The single likeliest wait is one roll, and half of all waits are over within four. A few very long waits pull the average up.

## The last one costs the most

Collect a set of 50 cards, one random card at a time. How many must you buy? About 225 on average. The first 25 different cards take about 34 purchases. The last one, all by itself, takes 50.

@fig collect

## The game nobody will pay for

A pot starts at 2 coins and doubles every time a coin lands heads. The first tails ends the game and pays you the pot. On paper the average prize is infinite, because each further doubling is half as likely and worth twice as much. Yet few people would pay even 50 to play.

@fig pete

People are right to refuse. Half the time you get 2. The huge average comes from prizes so rare and so large that no bank could pay them. Cap the bank at a million and a fair price is about 21 coins.

This game was first posed in 1713 and is called the St Petersburg game. Its lesson is a useful one. Before you trust an average, ask whether it is held up by something that will almost certainly never happen to you.

## “Expected” is not “likely”

A million tickets each have a one in a million chance. On average there is one winner. The chance that nobody wins is still 37 per cent.`},
{slug:'how-much-to-stake',t:'Good bets that ruin you',q:'If the odds are on your side, how can you still go broke?',p:['how-much-to-stake','up-50-down-40','insurance','double-up','jackpot','sure-or-flip','as-a-loss','extended-warranty','against-the-casino'],body:`
You have a coin that lands heads 60 per cent of the time, and someone who will take your bets at even money. You can hardly lose. Most people who bet half their money each time do.

Losses hurt more than gains help. Lose half your money and you need to *double* what’s left to get back. Win 50 per cent and then lose 50 per cent, and you are down by a quarter.

@fig stake

Try the slider. With tiny stakes you grow slowly and safely. Around 20 per cent, you grow fastest. Past 40 per cent, the typical player shrinks, though the odds have not changed at all.

## The average player doesn’t exist

Push the stake up and the *average* fortune keeps rising. A very few players end up fabulously rich and drag it upwards. Nearly everyone else is broke. If you only play one life, the typical result matters more than the average one.

## Why insurance makes sense

This also explains why it can be wise to take a bet that loses on average. House insurance costs a little more than it pays back. In return, the one loss you could never recover from can’t happen. For a kettle you can afford to replace, the same bet is just a small loss.

## Three rules of thumb

Have an edge before you bet at all. Keep the stake small next to what you have. And never risk what you can’t come back from.`},
{slug:'does-it-look-random',t:'Does this look random?',q:'Why do real coin tosses look fake, and fake ones look real?',p:['fake-flips','longest-streak','hot-hand','shuffle-feels-broken','random-you','lucky-manager','lottery-123456','crooked-coin','first-digits'],body:`
Try it. Tap out 50 coin tosses from your head, as randomly as you can.

@fig fake

Most people switch sides too often and stop their streaks too early, because a long run doesn’t feel random. Real coins have no such worry. In 100 fair tosses, the longest streak is five or more 97 times in 100, and six or seven is most usual. Teachers use this to spot invented homework at a glance.

It’s also why a music player on shuffle feels broken, and why fans believe so firmly in the hot hand. Real chance is clumpy.

## Is 0101010101 less random than 0110100111?

A fair coin gives both with exactly the same chance. Still, you’d be right to suspect the first one. Only a handful of rows are that tidy, so a coin rarely lands on one, while a person or a machine easily might.

One modern answer to “what is random?” builds on this. A row is random if there is no way to describe it that is shorter than writing it out. “01, five times” is short. Most rows have no shortcut at all.

## Numbers that give themselves away

People who invent figures get caught in a similar way. In many real collections of numbers, such as town populations, river lengths and company accounts, the first digit is 1 about 30 per cent of the time and 9 under 5 per cent. This is Benford’s law.

@fig benford

Inventors spread their first digits too evenly. Accountants use this to decide which books deserve a closer look. It is a hint and not a proof, and it doesn’t work for things like phone numbers, ages or prices.`},
{slug:'better-in-every-group',t:'Better in every group, worse overall',q:'How can the better treatment have the worse results?',p:['simpsons-paradox','seatbelts','ratio-trap'],body:`
In 1986 doctors compared two treatments for kidney stones. Open surgery worked better on small stones, 93 per cent against 87. It worked better on large stones too, 73 per cent against 69. Yet over all patients together, it did *worse*: 78 per cent against 83.

Nobody made a mistake. Large stones are harder to treat, and open surgery was given most of them. It was being marked on a harder exam.

@fig simpson

Send both treatments the same mix of patients and the puzzle disappears. This is called Simpson’s paradox.

## The Berkeley case

In 1973 about 44 per cent of the men applying to graduate school at Berkeley were admitted, and about 35 per cent of the women. It looked like plain bias. Then three researchers went through the figures department by department. In four of the six largest, women were admitted at a *higher* rate. Women had mostly applied to the departments that turned nearly everyone away.

## Which number should you trust?

Not always the split one. If a drug works *by* lowering blood pressure, then comparing only patients who ended up with the same blood pressure would hide the very thing it does.

So ask why the groups are different. If the difference came first and shaped who got what, compare like with like. If it was caused by the treatment itself, look at the whole. The table can’t tell you which. You have to know the story behind it.`},
{slug:'the-long-gap',t:'Why you always meet the big ones',q:'Why is your bus always late, your class always full and your friends more popular than you?',p:['why-the-bus-takes-so-long','flat-hunting','meet-a-child','lost-boarding-pass','friends-of-friends','class-size'],body:`
Buses run every ten minutes on average. You turn up at a random moment. You’d expect to wait five. You usually wait longer, and it isn’t bad luck.

@fig bus

Buses bunch. If they come in pairs, 2 minutes apart and then 18, the average gap is still ten. But the long gaps take up most of the clock. Nine times out of ten you arrive during one of those, and your average wait is over eight minutes.

## The full classroom

A college has one lecture course of 200 students and seven seminars of 20. It truthfully reports an average class size of 42.5. Ask the students how big their class is and the average answer is 126. Both are right. The big class just has more people in it to answer.

## Your friends are more popular than you

On average, people’s friends have more friends than they do. Someone with a hundred friends turns up on a hundred lists. Someone with two turns up on two.

## The question to ask

Whenever you hear an average, ask: average over *what*? Over buses, or over moments of waiting? Over classes, or over students? Trouble starts when somebody answers one question and you hear the other.`},
{slug:'hats-and-e',t:'Hats, and a number called e',q:'Why does the same 37 per cent keep turning up?',p:['hats','one-in-a-million','nobody-wins','flat-hunting','lucky-manager'],body:`
A cloakroom attendant hands back the hats completely at random. How often does nobody get their own?

With two guests, half the time. With three, a third. With four, three-eighths. Then something odd happens: the answer stops moving. With ten guests or ten thousand, it is just under 37 per cent.

@fig hatmatch

More guests means more people who might get their own hat. It also means that each one is less likely to. The two changes cancel almost perfectly. On average exactly one guest gets their own hat, however big the party.

## One on average, none a third of the time

The same number appears whenever there are very many chances, each very small, that add up to one on average. A lottery with a million tickets at a million to one has no winner 37 per cent of the time. Something with a one in a million chance today will miss a city of a million people altogether on 37 days in 100.

“One on average” means that sometimes there are two or three. Those have to be balanced by times with none.

## Where it comes from

Put 100 coins in a bank that pays 100 per cent a year and you will have 200. Ask for the interest twice a year, 50 per cent each time, and you will have 225. Every month: 261. Every second: 271.83, and there it stops. That number, 2.71828…, is called *e*. It is what growth reaches when it happens all the time.

Run the same thing backwards, with a tiny chance of loss again and again, and you are left with 1 divided by *e*. That is 36.8 per cent.

## Choosing a flat

It turns up once more in a place you wouldn’t expect. If you must see flats one at a time and decide on the spot, look at the first 37 per cent without taking any, and then take the next one that beats them all. You’ll get the very best one about 37 per cent of the time.`},
{slug:'what-probability-is',t:'What is a probability, really?',q:'Is a chance a fact about the world, or about what we know?',p:['coin-toss','loaded-coin','chance-of-rain','drawing-pin','sleeping-beauty','random-you','three-prisoners','rolling-six'],body:`
“The chance of rain is 30 per cent.” Is that something about the sky, or something about the forecaster?

People have argued over this for 350 years, and nobody disputes the arithmetic. They dispute what the numbers are *about*. Each answer is right about something and stuck on something else.

## It’s how often

Insurers use probability this way: out of all the people like you, how many claim? But people like you in what way? Your age, your street and your habits put you in many groups at once, each with its own figure. Nobody can say which one is really yours.

## It’s how strongly you believe

Then can’t you believe anything you like? No. Suppose Asha thinks a ticket paying 100 if it rains is worth 60, and a ticket paying 100 if it stays dry is worth 50. Sell her both. She pays 110, and gets back exactly 100 whatever the weather does.

@fig dutch

If your chances don’t add up, somebody can sell you a certain loss. If they do add up, nobody can. That is why beliefs have to follow the same rules as dice.

## It’s hidden in the thing

Surely a coin’s one half is a fact about the coin? Here is something strange. Start with a red ball and a blue ball in a bag. Draw one, put it back, and add another of the same colour. Keep going.

@fig urn

Every run settles down to a steady share of red, just as if each bag had been given a fixed bias at the start. It hadn’t. The bias grew out of the first few draws. Yet no test you could run on the draws would tell you so.

## But a coin toss isn’t random at all

It obeys the laws of motion. Know the speed and the spin exactly and you’d know how it lands. The one half comes from us: no hand can repeat a toss closely enough, and the tiniest difference flips the result.

When researchers had 48 people toss coins 350,757 times, the coins landed the way they had started 50.8 per cent of the time. It’s a very slight wobble that you’d never notice. “Fair” was always a very good approximation.

## So which is it?

It depends on the question. How many policies will claim? Count how often. Will this atom decay within the hour? That seems to be a fact about the atom. Was the defendant there? That is a belief, and it should answer to the evidence. The mathematics is the same for all three. Trouble starts when a number of one kind is read as another.`}];
