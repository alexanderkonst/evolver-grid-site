from PIL import Image, ImageDraw, ImageFont
import numpy as np
F='Inter[opsz,wght].ttf'
def font(px,w):
    f=ImageFont.truetype(F,int(round(px)))
    try: f.set_variation_by_axes([32,w])
    except Exception as e: pass
    return f
def mask(txt,px,w,track_em):
    f=font(px,w); W=int(px*len(txt)*1.2)+50; H=int(px*1.6)
    m=Image.new('L',(W,H),0); d=ImageDraw.Draw(m); x=10
    for ch in txt:
        d.text((x,int(px*0.1)),ch,font=f,fill=255); x+=f.getlength(ch)+track_em*px
    arr=np.array(m); ys=np.where(arr.max(1)>0)[0]; xs=np.where(arr.max(0)>0)[0]
    return arr[ys.min():ys.max()+1, xs.min():xs.max()+1]
src=np.array(Image.open('you-be-original-main-lockup.webp')).astype(float)
# gold ramp from old YOU rows
you=src[234:338,405:693]; al=you[...,3:4]/255
ramp=(you[...,:3]*al).sum(1)/np.maximum(al.sum(1),1e-3)  # per row colour
def paint(canvas,m,x0,y0):
    h,w=m.shape
    rows=np.linspace(0,len(ramp)-1,h).astype(int); col=ramp[rows][:,None,:].repeat(w,1)
    reg=canvas[y0:y0+h,x0:x0+w]; a=m[...,None]/255.0
    reg[...,:3]=reg[...,:3]*(1-a)+col*a
    reg[...,3:]=np.maximum(reg[...,3:],m[...,None])
def build(small,big,wbig=425,track_big=0.03,track_small=0.08,wsmall=400):
    cap=104
    capf=font(100,wbig); 
    bpx=cap/ (mask('H',100,wbig,0).shape[0]/100)
    B=mask(big,bpx,wbig,track_big); bw=B.shape[1]
    # size small so width == bw
    px=40
    for _ in range(30):
        S=mask(small,px,wsmall,track_small); px*=bw/S.shape[1]
    S=mask(small,px,wsmall,track_small)
    c=src.copy(); c[200:420,395:720]=0
    gap=24
    tot=S.shape[0]+gap+B.shape[0]; top=int(round(315.5-tot/2))  # emblem centre
    x0=405  # keep divider->text distance
    paint(c,S,x0+(bw-S.shape[1])//2,top); paint(c,B,x0,top+S.shape[0]+gap)
    # recentre whole lockup on canvas
    a=c[...,3]; xs=np.where(a.max(0)>40)[0]; l,r=xs.min(),xs.max(); shift=int(round((c.shape[1]-1)/2-(l+r)/2))
    c=np.roll(c,shift,axis=1)
    return c.astype(np.uint8), round(px,1), bw
out=[]
for s,b in [('original','ME'),('original','YO')]:
    arr,px,bw=build(s,b); out.append(arr); print(s,b,'small px',px,'width',bw)
old=src.astype(np.uint8)
tiles=[old]+out
W=sum(t.shape[1] for t in tiles)+20*2; H=tiles[0].shape[0]
sheet=Image.new('RGB',(W,H*2+20),(128,128,128))
for row,bg in enumerate([(255,255,255),(22,23,32)]):
    x=0
    for t in tiles:
        im=Image.new('RGBA',(t.shape[1],t.shape[0]),bg+(255,)); im.alpha_composite(Image.fromarray(t))
        sheet.paste(im.convert('RGB'),(x,row*(H+20))); x+=t.shape[1]+20
sheet=sheet.resize((W//2,(H*2+20)//2),Image.LANCZOS); sheet.save('/workspace/work/ba678_v4_sketch.png')
