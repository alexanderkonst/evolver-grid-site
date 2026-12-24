"""One Act: from three to space (Steps 159-165, 2026-12-23/24), v4 lunar engine, grayscale output.
Run: python3 toe_v4.py -> out-v4/toe/toe-0N.png (grayscale)"""
import math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from v4lib import *
from moon import S, W, H, MOON, BRIGHT, DEEP, GLOW, rgba
from primitives_v4 import head
from PIL import Image, ImageOps

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "out-v4", "toe"); os.makedirs(OUT, exist_ok=True)
EB = "One act · from three to space"
T = 4; cards = []
def card(f): cards.append(f); return f

def proj(v, cx, cy, s, az=30, el=20):
    """simple oblique view of a 3D point"""
    x, y, z = v
    a, e = math.radians(az), math.radians(el)
    X = x*math.cos(a) - y*math.sin(a)
    Y = (x*math.sin(a) + y*math.cos(a))*math.sin(e) - z*math.cos(e)
    return (cx + s*X, cy + s*Y)

@card
def c1(n):
    c = V4(n, T, "Three, Seen From the Centre, Is Space",
           "Two equal triangles make a flat star. Lift one up and one down along the centre line: you get an octahedron, and its three axes.", EB)
    y = c.body_top + 40
    # left: hexagram, flat
    L, cy = 260, y + 210
    r = 140
    t1 = [(L + r*math.cos(math.radians(-90+120*k)), cy + r*math.sin(math.radians(-90+120*k))) for k in range(3)]
    t2 = [(L - (p[0]-L), cy - (p[1]-cy)) for p in t1]
    c.iri_path(t1 + [t1[0]], 3, 220); c.poly(t2, SILVER, 190, 2)
    for p in t1: c.ln([(L, cy), p], QUIET, 150, 1.4)
    c.ctext(L, cy + 185, "flat: three at 120°", "sansm", 22, INK, 235, maxw=320)
    # arrow
    c.ln([(430, cy), (560, cy)], SILVER, 200, 2); head(c, [(430, cy), (495, cy), (560, cy)], SILVER, 220, 12)
    c.ctext(495, cy - 46, "lift", "serif", 30, BRIGHT, 255, maxw=160)
    # right: octahedron with axes
    R = 790
    V = [(1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,0,-1)]
    P_ = [proj(v, R, cy, 170) for v in V]
    E = [(i,j) for i in range(6) for j in range(i+1,6) if abs(sum((V[i][k]-V[j][k])**2 for k in range(3)) - 2) < 1e-9]
    for i,j in E: c.ln([P_[i], P_[j]], SILVER, 160, 1.6)
    for i in (0,2,4): c.iri_path([P_[i], P_[i+1]], 3.5, 235)
    c.dot(R, cy, 5, BRIGHT, 255, glow=60)
    c.ctext(R, cy + 185, "solid: three axes at 90°", "sansm", 22, INK, 235, maxw=340)
    c.quote(80, y + 470, 920, "The 120° star is the 90° axes seen along their common diagonal.", 32)
    return c

@card
def c2(n):
    c = V4(n, T, "The Angle Passes 90° Exactly Once",
           "Lift the two triangles apart by a height h. The angle between the axes falls without stopping: 120°, then 90°, then towards 0°.", EB)
    y = c.body_top + 30
    x0, x1, yb, yt = 150, 950, y + 430, y + 40
    c.ln([(x0, yb), (x1, yb)], QUIET, 170, 1.6); c.ln([(x0, yb), (x0, yt)], QUIET, 170, 1.6)
    def ang(t):  # t = h/r
        return math.degrees(math.acos((t*t - 0.5)/(t*t + 1)))
    tmax = 3.0
    X = lambda t: x0 + (x1-x0)*t/tmax
    Y = lambda a: yb - (yb-yt)*a/120
    pts = [(X(t), Y(ang(t))) for t in [tmax*i/200 for i in range(201)]]
    c.iri_path(pts, 4, 235)
    t90 = 1/math.sqrt(2)
    c.ln([(X(t90), yb), (X(t90), Y(90))], SILVER, 200, 1.6); c.ln([(x0, Y(90)), (X(t90), Y(90))], SILVER, 200, 1.6)
    c.orb(X(t90), Y(90), 16, glow=60)
    for a in (120, 90, 0): c.text(x0 - 18, Y(a) - 12, f"{a}°", "sansm", 20, INK, 235, align="right")
    c.ctext(X(t90), yb + 16, "h / r = 1/√2", "sansm", 20, INK, 240, maxw=200)
    c.text(x1 - 230, Y(60), "towards the line", "sans", 20, QUIET, 230)
    c.text(x0 + 30, Y(120) - 40, "the plane", "sans", 20, QUIET, 230)
    c.quote(80, y + 520, 920, "cos(angle) = (h² − r²/2) / (h² + r²). The right angle is not chosen. It is passed.", 30)
    return c

@card
def c3(n):
    c = V4(n, T, "At 90°, Three Things Coincide",
           "Keep all six corners at one distance from the centre. Volume rises from the flat star, peaks, and falls to a line. The peak is the octahedron.", EB)
    y = c.body_top + 30
    x0, x1, yb, yt = 150, 950, y + 380, y + 40
    c.ln([(x0, yb), (x1, yb)], QUIET, 170, 1.6)
    f = lambda p: 2*math.sqrt(3)*math.sin(p)*math.cos(p)**2
    vmax = 4/3
    X = lambda p: x0 + (x1-x0)*p/(math.pi/2)
    Y = lambda v: yb - (yb-yt)*v/vmax
    pts = [(X(p), Y(f(p))) for p in [math.pi/2*i/200 for i in range(201)]]
    c.iri_path(pts, 4, 235)
    pm = math.atan(1/math.sqrt(2))
    c.orb(X(pm), Y(vmax), 18, glow=70)
    c.text(x0, yb + 14, "flat star", "sans", 20, QUIET, 230)
    c.text(x1, yb + 14, "a line", "sans", 20, QUIET, 230, align="right")
    rows = ["the three axes are perpendicular", "all twelve edges are equal", "the volume is the largest it can be"]
    yy = y + 450
    for i, s in enumerate(rows):
        c.text(150, yy + i*52, f"{i+1}", "serif", 32, BRIGHT, 255)
        c.text(200, yy + i*52 + 4, s, "sansm", 24, INK, 240, maxw=760)
    c.quote(80, yy + 190, 920, "At the top the volume stops changing, like a ball at the top of its throw. A natural centre for breathing.", 28)
    return c

@card
def c4(n):
    c = V4(n, T, "Two Kinds of Centre",
           "Physics knows two field pictures meeting in one point. In both, lines go in and come out through the centre.", EB)
    y = c.body_top + 40
    cy = y + 210
    # left: spine-fan null (two equal sources), field zero at centre
    L = 280
    c.dot(L, cy - 150, 6, BRIGHT, 255, glow=50); c.dot(L, cy + 150, 6, BRIGHT, 255, glow=50)
    for sgn in (-1, 1):
        c.ln([(L, cy + sgn*140), (L, cy + sgn*16)], SILVER, 200, 2)
        head(c, [(L, cy + sgn*140), (L, cy + sgn*70), (L, cy + sgn*16)], SILVER, 220, 10)
    for sgn in (-1, 1):
        for k in (0.6, 1.0, 1.5):
            pts = [(L + sgn*(14 + 170*t), cy + (1 if k > 0 else -1)*0) for t in [i/20 for i in range(21)]]
        c.iri_path([(L + sgn*14, cy), (L + sgn*190, cy)], 3, 230)
        head(c, [(L + sgn*14, cy), (L + sgn*120, cy), (L + sgn*190, cy)], INK, 230, 10)
        for off in (40, 80):
            arc = [(L + sgn*(18 + 170*t), cy + off*(1 - t)**2 - 0) for t in [i/30 for i in range(31)]]
            c.ln([(p[0], cy - (p[1]-cy)) for p in arc], SILVER, 140, 1.4)
            c.ln(arc, SILVER, 140, 1.4)
    c.rings(L, cy, [9], a=(220,))
    c.ctext(L, cy + 190, "stillness", "serif", 32, BRIGHT, 255, maxw=300)
    c.ctext(L, cy + 232, "field is zero at the centre", "sans", 20, QUIET, 230, maxw=320)
    # right: point dipole, r = C sin^2 theta, all lines through centre
    R = 800
    for C in (60, 110, 170):
        for sgn in (-1, 1):
            pts = []
            for i in range(121):
                th = math.pi*i/120
                rr = C*math.sin(th)**2
                pts.append((R + sgn*rr*math.sin(th), cy - rr*math.cos(th)))
            c.ln(pts, SILVER, 170, 1.6)
    c.iri_path([(R, cy - 180), (R, cy + 180)], 2.5, 200)
    c.dot(R, cy, 7, BRIGHT, 255, glow=90)
    c.ctext(R, cy + 190, "source", "serif", 32, BRIGHT, 255, maxw=300)
    c.ctext(R, cy + 232, "field grows without bound", "sans", 20, QUIET, 230, maxw=320)
    c.quote(80, y + 520, 920, "Open question: is the centre of the One Act both at once?", 30)
    return c

if __name__ == "__main__":
    for i, f in enumerate(cards, 1):
        p = f(i).save(os.path.join(OUT, f"toe-{i:02d}.png"))
        g = ImageOps.grayscale(Image.open(p)).convert("RGB")
        g.save(p, optimize=True); print(p)
