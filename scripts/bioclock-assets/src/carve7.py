import math, numpy as np
exec(open('carve4.py').read().split("if __name__")[0])
def line(a,b,n=30): return [(a[0]+(b[0]-a[0])*i/n, a[1]+(b[1]-a[1])*i/n) for i in range(n+1)]
def wavy(a,b,amp=.035,cyc=1.6,n=60):
    # waviness grows as the bar "grows" from a to b
    dx,dy=b[0]-a[0],b[1]-a[1]; L=math.hypot(dx,dy); nx,ny=-dy/L,dx/L; out=[]
    for i in range(n+1):
        t=i/n; o=amp*t**1.6*math.sin(2*math.pi*cyc*t)
        out.append((a[0]+dx*t+nx*o, a[1]+dy*t+ny*o))
    return out
def sinend(pts,frac=.3,amp=.03,sign=1):
    # sine flick on the last part of a stroke
    n=len(pts); k=int(n*(1-frac)); out=list(pts[:k])
    for i in range(k,n):
        u=(i-k)/max(1,n-1-k)
        dx,dy=pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]; L=math.hypot(dx,dy) or 1
        o=sign*amp*math.sin(2*math.pi*u)*(u**.7)
        out.append((pts[i][0]-dy/L*o, pts[i][1]+dx/L*o))
    sm=[out[0]]+[tuple(np.mean(out[max(0,i-3):i+4],axis=0)) for i in range(1,len(out)-1)]+[out[-1]]
    return sm

def foot(pts,k=.05,y0=.86,d=1):
    # elegant small foot: bottom end eases sideways, tangent turning toward the floor
    out=[]
    for x,y in pts:
        u=max(0,(y-y0)/(1-y0)); out.append((x+d*k*u**2.2,y-0.012*u**3))
    return out
C=lambda P:[tuple(p) for p in cr(P)]
G2={
'Э':[C([(.05,.18),(.18,.04),(.36,.03),(.49,.19),(.53,.5),(.49,.81),(.34,.97),(.16,.96),(.04,.84)]), wavy((.14,.5),(.51,.5),.05,2.0)],
'К':[line((.02,0),(.02,1)), line((.47,.02),(.06,.51)), foot(line((.08,.49),(.5,1),60),.04,.86,1)],
'В':[foot(line((0,0),(0,1),60),.07,.86,-1), C([(0,.02),(.22,0),(.38,.08),(.41,.25),(.29,.43),(.03,.47)]), C([(.03,.47),(.3,.48),(.46,.6),(.48,.8),(.34,.97),(0,.98)])],
'И':[line((0,0),(0,1)), line((.02,.98),(.49,.02)), foot(line((.51,0),(.51,1),60),.045,.88,1)],
'Л':[foot(C([(.27,0),(.34,.07),(.42,.38),(.48,.72),(.53,1)]),.04,.86,1), C([(.27,0),(.21,.08),(.13,.36),(.06,.72),(0,1)])],
'Б':[wavy((.02,.02),(.5,.02),.04,1.5), line((.02,0),(.02,.98)), C([(.02,.45),(.3,.44),(.47,.56),(.49,.8),(.34,.97),(.01,.98)])],
'Р':[line((0,1),(0,0)), C([(0,.02),(.24,0),(.42,.1),(.44,.3),(.29,.48),(.02,.5)])],
'У':[line((0,0),(.27,.6)), C([(.53,0),(.44,.34),(.32,.66),(.2,.88),(.05,.99)])],
'М':[line((0,1),(0,0)), line((.02,.02),(.32,.63)), line((.32,.63),(.62,.02)), line((.63,0),(.63,1))],
}
def strokes2(word,H,gap):
    x=0; out=[]
    for c in word:
        for pl in G2[c]: out.append([(x+p[0]*H,p[1]*H) for p in pl])
        x+=Wd[c]*H+gap
    return out,x-gap
# more micro roughness
src=open('carve4.py').read()
H=320; sw=H*.115; pad=150
paths,wl=strokes2('ЭКВИЛИБРИУМ',H,H*.28)
W=int(wl+2*pad); Hh=int(H+2*pad)
paths=[[(x+pad,y+pad) for x,y in p] for p in paths]
img,M=carve(paths,W,Hh,sw)
# micro chips and pits on the surface and the groove lip
f=img.astype(float); n1=gblur(rng.normal(0,1,(Hh,W)),.7); n2=gblur(fbm(Hh,W,3,6),.6)
edge=np.clip(gblur(M,3)-gblur(M,.5),-1,1); edgeband=np.abs(edge)*4
f*= (1+ .035*n2 + .02*n1 + .05*n2*np.clip(edgeband,0,1))[...,None]
pits=(gblur(rng.random((Hh,W))<.0025,1.0)>.12)
f[pits]*=.9
im=Image.fromarray(np.clip(f,0,255).astype('uint8'))
im.convert('RGB').save('out/equilibrium-carved-v5.jpg',quality=92)
im.crop((pad-60,pad-60,pad+1000,pad+H+60)).save('out/eq5-crop.png')
im.resize((W//2,Hh//2)).save('out/eq5-small.png'); print(W,Hh)
