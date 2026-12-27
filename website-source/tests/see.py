import os;SITE=os.path.abspath(os.path.join(os.path.dirname(__file__),'..','dist'))+'/'
# steps through the four animations and walks the path of ten
from playwright.sync_api import sync_playwright as P
U='file://'+SITE;er=[]
with P() as pw:
    b=pw.chromium.launch()
    # every step, forwards and back, with quick clicking, a resize in the middle and the last step's own controls
    READY="()=>document.querySelector('.walk span').textContent"
    for w,sch,mo in((390,'light','no-preference'),(1100,'dark','no-preference'),(390,'light','reduce')):
        for i in('monty','rare-illness','birthday','hundred-prisoners','seven-shuffles'):
            g=b.new_page(viewport={'width':w,'height':900},color_scheme=sch,reduced_motion=mo);g.on('pageerror',lambda e:er.append(i+' '+str(e)))
            g.goto(U+'puzzles/'+i+'.html');g.click('#gskip');g.click('#tell');g.wait_for_timeout(300);n=int(g.evaluate(READY).split()[-1])
            for _ in range(n-1):g.click('.walk .btn');g.wait_for_timeout(90)
            assert g.evaluate(READY).startswith(f'{n} of'),i
            for _ in range(n-1):g.click('.walk .line');g.wait_for_timeout(40)
            assert g.evaluate(READY).startswith('1 of'),i
            for k in range(n-1):
                g.click('.walk .btn');g.wait_for_timeout(350)
                if k==1:g.set_viewport_size({'width':w-30,'height':900});g.wait_for_timeout(200);assert g.evaluate(READY).startswith('3 of'),i
            if g.locator('.extra input').count():
                for v in(0,3,99,5):g.evaluate("v=>{const r=document.querySelector('.extra input');r.value=v;r.dispatchEvent(new Event('input'))}",v);g.wait_for_timeout(60)
            if g.locator('.over:visible').count():
                for _ in range(4):g.click('.walk .btn');g.wait_for_timeout(120)
            g.wait_for_timeout(2600);assert g.evaluate('document.documentElement.scrollWidth<=innerWidth'),i
            if g.locator('.figs div').count():print(w,mo[:6],i,g.inner_text('.figs').replace('\n',' '),'|',g.inner_text('.said')[:70])
            (g.locator('.over:visible').first if g.locator('.over:visible').count() else g.locator('.walk .btn')).click();assert g.evaluate(READY).startswith('1 of'),i;g.close()
    for w in(390,1280):
        c=b.new_context(viewport={'width':w,'height':860},reduced_motion='reduce');g=c.new_page();g.on('pageerror',lambda e:er.append(str(e)))
        g.goto(U+'index.html');g.wait_for_timeout(200);g.screenshot(path=f'/tmp/p0-{w}.png');assert g.locator('#dots .next').count()==10
        g.click('#begin');g.wait_for_timeout(200);g.screenshot(path=f'/tmp/p1-{w}.png',full_page=True);g.click('#begin')
        for n in range(10):
            g.wait_for_timeout(120);assert f'{n+1} of the first ten' in g.inner_text('#steps'),g.inner_text('#steps')
            if n==0:g.screenshot(path=f'/tmp/p2-{w}.png')
            g.click('#gskip');g.click('#tell')
            if n==3:
                g2=c.new_page();g2.goto(U+'index.html');print(g2.inner_text('#begin'),'|',g2.inner_text('#tally'));g2.goto(U+'start.html');print(g2.inner_text('#begin'),g2.inner_text('#far'));g2.screenshot(path=f'/tmp/p3-{w}.png');g2.close()
            g.locator('#onward a').first.click()
        g.wait_for_timeout(200);assert 'start.html' in g.url;g.screenshot(path=f'/tmp/p4-{w}.png');g.goto(U+'index.html');print(g.inner_text('#begin'),'|',g.inner_text('#tally'))
        g.goto(U+'puzzles/monty.html');print(g.inner_text('#steps').replace('\n',' '))
    print('errors',er)
