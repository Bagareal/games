import numpy as np, cv2, base64, io, pathlib
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage
from playwright.sync_api import sync_playwright
# Card mockup of the Shadow category (not in the game yet). Needs numpy, opencv, scipy, pillow, playwright.
A=pathlib.Path(__file__).resolve().parent.parent; G=A.parent; U=str(A/'shadow')+'/'
def uri(im,fmt='PNG'):
    b=io.BytesIO(); im.save(b,fmt); return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
def cut(f):
    a=np.array(Image.open(U+f).convert('RGB')).astype(np.float32); m=a.max(2)
    solid=ndimage.binary_fill_holes(ndimage.binary_closing(m>30,iterations=4))
    solid=cv2.GaussianBlur(ndimage.binary_erosion(solid,iterations=3).astype(np.float32),(0,0),3)
    al=np.maximum(np.clip((m-5)/45,0,1),solid)
    rgb=np.clip(a/np.maximum(al,0.25)[...,None],0,255)
    rgb=np.where(solid[...,None]>0.5,a,rgb)
    im=Image.fromarray(np.dstack([rgb,al*255]).astype(np.uint8),'RGBA')
    return im.crop(im.getchannel('A').point(lambda v:255 if v>110 else 0).getbbox())
# cornice Ombra: Luce in alto a sinistra, Notte in basso a destra
L=Image.open(G/'img/deck_l.webp').convert('RGBA'); N=Image.open(G/'img/deck_n.webp').convert('RGBA')
w,h=L.size; mk=Image.new('L',(w,h),0); ImageDraw.Draw(mk).polygon([(w,0),(w,h),(0,h)],fill=255)
frame=Image.composite(N,L,mk.filter(ImageFilter.GaussianBlur(20)))
order=[f'giacomo-level-{i}.jpg' for i in range(1,5)]
stats=[(2,0,4),(3,0,5),(4,0,6),(5,1,7)]
def card(i):
    n=1 if i<2 else 2
    a,r,hp=stats[i]
    pips='<i><b class="half">M</b></i>'*2+'<i><b class="any">M</b></i>'
    return f'''<div class="card tp"><img class="tpl" src="{uri(frame)}"><div class="art"><img src="{uri(cut(order[i]))}"></div>
<div class="pips">{pips}</div><div class="nm"><span>Giacomo</span></div><div class="lv">Livello {i+1}</div>
<div class="ds"><p>Quando para, chi attacca perde {n} ATK.<br><span style="color:#ffe266">◀ Lato Luce: +{n} HP</span><br><span style="color:#c9a0ff">Lato Notte: +{n} ATK ▶</span></p></div>
<span class="st a">{a}</span><span class="st r">{r}</span><span class="st h">{hp}</span></div>'''
css=(G/'style.css').read_text()+(G/'deck.css').read_text()
css=__import__('re').sub(r'@font-face\{[^}]*\}','',css)
fonts=''.join(f"@font-face{{font-family:{n};font-weight:100 900;src:url(data:font/woff2;base64,{base64.b64encode((G/'fonts'/f).read_bytes()).decode()})}}" for n,f in [('Cin','cinzel.woff2'),('Ale','alegreya.woff2')])
pip=uri(Image.open(G/'img/deck_pip.webp'))
css=css.replace('url(img/deck_pip.webp)',f'url({pip})')
def page(inner,W,H,out):
    html=f'''<!doctype html><meta charset="utf-8"><style>{css}{fonts}
html,body{{margin:0;padding:0;background:#0d0d12;width:{W}px;height:{H}px;overflow:hidden;min-height:0;display:block}}
.card{{--cw:480px;transition:none}}
.pips b.half{{background:linear-gradient(135deg,#f0d63a 0 50%,#7a35d6 50% 100%);color:#000b;text-shadow:none}}
.card.tp .art{{left:11%;width:78%;top:10.4%;height:47%}}
.wrap{{display:flex;flex-wrap:wrap;gap:24px;padding:24px}}</style><div class="wrap">{inner}</div>'''
    with sync_playwright() as p:
        b=p.chromium.launch(); pg=b.new_page(viewport={'width':W,'height':H}); pg.set_content(html); pg.wait_for_timeout(800); pg.screenshot(path=out); b.close()
page(card(0),528,768,str(A/'mockups'/'shadow-giacomo-level-1.png'))
page(''.join(card(i) for i in range(4)),1032,1512,str(A/'mockups'/'shadow-giacomo-cards.png'))
