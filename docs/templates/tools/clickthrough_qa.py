import os, json, time, urllib.parse
_u=urllib.parse.urlparse(os.environ.get("HTTPS_PROXY") or os.environ.get("https_proxy"))
PROXY={"server":f"http://{_u.hostname}:{_u.port}","username":urllib.parse.unquote(_u.username or ""),"password":urllib.parse.unquote(_u.password or "")}
from playwright.sync_api import sync_playwright
OUT=os.path.dirname(os.path.abspath(__file__)); R=[]
BASE="https://findyourtoptalent.com"
def log(case, ok, detail=""):
    R.append({"case":case,"ok":ok,"detail":detail}); print(("PASS " if ok else "FAIL ")+case, detail, flush=True)

def ctx(p, vw, vh, mobile, init="", reduced=False, lang=None):
    b=p.chromium.launch(proxy=PROXY,args=["--no-sandbox","--use-gl=swiftshader","--enable-webgl"])
    c=b.new_context(viewport={"width":vw,"height":vh},device_scale_factor=2,ignore_https_errors=True,timezone_id="America/Mazatlan",
                    is_mobile=mobile,has_touch=mobile,reduced_motion="reduce" if reduced else "no-preference")
    s=init
    if lang: s+=f"localStorage.setItem('app-language','{lang}');"
    if s: c.add_init_script("try{"+s+"}catch(e){}")
    pg=c.new_page(); pg.route("**/functions/v1/generate-*",lambda r:r.abort())
    errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)[:200]))
    pg.on("console",lambda m: errs.append("console:"+m.text[:200]) if m.type=="error" else None)
    return b,c,pg,errs

def load(pg,url):
    pg.goto(url,wait_until="networkidle",timeout=90000); time.sleep(4)

def attr(pg,sel,a):
    l=pg.locator(sel).first; return l.get_attribute(a) if l.count() else None

def tap(pg,x,y,mobile):
    if mobile: pg.touchscreen.tap(x,y)
    else: pg.mouse.click(x,y)
    time.sleep(1.2)

def dial_center(pg):
    bb=pg.locator(".bio-clock__dial").first.bounding_box(); return bb["x"]+bb["width"]/2, bb["y"]+bb["height"]/2, bb

def run_page(p, page, vw, vh, mobile):
    tag=f"{page}@{vw}"; url=BASE+"/"+page
    b,c,pg,errs=ctx(p,vw,vh,mobile); load(pg,url)
    log(f"{tag} clock rendered", pg.locator(".bio-clock__dial").count()>0)
    v0=attr(pg,".bio-clock","data-view"); f0=attr(pg,".bio-clock__stage","data-finish")
    log(f"{tag} defaults view=1 finish=moonlit", v0=="1" and f0=="moonlit", f"view={v0} finish={f0}")
    if page=="equilibrium": log(f"{tag} default bg=B", attr(pg,".clock-stage","data-bg")=="B", attr(pg,".clock-stage","data-bg"))
    pg.screenshot(path=f"{OUT}/{page}-{vw}-0default.png")
    # dial tap toggles view, and back
    x,y,bb=dial_center(pg); bg0=attr(pg,".clock-stage","data-bg")
    tap(pg,x,y,mobile); v1=attr(pg,".bio-clock","data-view")
    pg.screenshot(path=f"{OUT}/{page}-{vw}-1expanded.png")
    tap(pg,*dial_center(pg)[:2],mobile); v2=attr(pg,".bio-clock","data-view")
    log(f"{tag} dial tap toggles view", v1!=v0 and v2==v0, f"{v0}->{v1}->{v2}")
    if page=="equilibrium": log(f"{tag} dial tap does not change bg", attr(pg,".clock-stage","data-bg")==bg0)
    # crown cycles finish, not bg, not view
    cr=pg.locator(".bio-clock__crown[data-crown]").first
    if cr.count():
        hit=pg.locator(".bio-clock__crown-hit").first
        cb=hit.bounding_box(); bbtn=cr.bounding_box(); log(f"{tag} crown visible hit target >=44px", cb["width"]>=44 and cb["height"]>=44, f"hit {cb['width']:.0f}x{cb['height']:.0f}; button box {bbtn['width']:.0f}x{bbtn['height']:.0f}")
        top=pg.evaluate("([x,y])=>{const e=document.elementFromPoint(x,y);return e?(e.closest('[data-crown]')?'crown':(e.closest('.bio-clock__dial')?'dial':e.className.baseVal??e.className)):null}",[bbtn["x"]+bbtn["width"]/2,bbtn["y"]+bbtn["height"]/2])
        log(f"{tag} crown button box does not cover the dial centre", top!="crown", f"at button centre: {top}")
        seq=[attr(pg,".bio-clock__stage","data-finish")]
        for i in range(3):
            cb=hit.bounding_box(); tap(pg,cb["x"]+cb["width"]/2,cb["y"]+cb["height"]/2,mobile); seq.append(attr(pg,".bio-clock__stage","data-finish"))
            pg.screenshot(path=f"{OUT}/{page}-{vw}-crown{i+1}-{seq[-1]}.png")
        log(f"{tag} crown cycles 3 finishes and returns", len(set(seq[:3]))==3 and seq[3]==seq[0], "->".join(map(str,seq)))
        log(f"{tag} crown leaves view", attr(pg,".bio-clock","data-view")==v0)
        if page=="equilibrium": log(f"{tag} crown leaves bg", attr(pg,".clock-stage","data-bg")==bg0)
        log(f"{tag} crown aria-label", bool(cr.get_attribute("aria-label")), cr.get_attribute("aria-label"))
    else: log(f"{tag} crown present", False)
    # background: tap empty stage
    if page=="equilibrium":
        load(pg,url); v0=attr(pg,".bio-clock","data-view")
        el=pg.evaluate("([x,y])=>{const e=document.elementFromPoint(x,y);return e?(e.tagName+'.'+(e.className.baseVal??e.className)):null}",[12,vh-12])
        log(f"{tag} element at bottom-left corner", True, str(el))
        seq=[attr(pg,".clock-stage","data-bg")]
        for i in range(3):
            tap(pg,12,vh//2,mobile); seq.append(attr(pg,".clock-stage","data-bg"))
            pg.screenshot(path=f"{OUT}/{page}-{vw}-bg{i+1}-{seq[-1]}.png")
        log(f"{tag} corner tap cycles bg A/B/C and back", len(set(seq[:3]))==3 and seq[3]==seq[0], "->".join(map(str,seq)))
        # tap inside .bio-clock but outside the dial square (side of dial)
        x,y,bb=dial_center(pg); sx=max(4,bb["x"]-20)
        before=attr(pg,".clock-stage","data-bg"); tap(pg,sx,y,mobile); after=attr(pg,".clock-stage","data-bg")
        log(f"{tag} tap beside dial changes bg", before!=after, f"x={sx:.0f} {before}->{after}")
        log(f"{tag} bg tap leaves view", attr(pg,".bio-clock","data-view")==v0)
    # door
    d=pg.locator(".bio-clock__door").first
    if d.count() and d.is_visible():
        db=d.bounding_box(); x,y,bb=dial_center(pg)
        gap=db["y"]-(bb["y"]+bb["height"])
        # outer edge of the disc: use stage box
        st=pg.locator(".bio-clock__stage").first.bounding_box(); gap2=db["y"]-(st["y"]+st["height"])
        log(f"{tag} door below dial gap>=8 (dial svg / stage)", gap>=8 or gap2>=8, f"svg gap {gap:.0f}px, stage gap {gap2:.0f}px")
        log(f"{tag} door target >=44px tall", db["height"]>=44, f"{db['width']:.0f}x{db['height']:.0f}")
        top=pg.evaluate("([x,y])=>{const e=document.elementFromPoint(x,y);return e&&(e.closest('.bio-clock__door')?'door':e.className.toString()||e.tagName)}",[db["x"]+db["width"]/2,db["y"]+db["height"]/2])
        log(f"{tag} door not covered", top=="door", str(top))
        log(f"{tag} door text", True, d.inner_text()+" -> "+str(d.get_attribute("href")))
    else:
        log(f"{tag} door visible", page=="equilibrium", "no door (expected on equilibrium?)")
    # persistence after reload
    fin=attr(pg,".bio-clock__stage","data-finish"); bgc=attr(pg,".clock-stage","data-bg")
    tap(pg,*dial_center(pg)[:2],mobile); vexp=attr(pg,".bio-clock","data-view")
    load(pg,url)
    log(f"{tag} finish persists on reload", attr(pg,".bio-clock__stage","data-finish")==fin, f"{fin}->{attr(pg,'.bio-clock__stage','data-finish')}")
    vr=attr(pg,".bio-clock","data-view")
    log(f"{tag} view after reload ({'remembered' if page=='equilibrium' else 'not remembered by design'})", (vr==vexp) if page=="equilibrium" else (vr=="1"), f"set {vexp}, reload {vr}")
    if page=="equilibrium": log(f"{tag} bg persists on reload", attr(pg,".clock-stage","data-bg")==bgc)
    # keyboard
    pg.locator(".bio-clock__dial").first.focus(); vk=attr(pg,".bio-clock","data-view")
    pg.keyboard.press("Enter"); time.sleep(1); vk2=attr(pg,".bio-clock","data-view")
    pg.keyboard.press(" "); time.sleep(1); vk3=attr(pg,".bio-clock","data-view")
    log(f"{tag} keyboard Enter/Space toggles view", vk2!=vk and vk3==vk, f"{vk}->{vk2}->{vk3}")
    f1=attr(pg,".bio-clock__stage","data-finish"); cr=pg.locator(".bio-clock__crown[data-crown]").first
    if cr.count(): cr.focus(); pg.keyboard.press("Enter"); time.sleep(1); log(f"{tag} keyboard on crown changes finish", attr(pg,".bio-clock__stage","data-finish")!=f1)
    log(f"{tag} dial aria-label", True, (attr(pg,".bio-clock__dial","aria-label") or "")[:160])
    # overflow
    ov=pg.evaluate("document.documentElement.scrollWidth>window.innerWidth+1")
    log(f"{tag} no horizontal overflow", not ov)
    log(f"{tag} no page/console errors", not errs, "; ".join(errs[:4]))
    b.close()

def run_lang(p,page,lang):
    b,c,pg,errs=ctx(p,390,844,True,lang=lang); load(pg,BASE+"/"+page)
    d=pg.locator(".bio-clock__door").first
    txt=d.inner_text() if d.count() else ""
    lab=attr(pg,".bio-clock__dial","aria-label") or ""; cl=attr(pg,".bio-clock__crown[data-crown]","aria-label") or ""
    pg.screenshot(path=f"{OUT}/{page}-390-lang-{lang}.png")
    log(f"{page} lang={lang} strings", True, f"door='{txt}' crown='{cl}' dial='{lab[:90]}'")
    b.close()

def run_reduced(p,page):
    b,c,pg,errs=ctx(p,1280,800,False,reduced=True); load(pg,BASE+"/"+page)
    ok=pg.locator(".bio-clock__dial").count()>0
    x,y,_=dial_center(pg); v=attr(pg,".bio-clock","data-view"); tap(pg,x,y,False)
    log(f"{page} reduced motion renders and toggles", ok and attr(pg,".bio-clock","data-view")!=v)
    b.close()

with sync_playwright() as p:
    for page in ["village","equilibrium"]:
        run_page(p,page,390,844,True)
        run_page(p,page,1280,800,False)
        run_reduced(p,page)
        for lang in ["es","ru"]: run_lang(p,page,lang)
json.dump(R,open(f"{OUT}/results.json","w"),ensure_ascii=False,indent=1)
print("TOTAL", sum(r["ok"] for r in R), "/", len(R))
