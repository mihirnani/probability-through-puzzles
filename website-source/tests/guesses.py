import os;SITE=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','dist'))+'/'
# the guess: nothing is chosen until the reader acts, and chances can be typed several ways
from playwright.sync_api import sync_playwright as P
U='file://'+SITE;er=[]
with P() as pw:
    b=pw.chromium.launch();c=b.new_context(viewport={'width':390,'height':800},reduced_motion='reduce');g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)))
    ids=[]
    g.goto(U+'puzzles.html');ids=g.evaluate("ALL.filter(p=>p.g[0]!=='c').map(p=>p.id)")
    for i in ids:
        g.goto(U+'puzzles/'+i+'.html');assert g.is_disabled('#gok') and g.input_value('#gtx')=='',i
        assert g.evaluate('document.documentElement.scrollWidth<=innerWidth'),i
    g.goto(U+'puzzles/friends-together.html')
    for t in['1/6','1 in 6','1 out of 6','17%','17','0.17','.17','0,17','17 percent','100','0','1','0.5%','120','1/0','abc','5/4','1/','','1 / 6']:
        g.fill('#gtx',t);print(repr(t).ljust(14),'ok ' if g.is_enabled('#gok') else 'no ',g.inner_text('#gout'),'| slider',g.input_value('#gin'))
    g.fill('#gtx','1/6');g.press('#gtx','Enter');print(g.inner_text('#yours'));g.click('#tell');print(g.inner_text('#whybox h2 >> nth=0'),'|',[x.replace('\n',' ') for x in g.locator('.cmp').all_inner_texts()]);assert g.evaluate('document.documentElement.scrollWidth<=innerWidth')
    g.reload();print('after reload:',g.inner_text('#yours'))
    g.goto(U+'puzzles/birthday.html?ten');bb=g.locator('#gin').bounding_box();g.mouse.click(bb['x']+bb['width']/2,bb['y']+bb['height']/2);print('tap the middle:',g.input_value('#gtx'),g.is_enabled('#gok'))
    g.goto(U+'puzzles/record-years.html');
    for t in['5','1,000','x']:g.fill('#gtx',t);print(t,g.inner_text('#gout'),g.is_enabled('#gok'))
    g.focus('#gin');g.keyboard.press('ArrowRight');print('arrow key:',g.input_value('#gtx'),g.is_enabled('#gok'))
    g.goto(U+'puzzles.html?ten#monty');g.wait_for_timeout(300);print('old link goes to',g.url.split('/')[-1],'|',g.title())
    g.goto(U+'puzzles.html');print(g.inner_text('#score'),'|',g.inner_text('#go'))
    print('errors',er)
