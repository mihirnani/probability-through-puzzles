# Only needed if you change the fonts. Needs Python and: pip install fonttools
import subprocess,base64,re,os
P='fonts/original/texgyrepagella-%s.otf';I='fonts/original/Inter-%s.otf'
u='U+0020-017F,U+2010-2026,U+2030-203A,U+20AC,U+20B9,U+2190-2193,U+2212,U+2248,U+2260,U+2264,U+2265,U+03C0,U+2660-2666,U+00D7'
os.makedirs('fonts/built',exist_ok=True);css=''
for fam,src,w,st in[('Pagella',P%'regular',400,'normal'),('Pagella',P%'italic',400,'italic'),('Pagella',P%'bold',700,'normal'),('Inter',I%'Regular',400,'normal'),('Inter',I%'Medium',500,'normal'),('Inter',I%'SemiBold',600,'normal')]:
    o=f'fonts/built/{fam}-{w}{"i" if st=="italic" else ""}.woff'
    subprocess.run(['pyftsubset',src,'--unicodes='+u,'--flavor=woff','--layout-features=kern,liga,onum,lnum,tnum,calt,ccmp,locl,mark','--output-file='+o],check=True)
    css+=f"@font-face{{font-family:{fam};font-weight:{w};font-style:{st};font-display:swap;src:url(data:font/woff;base64,{base64.b64encode(open(o,'rb').read()).decode()}) format('woff')}}\n"
open('fonts/fonts.css','w').write('/* TeX Gyre Pagella (GUST Font License) and Inter (SIL Open Font License), built in so the site works offline. The same files are in fonts/. */\n'+css)
