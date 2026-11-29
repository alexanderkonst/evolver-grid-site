import math, numpy as np
from PIL import Image, ImageDraw, ImageFilter
rng=np.random.default_rng(7)
def cr(P,n=24):
    P=[P[0]]+list(P)+[P[-1]]; out=[]
    for i in range(1,len(P)-2):
        p0,p1,p2,p3=[np.array(p,float) for p in P[i-1:i+3]]
        for k in range(n):
            t=k/n; out.append(.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t**3))
    out.append(np.array(P[-2],float)); return out
S=lambda a,b,c=None:[(0+a,0),(a*.5+.01,.5),(a,1)] if c is None else None
G={
'Э':[[(.05,.18),(.18,.04),(.36,.03),(.49,.19),(.53,.5),(.49,.81),(.34,.97),(.16,.96),(.04,.84)],[(.15,.53),(.33,.49),(.5,.5)]],
'К':[[(.03,0),(0,.5),(.02,1)],[(.47,.02),(.27,.25),(.06,.51)],[(.08,.49),(.3,.72),(.49,.99)]],
'В':[[(0,0),(.015,.5),(0,1)],[(0,.02),(.22,0),(.38,.08),(.41,.25),(.29,.43),(.03,.47)],[(.03,.47),(.3,.48),(.46,.6),(.48,.8),(.34,.97),(0,.98)]],
'И':[[(0,0),(-.012,.5),(0,1)],[(.02,.98),(.17,.64),(.33,.36),(.49,.02)],[(.51,0),(.525,.5),(.51,1)]],
'Л':[[(0,1),(.06,.72),(.13,.36),(.21,.08),(.28,0),(.35,.07),(.42,.38),(.48,.72),(.53,1)]],
'Б':[[(.47,.02),(.24,-.01),(.02,.02)],[(.02,0),(0,.5),(.01,.98)],[(.02,.45),(.3,.44),(.47,.56),(.49,.8),(.34,.97),(.01,.98)]],
'Р':[[(0,1),(.015,.5),(0,0)],[(0,.02),(.24,0),(.42,.1),(.44,.3),(.29,.48),(.02,.5)]],
'У':[[(0,0),(.11,.3),(.26,.6)],[(.53,0),(.44,.34),(.32,.66),(.2,.88),(.05,.99)]],
'М':[[(0,1),(.012,.5),(.02,0)],[(.03,.02),(.17,.33),(.32,.63)],[(.32,.63),(.47,.33),(.61,.02)],[(.62,0),(.635,.5),(.63,1)]],
}
Wd={'Э':.56,'К':.5,'В':.49,'И':.53,'Л':.54,'Б':.5,'Р':.45,'У':.54,'М':.64}
def strokes(word,H,gap):
    x=0; out=[]
    for c in word:
        for pl in G[c]:
            jit=[(px+rng.normal(0,.006),py+rng.normal(0,.006)) for px,py in pl]
            out.append([(x+p[0]*H,p[1]*H) for p in cr(jit)])
        x+=Wd[c]*H+gap
    return out,x-gap
def gblur(a,s):
    mx=float(a.max()) or 1.0; lo=float(a.min()); rngv=(mx-lo) or 1
    return np.asarray(Image.fromarray(((a-lo)/rngv*255).astype('uint8')).filter(ImageFilter.GaussianBlur(float(s))),float)/255*rngv+lo
def fbm(h,w,octs=5,base=64):
    out=np.zeros((h,w))
    for o in range(octs):
        sc=base/2**o; n=rng.normal(0,1,(max(2,int(h/sc)+2),max(2,int(w/sc)+2)))
        im=Image.fromarray(((n*40)+128).clip(0,255).astype('uint8')).resize((w,h),Image.BICUBIC)
        out+=(np.asarray(im,float)/255-.5)*(.55**o)
    return out
def carve(paths,W,Hh,sw,light=(-1,-1.3,1.0),base_rgb=(244,241,235)):
    m=Image.new('L',(W,Hh),0); d=ImageDraw.Draw(m)
    st=Image.new('L',(W,Hh),128); ds=ImageDraw.Draw(st)
    for pts in paths:
        n=len(pts); ph=rng.uniform(0,6)
        for i,p in enumerate(pts):
            t=i/(n-1); r=sw/2*(1+.07*math.sin(ph+t*5)+ (.12 if t<.04 or t>.96 else 0))
            d.ellipse((p[0]-r,p[1]-r,p[0]+r,p[1]+r),fill=255)
        # tool streaks along stroke
        for k in range(4):
            off=rng.uniform(-.38,.38)*sw; val=int(128+rng.normal(0,45))
            q=[]
            for i in range(1,n):
                dx,dy=pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]; L=math.hypot(dx,dy) or 1
                q.append((pts[i][0]-dy/L*off,pts[i][1]+dx/L*off))
            if len(q)>1: ds.line(q,fill=val,width=max(1,int(sw*.06)))
    M=np.asarray(m,float)/255
    edge=gblur(M,sw*.05)+fbm(Hh,W,4,sw*.4)*.18
    M=gblur((edge>.5).astype(float),1.1)
    r=sw/2
    groove=gblur(M,r*.30)*.65+gblur(M,1.0)*.35
    lip=np.clip(gblur(M,r*.9)-gblur(M,r*.25),0,None)*(1-M)
    streak=(gblur(np.asarray(st,float)/255,sw*.05)-.5)*M
    surf=gblur(fbm(Hh,W,6,sw*1.2),1.2)
    h=-groove*r*1.25 + lip*r*.45 + streak*r*.12 + surf*r*.05
    gy,gx=np.gradient(h); N=np.dstack([-gx,-gy,np.ones_like(h)]); N/=np.linalg.norm(N,axis=-1,keepdims=True)
    L=np.array(light,float); L/=np.linalg.norm(L); lam=np.clip(N@L,0,None)/L[2]
    Hv=L+np.array([0,0,1]); Hv/=np.linalg.norm(Hv); spec=np.clip(N@Hv,0,1)**40
    occ=gblur(M,r*.5); ao=1-.22*M*np.clip(occ,0,1)-.05*np.clip(occ,0,1)*(1-M)
    floor=1-.10*M  # slightly greyer floor, dusty
    v=(.50+.50*lam)*ao*floor
    rgb=np.dstack([v*base_rgb[0],v*base_rgb[1],v*base_rgb[2]])+spec[...,None]*14
    return np.clip(rgb,0,255).astype('uint8'), M
if __name__=='__main__':
    H=320; sw=H*.115; pad=150
    paths,wl=strokes('ЭКВИЛИБРИУМ',H,H*.28)
    W=int(wl+2*pad); Hh=int(H+2*pad)
    paths=[[(x+pad,y+pad) for x,y in p] for p in paths]
    img,_=carve(paths,W,Hh,sw)
    im=Image.fromarray(img); im.save('out/equilibrium-carved-v2.png'); im.convert('RGB').save('out/equilibrium-carved-v2.jpg',quality=92)
    im.crop((pad-60,pad-60,pad+1000,pad+H+60)).save('out/eq2-crop.png'); print(W,Hh)
