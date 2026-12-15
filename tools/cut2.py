# Вырезает фон у ящика, кубков, контейнеров и вилок-«рук»: загрузки -> img/*.webp
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
U='/mnt/user-data/uploads/'
def cut(f,relax=False):
    im=Image.open(U+f).convert('RGB');a=np.asarray(im).astype(float)/255;r,g,b=a[...,0],a[...,1],a[...,2]
    bg=(r>.3)&(g<.45*r)&(b>.2)&(r>b)&((r-g)>.25)
    if relax:
        x=np.arange(a.shape[1])[None,:];bg|=((r-g)>.08)&(g<.5*r)&(b>.04)&(np.abs(x-a.shape[1]//2)>420)
    lab,_=ndi.label(bg);e=set(lab[0])|set(lab[-1])|set(lab[:,0])|set(lab[:,-1]);e.discard(0)
    sz=np.bincount(lab.ravel());big={i for i in range(1,len(sz)) if sz[i]>400}
    m=np.isin(lab,list(e|big));near=ndi.binary_dilation(m,iterations=3);m=ndi.binary_dilation(m,iterations=1)
    al=ndi.gaussian_filter((~m).astype(float),.9);out=a.copy();sp=near&~m
    out[...,0]=np.where(sp,np.minimum(r,np.maximum(g,b)+.12),r)
    return Image.fromarray((np.dstack([out,al])*255).astype('uint8'),'RGBA')
def save(img,name,w=None,h=None):
    img=img.crop(img.getchannel('A').point(lambda v:255 if v>12 else 0).getbbox())
    if w:img=img.resize((w,round(img.height*w/img.width)),Image.LANCZOS)
    else:img.thumbnail((520,520))
    img.save(f'img/{name}.webp',quality=82,method=6);return img
for f,n in [('84','fk1'),('83','fk3'),('82','fk5'),('81','fk10'),('80','fk15'),('79','fk10k'),('78','fk100k')]:save(cut(f+'.png'),n)
save(cut('86.png'),'crate',w=900)
P=cut('85.png',True);A=np.asarray(P.getchannel('A'))>128
rows=np.where(A.any(1))[0];cols=A.any(0);mid=A.shape[1]//2
# щель между вилками: ближайший к середине пустой столбец
l=max(i for i in range(mid) if cols[i]);rt=min(i for i in range(mid,len(cols)) if cols[i])
print('tips',l,rt,'size',P.size)
y0,y1=rows[0],rows[-1]+1
# ограничим высоту окрестностью вилок: только пиксели вокруг оси
ax=np.where(A[:,l-6:l].any(1))[0];cy=int(ax.mean());print('axis',cy)
H=int(P.height*.30);Y0=max(0,cy-H//2);Y1=min(P.height,cy+H//2)
L=P.crop((0,Y0,l+3,Y1));R=P.crop((rt-3,Y0,P.width,Y1))
def tight(i):
    bb=i.getchannel('A').point(lambda v:255 if v>12 else 0).getbbox();return bb
bl,br=tight(L),tight(R);top=min(bl[1],br[1]);bot=max(bl[3],br[3])
L=L.crop((0,top,L.width,bot));R=R.crop((0,top,R.width,bot))
s=.4
for i,n in [(L,'plugL'),(R,'plugR')]:
    i.resize((round(i.width*s),round(i.height*s)),Image.LANCZOS).save(f'img/{n}.webp',quality=82,method=6)
print('AY',(cy-Y0-top)/(bot-top),'L',round(L.width*s),round(L.height*s),'R',round(R.width*s))
