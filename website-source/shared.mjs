/* What the website (build.mjs) and the terminal version (../cli) both need. */
import{INTRO,EXP}from'./content.mjs';import{PLUS}from'./plain2.mjs';import{SHORT}from'./ideas.mjs';import{NOTES}from'./notes.mjs';import{MORE,MOREX}from'./more.mjs';
/* the ten to start with, in order */
export const TEN=['birthday','six-in-four','two-hospitals','after-five-heads','rookie-season','backups','rare-illness','monty','rude-dates','up-50-down-40'];
/* more puzzles for each explainer's list */
const ALSO={'does-it-look-random':['seven-shuffles','record-years'],'at-random':['bigger-number'],'how-you-know':['numbered-taxis','bigger-number'],'better-in-every-group':['two-bags','ice-cream','doubled-risk'],'chains-and-backups':['beat-the-champion','quiz-order','dinner-on-time','overbooked'],'more-ways':['seventh-game'],'random-walks':['two-umbrellas'],'what-averages-hide':['quiz-order','surname','average-pay'],'how-much-to-stake':['surname'],'hats-and-e':['record-years'],'who-gets-counted':['numbered-taxis','old-houses','opinion-poll']};
for(const[s,l]of Object.entries(ALSO))EXP.find(e=>e.slug===s).p.push(...l);
/* the longer passages, each placed before its heading */
for(const[s,L]of Object.entries(PLUS)){const e=EXP.find(e=>e.slug===s);if(!e)throw s;for(const[h,t]of L){if(!h){const i=e.body.search(/\n+\*This page is about/);e.body=i<0?e.body.trimEnd()+'\n\n'+t:e.body.slice(0,i)+'\n\n'+t+e.body.slice(i);continue}const k='\n## '+h+'\n';if(!e.body.includes(k))throw s+': '+h;e.body=e.body.replace(k,()=>'\n'+t+'\n'+k)}}
export{INTRO,EXP,SHORT,NOTES,MORE,MOREX};
