"""Uniqueness app icon (Uniqueness, Founder Academy L1 Training 3), code-drawn in the v6 family, same primitives as render6.py.
Sign: a fingerprint, the mark no one else has. Its ridges (quiet silver) wind around one centre and open, ring after ring,
into a single gap; through the gap runs one gold path, the one line that is yours.
Run: python3 render-uniqueness.py  ->  uniqueness-<theme>.png (1024) and @128 for lunar, lapis, aurum, grayscale."""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
N=1024
def bg(t):
    yy,xx=np.mgrid[0:N,0:N]; g=np.exp(-((xx-330)**2+(yy-280)**2)/(2*480**2))
    if t=='lunar': c0,c1=np.array([8,10,18]),np.array([30,36,54])
    elif t=='aurum': c0,c1=np.array([5,5,7]),np.array([28,22,12])
    else: c0,c1=np.array([214,196,164]),np.array([236,224,200])
    return c0+(c1-c0)*g[...,None]
def comp(img,layers,dark):
    for m,col,k in layers:
        c=np.array(col,float)
        if dark: img=img+m[...,None]*c*k
        else: a=np.clip(m*k,0,1)[...,None]; img=img*(1-a)+c*a
    return Image.fromarray(img.clip(0,255).astype('uint8'))
def mk(segs,w,blur=0):
    L=Image.new('L',(N,N)); dr=ImageDraw.Draw(L)
    for sg in segs: dr.line(sg,fill=255,width=w,joint='curve')
    return np.asarray(L.filter(ImageFilter.GaussianBlur(blur)) if blur else L,dtype=float)/255
GOLD=(255,170,40); WHITE=(255,250,235)
# QUIET (the ridges, silver) and NEON (the one path, gold) per theme
COL={'lunar':((150,162,188),GOLD),'aurum':((196,198,206),(255,196,90)),'lapis':((11,42,90),(196,138,34))}
CX,CY=410,620                     # centre of the fingerprint, low left, so the path has room to rise
DIR=np.radians(42)                # the gap and the path point up and to the right
def ridges():
    segs=[]
    for k,r in enumerate(np.arange(46,640,46)):
        # the gap opens wider ring after ring: the path is narrow at the core and free at the edge
        half=np.radians(7+k*2.6)
        th=np.linspace(DIR+half,DIR+2*np.pi-half,1400)
        wob=1+0.035*np.sin(3*th+k*0.9)+0.02*np.sin(5*th-k)     # a ridge is never a perfect circle
        x=CX+r*wob*1.0*np.cos(th); y=CY-r*wob*1.12*np.sin(th)
        segs.append(list(zip(x,y)))
    return segs
def path():
    t=np.linspace(0,1500,3000); wave=24*np.sin(t/230)*np.clip(t/600,0,1)**2
    x=CX+t*np.cos(DIR)-wave*np.sin(DIR); y=CY-t*np.sin(DIR)-wave*np.cos(DIR)
    return [list(zip(x,y))]
def uniqueness(t):
    dark=t!='lapis'; Q,G=COL[t]; L=[]; rg=ridges(); pa=path()
    if dark:
        L+=[(mk(rg,16,14),Q,0.20),(mk(rg,9),Q,0.62),(mk(rg,3),(235,240,250),0.35)]
        L+=[(mk(pa,36,44),G,0.40),(mk(pa,26,15),G,0.55),(mk(pa,18,4),G,0.65),(mk(pa,11,2),(255,220,150),0.7),(mk(pa,4,1),WHITE,0.9)]
    else:
        L+=[(mk(rg,12,8),Q,0.18),(mk(rg,8),Q,0.78)]
        L+=[(mk(pa,28,30),G,0.25),(mk(pa,16,2),G,1.0),(mk(pa,6,1),(255,238,190),0.9)]
    return comp(bg(t),L,dark)
if __name__=='__main__':
    for t in ['lunar','lapis','aurum']:
        im=uniqueness(t); im.save(f'uniqueness-{t}.png'); im.resize((128,128),Image.LANCZOS).save(f'uniqueness-{t}@128.png')
        if t=='lunar':
            g=im.convert('L').convert('RGB'); g.save('uniqueness-grayscale.png'); g.resize((128,128),Image.LANCZOS).save('uniqueness-grayscale@128.png')
