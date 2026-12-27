import os;SITE=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','dist'))+'/'
from playwright.sync_api import sync_playwright as P
import glob,re,os
D=SITE;pages=['index.html','start.html','puzzles.html','introduction.html','about.html']+['puzzles/'+os.path.basename(f) for f in sorted(glob.glob(D+'puzzles/*'))[::7]]+['explainers/'+os.path.basename(f) for f in sorted(glob.glob(D+'explainers/*'))]
ids=None
with P() as pw:
    b=pw.chromium.launch();er=[]
    for w,h,dark in[(1280,900,0),(375,760,0),(375,760,1)]:
        g=b.new_page(viewport={'width':w,'height':h},color_scheme='dark' if dark else 'light',reduced_motion='reduce');g.on('pageerror',lambda e:er.append(str(e)));g.on('requestfailed',lambda r:er.append(r.url))
        for p in pages:
            g.goto('file://'+D+p);g.wait_for_timeout(250)
            if not ids and p=='puzzles.html':ids=set(g.evaluate('ALL.map(p=>p.id)'))
            sw=g.evaluate('document.documentElement.scrollWidth')
            if sw>w:er.append(f'{p} wide {sw}')
            for f in g.query_selector_all('.fig'):
                for x in f.query_selector_all('button'):x.click()
                for r in f.query_selector_all('input'):
                    for v in(r.get_attribute('min'),r.get_attribute('max'),r.get_attribute('value')):r.evaluate('(e,v)=>{e.value=v;e.dispatchEvent(new Event("input",{bubbles:true}))}',v)
                t=f.inner_html()
                if re.search('NaN|undefined|Infinity',t):er.append(p+' '+f.get_attribute('data-fig'))
                if len(f.query_selector('.out').inner_html())<40:er.append('empty '+p)
            if not(dark and p!='introduction.html'):g.screenshot(path=f'/tmp/shot-{w}{"d" if dark else ""}-{p.replace("/","_")}.png',full_page=True)
            for a in g.evaluate('[...document.querySelectorAll("a[href]")].map(a=>a.href)'):
                f,_,q=a.replace('file://','').partition('#')
                f=f.split('?')[0]
                if not a.startswith('http') and not os.path.exists(f):er.append(p+' dead '+a)
                if q and ids and q not in ids and False:er.append('dead # '+a)
        g.goto('file://'+D+'introduction.html');
    print(g.evaluate('document.fonts.ready.then(()=>[...document.fonts].map(f=>f.family+f.weight+f.status).join())'))
    print('errors',set(er));b.close()
