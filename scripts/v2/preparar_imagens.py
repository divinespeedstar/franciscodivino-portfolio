import sys, os, io, json
from PIL import Image
D=os.path.expanduser('~/Documents'); C=sys.argv[1]  # pasta com as capturas PNG (scripts/v2/capturas)
OUT=os.path.expanduser('~/Documents/franciscodivino-portfolio/public/v2')
os.makedirs(OUT,exist_ok=True)
log=[]
def save(src, name, width, crop_h=None, top=0, limit=200_000, qmax=82, qmin=40):
    im=Image.open(src).convert('RGB')
    if top: im=im.crop((0,top,im.width,im.height))
    h=int(im.height*width/im.width); im=im.resize((width,h),Image.LANCZOS)
    if crop_h and im.height>crop_h: im=im.crop((0,0,width,crop_h))
    q=qmax
    while True:
        b=io.BytesIO(); im.save(b,'WEBP',quality=q,method=6)
        if b.tell()<=limit or q<=qmin: break
        q-=4
    open(f'{OUT}/{name}.webp','wb').write(b.getvalue())
    log.append(dict(arquivo=f'public/v2/{name}.webp',origem=src.replace(os.path.expanduser('~'),'~'),largura=im.width,altura=im.height,kb=round(b.tell()/1024),q=q))
V=D+'/villa-cosmeticos/video/shots/'; K=D+'/sk-store/research/shots/'; M=D+'/magic-food-studio/public/'
# 02 Sites: desktop longa (1280) + celular longa (600) + internas
save(V+'desktop-home-longa.png','site-villa-desktop',1280)
save(V+'home-longa.png','site-villa-celular',600,crop_h=4200)
save(V+'produto.png','site-villa-produto',600)
save(V+'checkout-pagamento.png','site-villa-checkout',600)
save(K+'pc-1440-full.png','site-sk-desktop',1280,crop_h=3600)
save(K+'mob-390-full.png','site-sk-celular',390,crop_h=3400)
save(K+'mob-sec-categorias.png','site-sk-categorias',390)
save(K+'pc-sec-atacado.png','site-sk-atacado',1280)
save(C+'/brasilmar-home-1440.png','site-brasilmar-desktop',1280,crop_h=3600)
save(C+'/brasilmar-home-390.png','site-brasilmar-celular',600,crop_h=4200)
# 03 Sistemas e apps
save(C+'/peixaria-login-1440.png','sis-peixaria-acesso',1280)
save(C+'/peixaria-acompanhar-390.png','sis-peixaria-acompanhar',600)
save(D+'/peixariatemperoecia/cardapio/2026-11-redesign/web/fa.jpg','sis-peixaria-cardapio-mesa',1400)
save(C+'/brasilmar-shop-390.png','sis-brasilmar-entrar',600)
save(C+'/delacruz-home-390.png','sis-delacruz-inicio',600)
save(C+'/delacruz-home-1440.png','sis-delacruz-desktop',1280)
save(C+'/villab-home-390.png','sis-villab-inicio',600)
save(C+'/villab-home-1440.png','sis-villab-desktop',1280)
# 06 Magic Food
save(M+'screenshots/inicio-celular.jpg','mf-inicio-celular',600)
save(M+'screenshots/criar-foto-celular.jpg','mf-criar-foto-celular',600)
save(M+'screenshots/inicio-computador.jpg','mf-inicio-computador',1280)
for i in (1,3,5):
    save(M+f'landing/scenarios/cenario-{i}-antes.webp',f'mf-cenario-{i}-antes',600,limit=80_000)
    save(M+f'landing/scenarios/cenario-{i}-depois.webp',f'mf-cenario-{i}-depois',600,limit=80_000)
save(M+'landing/hero/burger-before.webp','mf-burger-antes',600,limit=80_000)
save(M+'landing/hero/burger-after.webp','mf-burger-depois',600,limit=80_000)
save(M+'brand/mascote-conversa.webp','mf-mascote-conversa',360,limit=60_000)
# 07 Pessoais
P=os.path.expanduser('~/Documents/franciscodivino-portfolio/arte/adesivos/')
save(P+'folha-kit.png','pessoal-folha-adesivos',1400)
save(P+'teste-estilo.png','pessoal-teste-estilo',800,limit=120_000)

for l in log: print(l['kb'],'KB',l['largura'],'x',l['altura'],'q',l['q'],l['arquivo'],'<-',l['origem'])
