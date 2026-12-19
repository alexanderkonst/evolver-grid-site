"""Leadership app icon (Inspirited Leadership), code-drawn in the v6 family, same primitives as render6.py.
Sign: Dukh and Dux, breath and direction were one word. A soft breath helix (blue) winds around a straight
golden ray (direction, leadership) and narrows into it: past the meeting point there is one line of light.
Run: python3 render-leadership.py  ->  leadership-<theme>.png (1024) and @128 for lunar, lapis, aurum, grayscale."""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
N=1024
def bg(t):
    yy,xx=np.mgrid[0:N,0:N]; g=np.exp(-((xx-330)**2+(yy-280)**2)/(2*480**2))
    if t=='lunar': c0,c1=np.array([8,10,18]),np.array([30,36,54])
    elif t=='aurum': c0,c1=np.array([5,5,7]),np.array([28,22,12])
    else: c0,c1=np.array([214,196,164]),np.array([236,224,200])
    return c0+(c1-c0)*g[...,None]
def mask(pts,w,blur=0):
    L=Image.new('L',(N,N)); ImageDraw.Draw(L).line(pts,fill=255,width=w,joint='curve')
    return np.asarray(L.filter(ImageFilter.GaussianBlur(blur)) if blur else L,dtype=float)/255
def comp(img,layers,dark):
    for m,col,k in layers:
        c=np.array(col,float)
        if dark: img=img+m[...,None]*c*k
        else: a=np.clip(m*k,0,1)[...,None]; img=img*(1-a)+c*a
    return Image.fromarray(img.clip(0,255).astype('uint8'))
def proj(x,y,z,s0,a,b):
    a=np.radians(a); b=np.radians(b)
    X=x*np.cos(a)+z*np.sin(a); Z=-x*np.sin(a)+z*np.cos(a)
    Y=y*np.cos(b)-Z*np.sin(b); return N/2+X*s0, N/2-Y*s0
def rot(px,py,deg):  # tilt the whole sign so the ray rises to the upper right
    r=np.radians(deg); cx=px-N/2; cy=py-N/2
    return N/2+cx*np.cos(r)-cy*np.sin(r), N/2+cx*np.sin(r)+cy*np.cos(r)
def pts(px,py): return list(zip(px,py))
GOLD=(255,170,40); BLUE=(70,170,255); WHITE=(255,250,235)
COL={'lunar':(GOLD,BLUE),'aurum':((255,196,90),(235,235,240)),'lapis':((196,138,34),(11,42,90))}
def leadership(t):
    dark=t!='lapis'; G,B=COL[t]; L=[]
    d=np.array([1,-1])/np.sqrt(2); n=np.array([1,1])/np.sqrt(2)   # along the ray (up-right), and across it
    def at(u,v):  # u along the diagonal, v across it, in px from the centre
        return N/2+u*d[0]+v*n[0], N/2+u*d[1]+v*n[1]
    u=np.linspace(-820,820,4000); ray=pts(*at(u,0*u))
    # breath: a helix seen from the side (two strands, front and back), narrowing into the ray at u0
    u0=150; uh=np.linspace(-820,u0,6000); env=np.clip((u0-uh)/(u0+560),0,1)**0.9
    amp=150*env; ph=2*np.pi*(uh-u0)/230
    front=[];back=[]
    for k in (0,np.pi):
        v=amp*np.sin(ph+k); depth=np.cos(ph+k)
        P=np.array(at(uh,v)).T
        # split into front (depth>0) and back parts so the back is dimmer: depth cue of a helix
        for sel,store in ((depth>=0,front),(depth<0,back)):
            idx=np.where(sel)[0]
            if len(idx)==0: continue
            runs=np.split(idx,np.where(np.diff(idx)!=1)[0]+1)
            store+= [list(map(tuple,P[r])) for r in runs if len(r)>2]
    def mk(segs,w,blur=0):
        Lm=Image.new('L',(N,N)); dr=ImageDraw.Draw(Lm)
        for sg in segs: dr.line(sg,fill=255,width=w,joint='curve')
        return np.asarray(Lm.filter(ImageFilter.GaussianBlur(blur)) if blur else Lm,dtype=float)/255
    hi=tuple(min(255,c//2+128) for c in B)
    if dark:
        L+=[(mk(back,10,10),B,0.35),(mk(back,8),B,0.5)]
        L+=[(mask(ray,34,44),G,0.40),(mask(ray,26,15),G,0.55),(mask(ray,18,4),G,0.65),(mask(ray,11,2),(255,220,150),0.7),(mask(ray,4,1),WHITE,0.9)]
        L+=[(mk(front,20,26),B,0.55),(mk(front,14,7),B,0.75),(mk(front,11),B,1.0),(mk(front,4),hi,0.9)]
    else:
        L+=[(mk(back,6),B,0.45)]
        L+=[(mask(ray,28,30),G,0.25),(mask(ray,16,2),G,1.0),(mask(ray,6,1),(255,238,190),0.9)]
        L+=[(mk(front,12,14),B,0.3),(mk(front,9),B,1.0)]
    return comp(bg(t),L,dark)
if __name__=='__main__':
    for t in ['lunar','lapis','aurum']:
        im=leadership(t); im.save(f'leadership-{t}.png'); im.resize((128,128),Image.LANCZOS).save(f'leadership-{t}@128.png')
        if t=='lunar':
            g=im.convert('L').convert('RGB'); g.save('leadership-grayscale.png'); g.resize((128,128),Image.LANCZOS).save('leadership-grayscale@128.png')
