import sys
sys.argv=['x']
src=open('/workspace/work/eva/pdf/build_v2.py').read().split("n=len(S1)+len(S2)")[0]
exec(src)
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W,H=1080,1350; GOLD=(200,196,170); LINE=(60,66,84); CARD=(22,27,42)
def wrap(txt,font,maxw):
    out=[]
    for para in txt.split('\n'):
        ws=para.split(); cur=''
        for w in ws:
            t=(cur+' '+w).strip()
            if font.getlength(t)<=maxw: cur=t
            else: out.append(cur); cur=w
        out.append(cur)
    return out
def para(im,x,y,txt,font,fill=INK,maxw=920,lh=None):
    d=ImageDraw.Draw(im); lh=lh or int(font.size*1.38)
    for l in wrap(txt,font,maxw): d.text((x,y),l,font=font,fill=fill); y+=lh
    return y
def base(n,eyebrow,title,sub=None):
    im=page(f'{n:02d}  ·  {eyebrow}' if n else eyebrow,[],'', f'findyourtoptalent.com')
    d=ImageDraw.Draw(im); d.text((1000,1262),f'{n:02d} / {N:02d}' if n else '',font=man(22,500),fill=QUIET,anchor='ra')
    d.line([(80,128),(140,128)],fill=NEON,width=2); crescent(d,960,110,20)
    y=160
    for ln in title: glow_text(im,(80,y),ln,corm(76,w=500)); y+=86
    if sub: y=para(im,80,y+8,sub,man(30,400),INK,900)
    return im,y+30
def box(im,x,y,w,h,hi=False):
    d=ImageDraw.Draw(im,'RGBA'); d.rounded_rectangle((x,y,x+w,y+h),18,fill=(40,46,62,200) if hi else CARD+(170,),outline=(150,156,172) if hi else LINE,width=2)
def label(im,x,y,t): ImageDraw.Draw(im).text((x,y),t.upper(),font=man(20,700),fill=GOLD)
def quote(im,x,y,t,sz=40,maxw=900,fill=INK):
    d=ImageDraw.Draw(im); d.line([(x,y+6),(x,y+6+len(wrap(t,corm(sz,italic=True),maxw-24))*int(sz*1.25)-10)],fill=NEON,width=2)
    return para(im,x+24,y,t,corm(sz,italic=True,w=500),fill,maxw-24,int(sz*1.25))
P=[]
N=13
# 0 cover
im=shade(cover_fit('/workspace/work/eva/pdf/eva_cover_moon_sword.png'),560,0.95,300,0.92)
glow_text(im,(W//2,96),'Unique Business',corm(108,w=500),anchor='mt',blur=14)
htext(im,(W//2,236),'Aleksandr Konstantinov',corm(58,w=600),INK,anchor='mt')
htext(im,(W//2,312),'what you hold at the end',corm(46,italic=True,w=600),NEON,anchor='mt')
ImageDraw.Draw(im).text((W//2,H-120),'UNIQUENESS v1.3  ·  CANVAS v1.13  ·  10 DECEMBER 2026',font=man(22,600),fill=QUIET,anchor='mt')
ImageDraw.Draw(im).text((W//2,H-84),'findyourtoptalent.com',font=man(22,500),fill=QUIET,anchor='mt')
P.append(im)
# 1 one sentence
im,y=base(1,'THE BUSINESS IN ONE SENTENCE',['One sentence','only you could say'])
y=quote(im,80,y+20,'I assist entrepreneurs that assist other entrepreneurs to compact the one thing they\'re uniquely best at and translate it into a unique scalable product with PMF using AI.',46)
y+=50; label(im,80,y,'the whole road'); y+=44
para(im,80,y,'From many real threads that nobody can pass along, to one sentence only you could say, one product built on it, and strangers paying for it, with an AI skill to run the same loop for the founders you serve.',man(30,400),INK,920)
P.append(im)
# 2 at a glance
im,y=base(2,'AT A GLANCE',['Every artifact,','one line each'],'Only the current version of each. The body scores resonance 1 to 10; from 9 the scale opens to 100.')
rows=[('Uniqueness','v1.3','Aether Architect of Free Worlds','9.9+'),('Quality','v1.3','Sovereign Grace','—'),('Shadow','v1.3','The Golden Cage Architect','—'),('Myth','v5.0','Light your fire. Gather your people.','locked'),('Mission','v1.3','A consciously coordinating civilization','—'),('Ideal client','v1.13','Entrepreneurs who help entrepreneurs','—'),('Promise','v1.13','Name it, see it, build it','—'),('Value ladder','v1.13','7 steps, $37 to licence','—'),('Method','v1.13','The shift technology is itself a shift','—'),('Path to market','v1.13','Mirror → webinar → FMF → PMF','—'),('Reality check','Dec 9','2 paying clients','live')]
d=ImageDraw.Draw(im); y+=6
for a,v,t,r in rows:
    d.line([(80,y),(1000,y)],fill=LINE,width=1); y+=14
    d.text((80,y),a,font=man(24,700),fill=INK); d.text((300,y),v,font=man(22,500),fill=QUIET)
    tl=wrap(t,corm(30,w=500),470); d.text((420,y-4),tl[0],font=corm(30,w=500),fill=INK)
    d.text((1000,y),r,font=man(22,600),fill=NEON if r not in('—',) else QUIET,anchor='ra'); y+=50
P.append(im)
# 3 uniqueness
im,y=base(3,'UNIQUENESS',['Aether Architect','of Free Worlds'])
y=quote(im,80,y+10,'perceives the hidden unity of separate worlds and gives it elegant, living form, so that life can freely author itself.',44)
y+=40; label(im,80,y,'lineages of mastery'); y+=40
xs=[80,400,720]
for i,t in enumerate(['Mystic','Philosopher King','Technologist']):
    box(im,xs[i],y,280,100,i==1); ImageDraw.Draw(im).text((xs[i]+140,y+50),t,font=corm(36,w=600),fill=INK,anchor='mm')
y+=140; label(im,80,y,'deepest layer seen'); y+=40
para(im,80,y,'I perceive underlying order, discern its meaning, then architect it into form.\nI listen to Reality deeply enough to help it architect itself.',corm(36,italic=True),INK,920,48)
P.append(im)
# 4 signature
im,y=base(4,'UNIQUENESS · SIGNATURE',['Sovereign Grace'],'Precision + beauty + freedom in one gesture. A form so true that a person does not shrink inside it, but unfolds.')
label(im,80,y,'sound'); y+=40
y=para(im,80,y,'One strike of a low singing bowl: silence that obeys no one. Pure overtones grow from it in fifths, like facets of a crystal: geometry you can hear. Inside them, a quiet wordless woman\'s voice leads the melody along the facets.',man(28,400),INK,920)
y=quote(im,80,y+14,'It sounds like a temple with no walls.',38)
y+=34; label(im,80,y,'words'); y+=40
for t in ['Order that frees. Beauty that does not hold.','Geometry of freedom, sung as a poem.']:
    y=para(im,80,y,'·  '+t,corm(36,w=500),INK,920)
y+=26; label(im,80,y,'core thesis'); y+=40
para(im,80,y,'Highest leverage in business is to be more in touch with one\'s uniqueness.',man(30,600),NEON,920)
P.append(im)
# 5 shadow
im,y=base(5,'SHADOW',['The Golden Cage','Architect'])
y=quote(im,80,y+10,'The same grace, but with a door that does not open outward.',44)
y+=36
for a,b in [('Mystic','Delusionist'),('Philosopher King','Tyrant'),('Technologist','Manipulator')]:
    box(im,80,y,380,84,True); box(im,620,y,380,84)
    d=ImageDraw.Draw(im); d.text((270,y+42),a,font=corm(34,w=600),fill=INK,anchor='mm'); d.text((810,y+42),b,font=corm(34,w=600),fill=QUIET,anchor='mm')
    d.line([(480,y+42),(600,y+42)],fill=(150,156,172),width=2); d.polygon([(600,y+36),(612,y+42),(600,y+48)],fill=(150,156,172)); y+=104
y+=16; label(im,80,y,'the door outward'); y+=40
y=para(im,80,y,'Every form serves real life and never competes with it. Anyone can fork any component; players and partners build their own buildings in the village.',man(28,400),INK,920)
y+=20; label(im,80,y,'calibration'); y+=40
para(im,80,y,'Right now, am I listening to Life, or overriding it? Does this form have a door that opens outward?',corm(36,italic=True),NEON,920,46)
P.append(im)
# 6 myth
im,y=base(6,'MYTH',['Light your fire.','Let it guide you.','Gather your people.'])
y+=10
for i,(a,b) in enumerate([('Name','your inner fire: self-knowledge'),('Build','live and build from it: the venture'),('Gather','your people come to its light: complements, not sameness')]):
    box(im,80,y,920,96,i==0); d=ImageDraw.Draw(im); d.text((112,y+48),a,font=corm(40,w=600),fill=NEON,anchor='lm'); d.text((290,y+48),b,font=man(27,400),fill=INK,anchor='lm'); y+=116
y+=20; label(im,80,y,'for a teenager'); y+=40
para(im,80,y,'What guides you is already inside you. Name it, build your life from it, and find the people next to whom your fire burns brighter.',corm(36,italic=True),INK,920,46)
P.append(im)
# 7 mission
im,y=base(7,'MISSION · LIFELONG DEDICATION',['A civilization','that coordinates','consciously'])
y=para(im,80,y+10,'Help humanity evolve into a consciously coordinating civilization through:',man(30,400),INK,920)
y+=16
for t in ['unique talent monetization','precision match-making for collaboration','self-knowledge sourced venture-building','systemic stewardship']:
    ImageDraw.Draw(im).ellipse((84,y+14,96,y+26),outline=NEON,width=2); y=para(im,120,y,t,corm(38,w=500),INK,860,58)
y+=40; label(im,80,y,'role'); y+=40
quote(im,80,y,'I turn scattered potential into a clear plan people can follow.',42)
P.append(im)
# 8 ideal client
im,y=base(8,'IDEAL CLIENT',['A mirror of me'],'My identity, my metamorphosis, my central life stance.')
for lab,t in [('identity','Entrepreneurs who help other entrepreneurs: an entrepreneurial path behind them, life and travel across countries, several languages, a stake on impact and growth.'),('life stance','My core innate talent shapes my life\'s work through my life\'s adventures, and leads by the shortest path to my realization.'),('point A, the metamorphosis','Several visionary projects, each growing very slowly; or one merged project nobody can explain, so nobody can refer you. Success seems around the corner, while savings melt, a spouse loses faith and the network forgets. Killing all but one feels like amputation.')]:
    label(im,80,y,lab); y=para(im,80,y+40,t,man(28,400),INK,920)+26
P.append(im)
# 9 promise
im,y=base(9,'TRANSFORMATIONAL PROMISE',['Point A → Point B'])
for i,(a,b) in enumerate([('Name','the core innate talent you carry, in clear words'),('See','the unique scalable product that naturally forms from it'),('Build','a growing, fruitful, good business in record time for you')]):
    box(im,80,y,920,96,i==2); d=ImageDraw.Draw(im); d.text((112,y+48),a,font=corm(40,w=600),fill=NEON,anchor='lm'); d.text((260,y+48),b,font=man(27,400),fill=INK,anchor='lm'); y+=114
y+=20
y=quote(im,80,y,'Through joyful, intense work that feels like a game, not grind. A game that leads into real life: into your own business.',40)
P.append(im)
# 10 ladder
im,y=base(10,'VALUE LADDER',['Seven steps,','each a door outward'])
steps=[('Invisible Crystal','see and name your core talent','$37 self · $333 session'),('Founder-Market Fit','find your founder-market fit','$555 · $222 group'),('Built to PMF','unique scalable product in a month','$3,333 · $1,111 group'),('Entrepreneur\'s Evolution','support on the hero\'s journey','announced later'),('Sovereign Founder Collective','grow together, after PMF','10% revenue share'),('Unique Business Creation as a Service','run it for your clients',''),('Rapid Incubation','licence to run it yourself','')]
d=ImageDraw.Draw(im)
for i,(a,b,c) in enumerate(steps):
    cy=y+i*112; d.ellipse((80,cy,128,cy+48),outline=NEON if i<3 else (150,156,172),width=2); d.text((104,cy+24),str(i+1),font=man(22,700),fill=INK,anchor='mm')
    if i<6: d.line([(104,cy+52),(104,cy+108)],fill=LINE,width=2)
    d.text((152,cy-4),a,font=corm(36,w=600),fill=INK); d.text((152,cy+42),b,font=man(23,400),fill=QUIET)
    if c: d.text((1000,cy+10),c,font=man(23,600),fill=NEON,anchor='ra')
P.append(im)
# 11 method
im,y=base(11,'METHOD',['The shift technology','is itself a shift'],'When a person names their change in their own words, they shift once more. The measure is part of the work.')
for i,(a,b) in enumerate([('Appleseed','read the uniqueness signal; words the body resonates with'),('Excalibur','signal → the unique business in one sentence and one canvas'),('Hero\'s Journey Vortex','five repeatable actions that spin up growth'),('Sovereign Founder AI OS','an AI skill to build the business exponentially'),('The Great Transition','the development program for entrepreneurs')]):
    box(im,80,y,920,92,i==1); d=ImageDraw.Draw(im); d.text((110,y+22),f'5.{i+1}',font=man(20,700),fill=GOLD); d.text((180,y+12),a,font=corm(36,w=600),fill=INK); d.text((180,y+56),b,font=man(22,400),fill=QUIET); y+=106
P.append(im)
# 12 market
im,y=base(12,'PATH TO MARKET',['Speak to them','as to myself in a mirror'])
label(im,80,y,'channel · hook · filter'); y=para(im,80,y+40,'LinkedIn, where I would most likely be found myself. Hook: a mirror of their current professional situation and the cost of inaction. Filter: has a budget.',man(27,400),INK,920)+24
label(im,80,y,'qualifiers'); y=para(im,80,y+40,'Professional clarity · can package their own business · in transition · likeness to me',man(27,400),INK,920)+24
label(im,80,y,'the funnel'); y+=44
chain=['AI finds them','invite','mirror','consent','my story','webinar','FMF','Built to PMF','collective','licence']
x=80; d=ImageDraw.Draw(im)
for t in chain:
    w=int(man(23,600).getlength(t))+36
    if x+w>1000: x=80; y+=72
    box(im,x,y,w,54,t in('FMF','Built to PMF')); ImageDraw.Draw(im).text((x+w//2,y+27),t,font=man(23,600),fill=INK,anchor='mm'); x+=w+14
P.append(im)
# 13 reality
im,y=base(13,'REALITY CHECK · 9 DECEMBER 2026',['What the market','already said'])
for big,small in [('2','paying clients'),('1st','success-based payment received, 24 November 2026'),('1','current client offered to buy again')]:
    glow_text(im,(80,y),big,corm(110,w=500)); para(im,300,y+34,small,man(30,500),INK,700); y+=160
y+=10; label(im,80,y,'allies'); para(im,80,y+40,'South Park Commons  ·  Entrepreneur First',corm(40,w=500),INK,920)
P.append(im)
assert len(P)==N+1
for i,p in enumerate(P): p.save(f'/workspace/work/d14/p{i:02d}.png')
P[0].save('/workspace/work/d14/Aleksandr_Unique_Business_2026-12-10.pdf',save_all=True,append_images=P[1:],resolution=144)
sheet=Image.new('RGB',(5*216,3*270),BG)
for i,p in enumerate(P): sheet.paste(p.resize((216,270)),((i%5)*216,(i//5)*270))
sheet.save('/workspace/work/d14/sheet.jpg',quality=85); print('ok')
