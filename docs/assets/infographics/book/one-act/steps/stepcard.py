"""Step card generator: plain-layer section (## Шаг N. Title + paragraph) -> 1080x1080 grey card.
Usage: python3 stepcard.py plain.md N [N ...]  -> step-N.png"""
import sys,re,textwrap
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
def sections(md):
    out={}
    for m in re.finditer(r'^## Шаг ([0-9.]+)\. (.+?)\n(.*?)(?=^## |\Z)',md,re.S|re.M):
        out[m.group(1)]=(m.group(2).strip(),' '.join(m.group(3).split()))
    return out
def tag(text):
    t=text.lower()
    if 'доказано' in t and 'прочтение' in t: return 'доказано + наше прочтение'
    if 'доказано' in t: return 'доказано'
    if 'прочтение' in t or 'видение' in t: return 'наше прочтение'
    return 'шаг цепочки'
def card(n,title,body,path):
    fig=plt.figure(figsize=(10.8,10.8),dpi=100); fig.patch.set_facecolor('#d9d9d6')
    ax=fig.add_axes([0,0,1,1]); ax.axis('off'); ax.set_xlim(0,1); ax.set_ylim(0,1)
    ax.text(0.08,0.9,f'шаг {n}',fontsize=26,color='#555',family='DejaVu Sans')
    ax.text(0.08,0.83,'\n'.join(textwrap.wrap(title.lower(),30)),fontsize=40,color='#1a1a1a',family='DejaVu Sans',va='top',weight='bold')
    ax.text(0.08,0.63,'\n'.join(textwrap.wrap(body,52)),fontsize=19,color='#2b2b2b',family='DejaVu Sans',va='top',linespacing=1.45)
    ax.text(0.08,0.06,tag(body),fontsize=18,color='#555',family='DejaVu Sans')
    ax.text(0.92,0.06,'findyourtoptalent.com · one act',fontsize=16,color='#777',ha='right',family='DejaVu Sans')
    fig.savefig(path); plt.close(fig)
if __name__=='__main__':
    s=sections(open(sys.argv[1]).read())
    for n in sys.argv[2:]:
        t,b=s[n]; card(n,t,b,f'step-{n}.png'); print('ok',n,len(b))
