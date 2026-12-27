import os;SITE=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','dist'))+'/'
# day and night mode: the button, remembering it, following the device
from playwright.sync_api import sync_playwright as P
U='file://'+SITE;er=[];BG="getComputedStyle(document.body).backgroundColor+' '+(getComputedStyle(document.documentElement).colorScheme)"
with P() as pw:
    b=pw.chromium.launch()
    for sysm in('light','dark'):
        c=b.new_context(viewport={'width':1280,'height':820},color_scheme=sysm);g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)))
        g.goto(U+'index.html');a=g.evaluate(BG);l=g.get_attribute('#mode','title');g.click('#mode');n=g.evaluate(BG);assert a!=n
        g.goto(U+'puzzles/monty.html');assert g.evaluate("getComputedStyle(document.documentElement).colorScheme")==('dark' if sysm=='light' else 'light')
        g.click('#gskip');g.click('#tell');g.wait_for_timeout(300);P1=g.evaluate("document.querySelector('#see canvas').toDataURL()");g.click('#mode');g.wait_for_timeout(300);assert P1!=g.evaluate("document.querySelector('#see canvas').toDataURL()"),'animation did not recolour'
        assert g.evaluate('localStorage.ptpMode')is None;g.emulate_media(color_scheme='dark' if sysm=='light' else 'light');assert g.evaluate("matchMedia('(prefers-color-scheme:dark)').matches")==(sysm=='light')
        print('device',sysm,'| first',a,'| after button',n,'|',l,'| then:',g.get_attribute('#mode','title'))
    for w in(320,350,375,390,480,620,768):
        g=b.new_page(viewport={'width':w,'height':700})
        for p in('index.html','puzzles/birthday.html','explainers/pairs.html'):
            g.goto(U+p);r=g.evaluate("[document.documentElement.scrollWidth,document.querySelector('#mode').getBoundingClientRect().right,document.querySelector('.mark').getBoundingClientRect().right,document.querySelector('#nav a:nth-of-type(2)').getBoundingClientRect().left]")
            if r[0]>w or r[1]>w or r[2]>r[3]+1:er.append((w,p,r))
        g.screenshot(path=f'/tmp/m{w}.png')
    print('errors',er)
