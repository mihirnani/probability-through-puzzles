/* "Read more" links, for puzzles with a well-known name: [the name, the address, the place, a warning if it's hard going].
   Keep these few. Open a link and check it before adding it. */
const W='https://en.wikipedia.org/wiki/',S='https://plato.stanford.edu/entries/';
const wiki=(name,page)=>[name,W+page,'Wikipedia'],sep=(name,page)=>[name,S+page+'/','the Stanford Encyclopedia of Philosophy','A longer, harder read.'];
export const MORE={
monty:wiki('the Monty Hall problem','Monty_Hall_problem'),
birthday:wiki('the birthday problem','Birthday_problem'),
'two-envelopes':wiki('the two envelopes problem','Two_envelopes_problem'),
'simpsons-paradox':wiki('Simpson’s paradox','Simpson%27s_paradox'),
'rude-dates':wiki('Berkson’s paradox','Berkson%27s_paradox'),
'friends-of-friends':wiki('the friendship paradox','Friendship_paradox'),
'hundred-prisoners':wiki('the 100 prisoners problem','100_prisoners_problem'),
'needle-and-floor':wiki('Buffon’s needle','Buffon%27s_needle_problem'),
'jar-auction':wiki('the winner’s curse','Winner%27s_curse'),
'dna-match':wiki('the prosecutor’s fallacy','Prosecutor%27s_fallacy'),
'losing-games-win':wiki('Parrondo’s paradox','Parrondo%27s_paradox'),
boxes:wiki('Bertrand’s box paradox','Bertrand%27s_box_paradox'),
'numbered-taxis':wiki('the German tank problem','German_tank_problem'),
'first-digits':wiki('Benford’s law','Benford%27s_law'),
'flat-hunting':wiki('the secretary problem','Secretary_problem'),
linda:wiki('the conjunction fallacy, or the Linda problem','Conjunction_fallacy'),
'old-houses':wiki('survivorship bias','Survivorship_bias'),
'st-petersburg':sep('the St. Petersburg paradox','paradox-stpetersburg')};
export const MOREX={'what-probability-is':sep('','probability-interpret')};
/* the line itself. "known" is false when the puzzle already gives the name */
export const line=([name,url,place,hard],known)=>`${known?`This is known as ${name}. `:''}<a href="${url}" target="_blank" rel="noopener">Read more ${place==='Wikipedia'?'on':'in'} ${place}</a>.${hard?' '+hard:''}`;
