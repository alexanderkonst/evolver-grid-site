import numpy as np, json, sys
from PIL import Image
from skimage.metrics import structural_similarity as ssim
R=442
pic=Image.open('/home/runner/work/evolver-grid-site/evolver-grid-site/docs/specs/equilibrium/clock/etalon/etalon-2026-12-19-dial.png').convert('RGB')
cx,cy=453.5,450.0
def crop_disc(im,cx,cy,r):
    return im.crop((int(cx-r),int(cy-r),int(cx+r),int(cy+r))).resize((2*R,2*R),Image.LANCZOS)
P=crop_disc(pic,cx,cy,442)
P.save('/tmp/shots/picture-disc.png')
yy,xx=np.mgrid[0:2*R,0:2*R]
dx=(xx-R)/R; dy=(yy-R)/R
rr=np.hypot(dx,dy); ang=(np.degrees(np.arctan2(dx,-dy))%360)
masks={
 'face (guilloche plate, r<0.42)': rr<0.42,
 'moon ring (r .70-.97)': (rr>0.70)&(rr<0.97),
 'week ring (r .45-.68)': (rr>0.45)&(rr<0.68),
 'year ring / rim (r>.97)': (rr>0.97)&(rr<1.0),
 'centre words (|dy|.08-.30, |dx|<.36)': (np.abs(dy)>0.08)&(np.abs(dy)<0.30)&(np.abs(dx)<0.36),
 'emblem (r<.14)': rr<0.14,
 'wordmark (ang 5-65, r .62-.85)': (ang>5)&(ang<65)&(rr>0.62)&(rr<0.85),
 'whole disc': rr<1.0,
}
def gray(im): return np.asarray(im.convert('L'),dtype=float)/255
gp=gray(P)
Pa=np.asarray(P,dtype=float)
out={}
for sha in ['64e31f0','f6c463e','c83d363','main']:
    im=Image.open(f'/tmp/shots/{sha}-equilibrium-1280-stage.png').convert('RGB').resize((2*R,2*R),Image.LANCZOS)
    g=gray(im)
    s,smap=ssim(gp,g,data_range=1.0,win_size=11,full=True)
    d={k:round(float(smap[m].mean()),3) for k,m in masks.items()}
    # mean colour diff within moon/week rings
    d['week ring mean RGB (pic -> render)']=[ [int(v) for v in Pa[masks['week ring (r .45-.68)']].mean(0)], [int(v) for v in np.asarray(im,dtype=float)[masks['week ring (r .45-.68)']].mean(0)] ]
    out[sha]=d
json.dump(out,open('/tmp/shots/ssim.json','w'),indent=1)
names=list(out)
keys=[k for k in out[names[0]] if 'RGB' not in k]
print('%-40s'%'element',*['%8s'%n for n in names])
for k in keys: print('%-40s'%k,*['%8.3f'%out[n][k] for n in names])
for n in names: print(n,out[n]['week ring mean RGB (pic -> render)'])
