import os;SITE=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','dist'))+'/'
from playwright.sync_api import sync_playwright as P
from PIL import Image
import json
with P() as pw:
    b=pw.chromium.launch(args=['--allow-file-access-from-files']);g=b.new_page(viewport={'width':375,'height':760});er=[]
    g.route('**/fonts.*/**',lambda r:r.abort())
    now=['']
    g.on('pageerror',lambda e:er.append(now[0]+': '+str(e)[:200]))
    U='file://'+SITE+'puzzles.html'
    g.goto(U,wait_until='domcontentloaded');g.wait_for_timeout(300);g.screenshot(path='/tmp/h0.png')
    ids=g.evaluate('ALL.map(p=>p.id)');wide=[];shots=[]
    for n,i in enumerate(ids):
        now[0]=i
        g.goto('file://'+SITE+'puzzles/'+i+'.html',wait_until='domcontentloaded');g.wait_for_timeout(60)
        if n%9==0:g.screenshot(path=f'/tmp/g{n}.png')
        g.evaluate("(()=>{const s=document.querySelector('#gin');if(s){s.value=(+s.min+ +s.max)/3;s.dispatchEvent(new Event('input'))}(document.querySelector('#gok')||document.querySelector('#g0')).click()})()");g.wait_for_timeout(20)
        for k in range(14 if i!='flat-hunting' else 25):
            g.evaluate("""k=>{const a=[...document.querySelectorAll('#acts button')],t=[...document.querySelectorAll('#board button:not(:disabled)')];
              if(a.length)a[k%a.length].click();else if(t.length)t[k%t.length].click()}""",k)
            g.wait_for_timeout(8)
        w=g.evaluate("[document.documentElement.scrollWidth,Math.max(0,...[...document.querySelectorAll('#board *')].map(e=>e.getBoundingClientRect().right))]")
        if w[0]>375 or w[1]>376:wide.append((i,w))
        g.wait_for_timeout(350);g.screenshot(path=f'/tmp/s{n}.png')
        g.evaluate("document.querySelector('[data-n=\"1000\"]').click()");g.wait_for_timeout(30)
        g.evaluate("document.querySelector('#tell')?.click()");
        txt=g.evaluate("document.querySelector('#puzzle').innerText")
        for bad in('undefined','NaN','[object','Infinity'):
            if bad in txt:er.append(f'{i}: text {bad}')
        if not g.evaluate("document.querySelector('#mine b')!==null"):er.append(i+': nothing recorded')
    print('errors',er);print('wide',wide)
    now[0]='home';g.goto(U);g.wait_for_timeout(200);g.screenshot(path='/tmp/h1.png');print(g.inner_text('#score'),g.evaluate('document.documentElement.scrollWidth'))
    b.close()
for part in range(4):
    o=Image.new('RGB',(9*188,3*380))
    for j in range(27):
        n=part*27+j
        if n<108:o.paste(Image.open(f'/tmp/s{n}.png').convert('RGB').resize((186,377)),(j%9*188,j//9*380))
    o.save(f'/tmp/c{part}.png')
