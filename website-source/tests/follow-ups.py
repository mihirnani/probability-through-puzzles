import os,json,subprocess;SITE=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','dist'))+'/'
from playwright.sync_api import sync_playwright as P
from PIL import Image
D='file://'+SITE+'puzzles.html';D2='file://'+SITE+'puzzles/'
with P() as pw:
    b=pw.chromium.launch();I=[];er=[]
    for w,sch in((390,'light'),(1100,'light'),(390,'dark')):
        g=b.new_page(viewport={'width':w,'height':900},color_scheme=sch,reduced_motion='reduce');g.on('pageerror',lambda e:er.append(str(e)))
        g.goto(D);ids=json.loads(subprocess.run(['node','-e','eval(require("fs").readFileSync(process.argv[1],"utf8")+";console.log(JSON.stringify(Object.keys(AGAIN)))")',SITE+'../again.js'],capture_output=True,text=True).stdout)
        for i in ids:
            g.goto('about:blank');g.goto(D2+i+'.html');g.click('#gskip');g.click('#tell');ok=g.evaluate('PAGE.again[2]')
            if i=='monty':
                g.evaluate("document.querySelector('#nav').style.position='static'");g.locator('#again').screenshot(path='/tmp/x.png');I.append(Image.open('/tmp/x.png').convert('RGB'))
            g.locator('.choose button').nth((ok+1)%3 if i in('monty','birthday') else ok).click()
            assert g.locator('.choose .yes').count()==1 and g.locator('#reply p').count()==2,i
            assert g.evaluate("document.documentElement.scrollWidth<=innerWidth"),i
            if i in('monty','rare-illness'):
                g.evaluate("document.querySelector('#nav').style.position='static'");g.locator('#again').screenshot(path='/tmp/x.png');I.append(Image.open('/tmp/x.png').convert('RGB'))
        g.goto('about:blank');g.goto(D2+'monty.html');assert g.locator('.choose .no').count()==1;g.click('#retry');assert g.locator('.choose button:disabled').count()==0
        g.click('.choose button');g.goto('about:blank');g.goto(D2+'coins.html');print(g.locator('#again').count())
    print(ids,er);o=Image.new('RGB',(sum(i.width+14 for i in I),max(i.height for i in I)),'#888');x=0
    for i in I:o.paste(i,(x,0));x+=i.width+14
    o.save('/tmp/AG.png')
