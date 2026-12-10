# Вырезает маджентовый фон: temp/*.jpg -> img/<id>.webp (прозрачный, до 520px)
import glob,numpy as np
from PIL import Image
from scipy import ndimage as ndi
M={'socks':'01','tshirt':'02','toys':'03','kland':'05','travel':'06','pasta':'07','buckwheat':'08','soap':'09','antistat':'10','energy':'11','tea':'12','bar':'13','milk':'14','shampoo':'15','cream':'16','paste':'17','aroma':'19','balls':'20','game':'21','slippers':'22','bedding':'23','pillow':'25','iplug':'28','nokia':'1796934715132','car':'1796934720573'}
for k,n in M.items():
    f=glob.glob(f'temp/{n}_*.jpg')+glob.glob(f'temp/{n}.jpg')
    im=Image.open(f[0]).convert('RGB')
    if k=='car':
        a=np.asarray(im);w=np.where(a.mean((1,2))>240)[0];im=im.crop((0,0,im.width,int(w[0])-4)) if len(w) else im
    a=np.asarray(im).astype(float)/255;r,g,b=a[...,0],a[...,1],a[...,2]
    bg=(r>.3)&(g<.45*r)&(b>.2)&(r>b)&((r-g)>.25)
    lab,_=ndi.label(bg);e=set(lab[0])|set(lab[-1])|set(lab[:,0])|set(lab[:,-1]);e.discard(0)
    sz=np.bincount(lab.ravel());big={i for i in range(1,len(sz)) if sz[i]>250};m=np.isin(lab,list(e|big));near=ndi.binary_dilation(m,iterations=3)
    m=ndi.binary_dilation(m,iterations=1)
    al=ndi.gaussian_filter((~m).astype(float),.9)
    out=a.copy();sp=near&~m
    out[...,0]=np.where(sp,np.minimum(r,np.maximum(g,b)+.12),r)
    rgba=np.dstack([out,al]);img=Image.fromarray((rgba*255).astype('uint8'),'RGBA')
    bb=img.getchannel('A').point(lambda v:255 if v>12 else 0).getbbox();img=img.crop(bb)
    img.thumbnail((520,520));img.save(f'img/{k}.webp',quality=82,method=6)
