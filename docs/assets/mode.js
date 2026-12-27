/* day and night. Follows the device until the reader presses the button. Loaded in <head>, so a page never flashes the wrong colour */
{
const root=document.documentElement,sys=matchMedia('(prefers-color-scheme:dark)');
const saved=()=>{try{const m=localStorage.ptpMode;return m==='dark'||m==='light'?m:''}catch{return''}};
const dark=()=>(root.dataset.mode||(sys.matches?'dark':'light'))==='dark';
const apply=m=>{const was=dark();if(m)root.dataset.mode=m;else delete root.dataset.mode;label();if(was!==dark())dispatchEvent(new Event('modechange'))};
const label=()=>{const b=document.getElementById('mode');if(b)b.title=b.ariaLabel=dark()?'Switch to day mode':'Switch to night mode'};
apply(saved());
addEventListener('DOMContentLoaded',()=>{label();document.getElementById('mode').onclick=()=>{
  const want=dark()?'light':'dark',m=(want==='dark')===sys.matches?'':want;/* choosing what the device already does means following it again */
  try{if(m)localStorage.ptpMode=m;else delete localStorage.ptpMode}catch{}apply(m)}});
sys.addEventListener('change',()=>{label();if(!root.dataset.mode)dispatchEvent(new Event('modechange'))});
addEventListener('storage',e=>{if(e.key==='ptpMode')apply(saved())});addEventListener('pageshow',e=>{if(e.persisted)apply(saved())});
}
