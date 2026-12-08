import math, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from fig import Fig, tsp

OUT = sys.argv[1]
FIGS = {}
def fig(fn):
    FIGS[fn.__name__.replace("_", "-")] = fn
    return fn

pi, sin, cos, exp, sqrt, log = math.pi, math.sin, math.cos, math.exp, math.sqrt, math.log
sinh, cosh = math.sinh, math.cosh

def normal(x, m=0, s=1):
    return exp(-(x - m) ** 2 / (2 * s * s)) / (s * sqrt(2 * pi))

# ---------------- Dynamics and Relativity ----------------
@fig
def dr_cyclotron():
    F = Fig((-1.6, 1.6), (-1.15, 1.15), 320, 200, (10, 10, 10, 10), "Charge circling in a uniform magnetic field")
    for i in range(-3, 4):
        for j in range(-2, 3):
            if (i, j) != (0, 0):
                F.dot(i * 0.48, j * 0.45, "m dt", 1.6)
    F.param(lambda t: (cos(t), sin(t)), 0, 2 * pi, "c")
    a = 0.6
    F.dot(cos(a), sin(a), "dt", 3.5)
    F.arrow(cos(a), sin(a), cos(a) - 0.55 * sin(a), sin(a) + 0.55 * cos(a), "c2")
    F.arrow(cos(a), sin(a), 0.45 * cos(a), 0.45 * sin(a), "c")
    F.line(0, 0, cos(-0.9), sin(-0.9), "d")
    F.text(0.62 * cos(-0.9) + 0.12, 0.62 * sin(-0.9), "r = mv/qB", "start")
    F.text(cos(a) - 0.55 * sin(a) - 0.05, sin(a) + 0.55 * cos(a) + 0.05, "v", "end")
    F.text(0.55 * cos(a) - 0.05, 0.55 * sin(a) - 0.18, "qv×B", "middle")
    F.text(-1.5, 1.0, "B out of page", "start", "t s")
    return F

@fig
def dr_potential():
    F = Fig((-2.4, 2.6), (-1.6, 1.6), title="Potential V(x) with energy E and turning points")
    V = lambda x: 0.25 * x ** 4 - x ** 2 + 0.25 * x
    F.axes("x", "V", 0, 0, y0=-1.6)
    E = -0.35
    # allowed region shading where V<E
    xs = [x / 200 for x in range(-480, 520)]
    reg = [x for x in xs if V(x) <= E]
    # left well only between turning points
    left = [x for x in reg if x < 0]
    F.fill_between(V, left[0], left[-1], lambda x: E, "f")
    F.curve(V, -2.3, 2.45, "c")
    F.line(-2.3, E, 2.45, E, "d")
    F.text(-2.35, E + 0.1, "E", "start")
    for x in (left[0], left[-1]):
        F.dot(x, E, "dt")
    F.text((left[0] + left[-1]) / 2, 0.55, "turning points", "middle", "t s")
    F.line(left[0], E + 0.05, (left[0] + left[-1]) / 2 - 0.2, 0.45, "m")
    F.line(left[-1], E + 0.05, (left[0] + left[-1]) / 2 + 0.2, 0.45, "m")
    F.dot(0.12, V(0.12), "dt c2")
    F.text(0.25, V(0.12) + 0.2, "unstable", "start", "t s")
    F.text(1.37, V(1.37) - 0.25, "stable (V″>0)", "middle", "t s")
    return F

@fig
def dr_damping():
    F = Fig((0, 10), (-1.05, 1.15), title="Underdamped, critically damped and overdamped motion")
    F.axes("t", "x", 0, 0, y0=-1.05)
    g = 0.25
    F.curve(lambda t: exp(-g * t), 0, 10, "d")
    F.curve(lambda t: -exp(-g * t), 0, 10, "d")
    F.curve(lambda t: exp(-g * t) * cos(2.2 * t), 0, 10, "c")
    F.curve(lambda t: (1 + 1.3 * t) * exp(-1.3 * t), 0, 10, "c2")
    l1, l2 = -0.35, -3.0
    F.curve(lambda t: (l2 * exp(l1 * t) - l1 * exp(l2 * t)) / (l2 - l1), 0, 10, "c3")
    F.text(3.0, 0.62, "overdamped", "start", "t s")
    F.text(1.9, 0.18, "critical", "start", "t s")
    F.text(5.2, -0.55, "underdamped", "start", "t s")
    return F

@fig
def dr_veff():
    F = Fig((0, 6), (-1.15, 1.3), title="Effective potential for an inverse-square force")
    F.axes("r", "V_eff", 0, 0, y0=-1.15)
    V = lambda r: 1 / (r * r) - 2 / r
    F.curve(V, 0.42, 6, "c")
    E1 = -0.6
    r1, r2 = (1 - sqrt(1 + E1)) / (-E1), (1 + sqrt(1 + E1)) / (-E1)
    F.line(r1, E1, r2, E1, "c2")
    F.dot(r1, E1, "dt")
    F.dot(r2, E1, "dt")
    F.text(r2 + 0.15, E1 - 0.04, "E<0: bounded, r₁ ≤ r ≤ r₂", "start", "t s")
    E2 = 0.45
    rp = (1 + sqrt(1 + E2)) / E2 if E2 else 0
    rmin = (-1 + sqrt(1 + E2)) / E2
    F.line(rmin, E2, 6, E2, "c2")
    F.dot(rmin, E2, "dt")
    F.text(6, E2 + 0.1, "E>0: unbounded", "end", "t s")
    F.dot(1, -1, "dt c3")
    F.text(1.2, -1.07, "circular orbit", "start", "t s")
    return F

@fig
def dr_conics():
    F = Fig((-3.2, 1.6), (-1.75, 1.75), 300, 220, (8, 8, 8, 8), "Orbits r = l/(1 + e cos θ)")
    F.line(-3.2, 0, 1.6, 0, "a")
    for e, cls, lab in ((0, "c3", "e=0"), (0.6, "c", "e<1"), (1, "c2", "e=1"), (1.6, "m", "e>1")):
        pts = []
        for i in range(-400, 401):
            th = pi * i / 400
            d = 1 + e * cos(th)
            if d <= 0.05:
                if len(pts) > 1:
                    F.pts(pts, cls)
                pts = []
                continue
            r = 1 / d
            x, y = r * cos(th), r * sin(th)
            if -3.2 <= x <= 1.6 and -1.75 <= y <= 1.75:
                pts.append((x, y))
            else:
                if len(pts) > 1:
                    F.pts(pts, cls)
                pts = []
        if len(pts) > 1:
            F.pts(pts, cls)
    F.dot(0, 0, "dt", 3.2)
    F.text(0.05, -0.2, "focus", "start", "t s")
    F.text(-1.0, 0.82, "circle", "middle", "t s")
    F.text(-2.5, 0.42, "ellipse", "middle", "t s")
    F.text(-2.6, 1.55, "parabola", "middle", "t s")
    F.text(0.55, 1.5, "hyperbola", "start", "t s")
    return F

@fig
def dr_kepler():
    F = Fig((-2.3, 2.3), (-1.4, 1.4), 300, 190, (6, 6, 6, 6), "Kepler's second law: equal areas in equal times")
    a, b = 2.0, 1.25
    c = sqrt(a * a - b * b)
    E = lambda t: (a * cos(t), b * sin(t))
    # sectors from focus (c,0)
    for t0, t1 in ((-0.35, 0.35), (2.55, 3.0)):
        pts = [(c, 0)] + [E(t0 + (t1 - t0) * i / 40) for i in range(41)]
        F.pts(pts, "f", close=True)
    F.param(E, 0, 2 * pi, "c")
    F.dot(c, 0, "dt c3", 4)
    F.text(c, -0.3, "Sun (focus)", "middle", "t s")
    F.line(-a, 0, a, 0, "d")
    F.text(-1.0, 0.1, "a", "middle")
    F.text(2.05, 0.6, "fast", "start", "t s")
    F.text(-2.15, 0.6, "slow", "end", "t s")
    return F

@fig
def dr_scatter():
    A, B = 0.75, 1.0
    C = sqrt(A * A + B * B)
    al = math.atan2(A, B)
    rot = lambda x, y: (x * cos(al) - y * sin(al), x * sin(al) + y * cos(al))
    pts = [rot(x, C + A * sqrt(1 + x * x / (B * B))) for x in [-4.5 + 9 * i / 300 for i in range(301)]]
    F = Fig((-3.4, 3.0), (-0.5, 3.4), 320, 200, (6, 6, 6, 6), "Repulsive scattering: impact parameter b and scattering angle θ")
    F.pts([p for p in pts if -3.4 <= p[0] <= 3.0 and -0.5 <= p[1] <= 3.4], "c")
    F.dot(0, 0, "dt c3", 4)
    F.text(0.15, -0.35, "centre", "start", "t s")
    F.line(-3.4, 0, 3.0, 0, "m")
    F.line(-3.4, B, 3.0, B, "d")
    F.arrow(-3.2, B, -2.4, B, "c2")
    F.arrow(-3.0, 0, -3.0, B, "a", 4)
    F.arrow(-3.0, B, -3.0, 0, "a", 4)
    F.text(-2.9, B / 2, "b", "start")
    # outgoing asymptote direction
    d = rot(B, A)
    O = rot(0, C)
    F.line(O[0], O[1], O[0] + 3 * d[0], O[1] + 3 * d[1], "d")
    F.text(O[0] + 0.9, O[1] + 0.22, "θ", "start")
    return F

@fig
def dr_com():
    F = Fig((-0.3, 4), (-0.3, 2.6), 300, 190, (6, 6, 6, 6), "Centre of mass R of a system of particles")
    ps = [(1.0, 1.9, 6), (3.3, 1.5, 4), (2.2, 0.5, 8), (0.8, 0.7, 3)]
    M = sum(m for *_, m in ps)
    R = (sum(x * m for x, _, m in ps) / M, sum(y * m for _, y, m in ps) / M)
    for x, y, m in ps:
        F.arrow(0, 0, x, y, "m", 5)
        F.circle(x, y, 2 + m * 0.55, "dt")
        F.text(x + 0.12, y + 0.12, "m", "start", "t s")
    F.arrow(0, 0, R[0], R[1], "c", 7)
    F.dot(R[0], R[1], "dt c3", 4)
    F.text(R[0] + 0.12, R[1] - 0.2, "R = Σmᵢrᵢ / M", "start")
    F.text(0, -0.2, "O", "middle")
    return F

@fig
def dr_inertia():
    F = Fig((-2, 2), (-1.3, 1.5), 300, 190, (6, 6, 6, 6), "Moment of inertia: mass at distance from the axis")
    F.line(0, -1.3, 0, 1.45, "d")
    F.text(0.1, 1.3, "axis", "start", "t s")
    F.param(lambda t: (1.5 * cos(t) - 0.2, 0.75 * sin(t) + 0.1 * sin(3 * t)), 0, 2 * pi, "c", close=True)
    F.param(lambda t: (1.5 * cos(t) - 0.2, 0.75 * sin(t) + 0.1 * sin(3 * t)), 0, 2 * pi, "f", close=True)
    F.dot(0.95, 0.25, "dt", 3)
    F.text(1.0, 0.36, "dm", "start", "t s")
    F.arrow(0, 0.25, 0.92, 0.25, "c2", 5)
    F.text(0.45, 0.33, "r⊥", "middle")
    F.param(lambda t: (0.35 * cos(t), 1.15 + 0.1 * sin(t)), 0.4, 2 * pi - 0.4, "c2")
    F.arrow(*F.P(0.35 * cos(-0.4), 1.15 + 0.1 * sin(-0.4)), *F.P(0.35 * cos(-0.15), 1.15 + 0.1 * sin(-0.15)), "c2", 5, px=True)
    F.text(-1.85, -1.15, "I = ∫ r⊥² dm", "start")
    return F

@fig
def dr_perp_axis():
    F = Fig((-1.6, 2.2), (-1.2, 1.7), 300, 200, (6, 6, 6, 6), "Perpendicular axis theorem for a lamina")
    k = (-0.75, -0.55)  # oblique x direction
    F.param(lambda t: (0.6 + 1.1 * cos(t) + 0.55 * k[0] * sin(t) * 1.2, 0.2 + 0.3 * sin(t) + 0.2 * cos(2 * t) * 0.3), 0, 2 * pi, "f", close=True)
    F.param(lambda t: (0.6 + 1.1 * cos(t) + 0.55 * k[0] * sin(t) * 1.2, 0.2 + 0.3 * sin(t) + 0.2 * cos(2 * t) * 0.3), 0, 2 * pi, "c", close=True)
    F.arrow(0, 0, 2.1, 0, "a", 5)
    F.arrow(0, 0, 0, 1.6, "a", 5)
    F.arrow(0, 0, -1.1, -0.85, "a", 5)
    F.text(2.1, -0.18, "y", "end")
    F.text(0.08, 1.5, "z", "start")
    F.text(-1.1, -1.05, "x", "middle")
    F.text(-1.5, 1.45, "I_z = I_x + I_y", "start")
    F.text(1.9, 0.62, "lamina in z = 0", "end", "t s")
    return F

@fig
def dr_par_axis():
    F = Fig((-2, 2.2), (-1.2, 1.5), 300, 190, (6, 6, 6, 6), "Parallel axis theorem")
    F.param(lambda t: (1.1 * cos(t) - 0.6, 0.7 * sin(t)), 0, 2 * pi, "f", close=True)
    F.param(lambda t: (1.1 * cos(t) - 0.6, 0.7 * sin(t)), 0, 2 * pi, "c", close=True)
    F.line(-0.6, -1.15, -0.6, 1.4, "d")
    F.line(1.5, -1.15, 1.5, 1.4, "c2")
    F.dot(-0.6, 0, "dt c3", 3.5)
    F.text(-0.7, -0.2, "G", "end")
    F.arrow(-0.6, 1.0, 1.5, 1.0, "a", 5)
    F.arrow(1.5, 1.0, -0.6, 1.0, "a", 5)
    F.text(0.45, 1.1, "d", "middle")
    F.text(2.15, -1.05, "I = I_G + Md²", "end")
    return F

@fig
def dr_rolling():
    F = Fig((-2.2, 2.6), (-0.25, 2.35), 300, 180, (6, 6, 6, 6), "Rolling without slipping: contact point at rest")
    F.line(-2.2, 0, 2.6, 0, "a")
    F.circle(0, 1, F.sy(1), "c")
    F.dot(0, 1, "dt")
    F.dot(0, 0, "dt c3", 3)
    F.arrow(0, 2, 1.7, 2, "c2")
    F.arrow(0, 1, 0.85, 1, "c2")
    F.text(1.75, 1.92, "2v", "start")
    F.text(0.9, 0.92, "v = aω", "start")
    F.text(0.12, 0.12, "v = 0", "start", "t s")
    F.param(lambda t: (0.45 * cos(t), 1 + 0.45 * sin(t)), 2.4, 0.9, "m", 30)
    F.arrow(*F.P(0.45 * cos(1.05), 1 + 0.45 * sin(1.05)), *F.P(0.45 * cos(0.85), 1 + 0.45 * sin(0.85)), "m", 5, px=True)
    F.text(-0.6, 1.4, "ω", "end")
    return F

@fig
def dr_rotating():
    F = Fig((-1.4, 1.6), (-0.3, 1.5), 300, 170, (6, 6, 6, 6), "Rotating frame S′ turning at angular velocity ω")
    F.arrow(0, 0, 1.5, 0, "a", 5)
    F.arrow(0, 0, 0, 1.45, "a", 5)
    F.text(1.5, -0.18, "x", "end")
    F.text(0.08, 1.38, "y", "start")
    th = 0.55
    F.arrow(0, 0, 1.35 * cos(th), 1.35 * sin(th), "c", 6)
    F.arrow(0, 0, -1.25 * sin(th), 1.25 * cos(th), "c", 6)
    F.text(1.35 * cos(th) + 0.05, 1.35 * sin(th), "x′", "start")
    F.text(-1.25 * sin(th) - 0.05, 1.25 * cos(th), "y′", "end")
    F.param(lambda t: (0.5 * cos(t), 0.5 * sin(t)), 0.05, th - 0.05, "c2", 20)
    F.text(0.62, 0.15, "ωt", "start")
    F.text(-1.35, 0.1, "(dv/dt)_S = (dv/dt)_S′ + ω×v", "start", "t s")
    return F

@fig
def dr_coriolis():
    F = Fig((-1.3, 1.3), (-1.15, 1.15), 280, 200, (6, 6, 6, 6), "Coriolis deflection on a rotating disc")
    F.param(lambda t: (cos(t), sin(t)), 0, 2 * pi, "m")
    F.param(lambda t: (1.12 * cos(t), 1.12 * sin(t)), 0.3, 1.1, "c2", 20)
    F.arrow(*F.P(1.12 * cos(1.0), 1.12 * sin(1.0)), *F.P(1.12 * cos(1.15), 1.12 * sin(1.15)), "c2", 5, px=True)
    F.text(1.0, 0.95, "ω", "start")
    # straight in inertial frame (dashed), curved in rotating frame
    F.line(0, 0, 0, 1, "d")
    w = 1.0
    F.param(lambda t: (t * sin(-w * t), t * cos(-w * t)), 0, 1, "c")
    F.dot(0, 0, "dt")
    F.text(0.05, 1.03, "inertial", "middle", "t s")
    F.text(0.55, 0.5, "seen in S′", "start", "t s")
    F.text(-1.25, -1.05, "F = −2mω×v", "start")
    return F

@fig
def dr_spacetime():
    F = Fig((-0.3, 2.2), (-0.3, 2.2), 260, 240, (8, 8, 8, 8), "Spacetime diagram with boosted axes")
    F.arrow(0, 0, 2.1, 0, "a", 5)
    F.arrow(0, 0, 0, 2.1, "a", 5)
    F.text(2.1, -0.15, "x", "end")
    F.text(0.07, 2.02, "ct", "start")
    F.line(0, 0, 2.05, 2.05, "d")
    F.text(1.85, 2.0, "light", "end", "t s")
    b = 0.45
    F.arrow(0, 0, 2.0, 2.0 * b, "c", 6)
    F.arrow(0, 0, 2.0 * b, 2.0, "c", 6)
    F.text(2.05, 2.0 * b + 0.07, "x′", "end")
    F.text(2.0 * b + 0.07, 2.0, "ct′", "start")
    F.text(1.95, 0.35, "ct = (v/c)x", "end", "t s")
    F.text(0.12, 1.4, "ct = (c/v)x", "start", "t s")
    # line of simultaneity in S'
    F.line(0.3, 1.0, 1.6, 1.0 + 1.3 * b, "c2")
    F.text(1.62, 1.0 + 1.3 * b + 0.08, "t′ = const", "start", "t s")
    return F

@fig
def dr_dilation():
    F = Fig((0, 1.05), (0, 5.2), title="Lorentz factor γ = 1/√(1 − v²/c²)")
    F.axes("v/c", "γ", 0, 0)
    F.curve(lambda v: 1 / sqrt(1 - v * v), 0, 0.999, "c", 400)
    F.line(1, 0, 1, 5.2, "d")
    F.line(0, 1, 1.0, 1, "m")
    F.text(0.02, 1.15, "1", "start", "t s")
    F.text(0.3, 3.6, "T = γT′,  L = L′/γ", "start")
    return F

@fig
def dr_decay():
    F = Fig((-2.6, 2.6), (-1, 1.2), 320, 150, (6, 6, 6, 6), "Two-photon decay in the rest frame and the lab frame")
    F.dot(-1.4, 0, "dt c3", 4)
    F.arrow(-1.4, 0, -0.5, 0, "c")
    F.arrow(-1.4, 0, -2.3, 0, "c")
    F.text(-1.4, -0.4, "rest frame: back to back,", "middle", "t s")
    F.text(-1.4, -0.65, "E = ½mc² each", "middle", "t s")
    F.dot(1.0, 0, "dt c3", 4)
    F.arrow(0.3, 0, 0.9, 0, "c2")
    F.arrow(1.0, 0, 2.3, 0.75, "c")
    F.arrow(1.0, 0, 1.6, -0.6, "c")
    F.text(1.4, -0.85, "lab frame", "middle", "t s")
    F.text(0.0, 0.9, "P·P = m²c² is invariant", "middle", "t s")
    return F

@fig
def dr_hyperbola():
    F = Fig((-0.4, 2.4), (-1.6, 1.6), 260, 220, (8, 8, 8, 8), "Constant proper acceleration: a hyperbola in spacetime")
    F.arrow(0, -1.6, 0, 1.55, "a", 5)
    F.arrow(-0.4, 0, 2.35, 0, "a", 5)
    F.text(0.07, 1.47, "ct", "start")
    F.text(2.35, -0.15, "x", "end")
    F.line(0, 0, 1.6, 1.6, "d")
    F.line(0, 0, 1.6, -1.6, "d")
    X0 = 0.6
    F.param(lambda s: (X0 * math.cosh(s), X0 * math.sinh(s)), -1.7, 1.7, "c")
    F.text(X0 - 0.05, 0.1, "c²/a′", "end", "t s")
    F.text(1.75, 1.15, "u → c", "start", "t s")
    return F

# ---------------- Differential Equations ----------------
@fig
def de_slope_field():
    F = Fig((-0.2, 4), (-1.2, 2.6), title="Slope field of dy/dt = t − y with solution curves")
    F.axes("t", "y", 0, 0, y0=-1.2)
    f = lambda t, y: t - y
    for i in range(1, 16):
        for j in range(0, 14):
            t, y = 0.25 * i, -1.0 + 0.27 * j
            s = f(t, y)
            X, Y = F.P(t, y)
            dx, dy = F.sx(1), -F.sy(s)
            n = math.hypot(dx, dy)
            dx, dy = 5.5 * dx / n, 5.5 * dy / n
            F.raw('<line class="m" x1="%.1f" y1="%.1f" x2="%.1f" y2="%.1f"/>' % (X - dx, Y - dy, X + dx, Y + dy))
    for C in (-1.5, 0, 1.5, 3):
        F.curve(lambda t: t - 1 + C * exp(-t), 0, 4, "c")
    F.curve(lambda t: t - 1, 0, 4, "c2")
    F.text(3.9, 2.3, "y = t − 1", "end", "t s")
    return F

@fig
def de_stability():
    F = Fig((0, 6), (-0.6, 1.7), title="Logistic equation: y = 1 stable, y = 0 unstable")
    F.axes("t", "y", 0, 0, y0=-0.6)
    for y0 in (0.05, 0.2, 0.5, 1.5, 1.25):
        F.curve(lambda t: y0 * exp(t) / (1 - y0 + y0 * exp(t)), 0, 6, "c")
    for y0 in (-0.02, -0.05):
        F.curve(lambda t: y0 * exp(t) / (1 - y0 + y0 * exp(t)), 0, 6, "c3")
    F.line(0, 1, 6, 1, "c2")
    F.text(5.9, 1.08, "stable", "end", "t s")
    F.text(5.9, 0.07, "unstable", "end", "t s")
    F.text(5.9, -0.45, "dy/dt = y(1 − y)", "end", "t s")
    return F

@fig
def de_cobweb():
    F = Fig((0, 1), (0, 1), 240, 220, (24, 10, 10, 22), "Cobweb diagram for x_{n+1} = f(x_n)")
    F.axes("xₙ", "xₙ₊₁", 0, 0)
    r = 2.8
    f = lambda x: r * x * (1 - x)
    F.line(0, 0, 1, 1, "m")
    F.curve(f, 0, 1, "c")
    x = 0.1
    pts = [(x, 0)]
    for _ in range(14):
        y = f(x)
        pts += [(x, y), (y, y)]
        x = y
    F.pts(pts, "c2")
    xs = 1 - 1 / r
    F.dot(xs, xs, "dt c3", 3)
    F.text(xs + 0.1, xs - 0.2, "fixed point", "start", "t s")
    return F

@fig
def de_delta():
    F = Fig((-3, 3), (0, 2.3), title="Unit-area spikes D(t; ε) concentrating at t = 0")
    F.axes("t", "", 0, 0, arrows=True)
    for e, cls in ((1, "m"), (0.5, "c2"), (0.2, "c")):
        F.curve(lambda t: normal(t, 0, e), -3, 3, cls, 300)
    F.text(0.25, 2.0, "ε → 0", "start", "t s")
    return F

@fig
def de_step_ramp():
    F = Fig((-2, 2), (-0.3, 1.8), title="Heaviside step H(x) and ramp r(x)")
    F.axes("x", "", 0, 0, y0=-0.3)
    F.line(-2, 0, 0, 0, "c")
    F.line(0, 1, 2, 1, "c")
    F.dot(0, 1, "o", 2.6)
    F.dot(0, 0, "o", 2.6)
    F.line(0, 0, 1.75, 1.75, "c2")
    F.text(1.95, 1.1, "H", "end")
    F.text(1.6, 1.65, "r", "end")
    return F

@fig
def de_contours():
    F = Fig((-2, 2), (-1.5, 1.5), 300, 220, (8, 8, 8, 8), "Contours of f with ∇f perpendicular to them")
    for k in (0.4, 0.9, 1.4, 1.9):
        F.param(lambda t: (k * 1.3 * cos(t), k * 0.75 * sin(t)), 0, 2 * pi, "m" if k != 1.4 else "c")
    t = 0.9
    x, y = 1.4 * 1.3 * cos(t), 1.4 * 0.75 * sin(t)
    gx, gy = x / 1.3 ** 2, y / 0.75 ** 2
    n = math.hypot(gx, gy)
    F.arrow(x, y, x + 0.6 * gx / n, y + 0.6 * gy / n, "c2")
    tx, ty = -1.3 * sin(t), 0.75 * cos(t)
    m = math.hypot(tx, ty)
    F.line(x - 0.6 * tx / m, y - 0.6 * ty / m, x + 0.6 * tx / m, y + 0.6 * ty / m, "d")
    F.dot(x, y, "dt")
    F.text(x + 0.6 * gx / n + 0.05, y + 0.6 * gy / n, "∇f", "start")
    F.text(x - 0.62 * tx / m, y - 0.6 * ty / m + 0.12, "df/ds = 0", "middle", "t s")
    return F

@fig
def de_stationary():
    F = Fig((0, 3), (0, 1), 330, 120, (4, 4, 4, 18), "Contours near a minimum, a maximum and a saddle")
    for cx, lab, kind in ((0.5, "minimum", "min"), (1.5, "maximum", "max"), (2.5, "saddle", "saddle")):
        if kind == "saddle":
            for c in (0.04, 0.12, -0.04, -0.12):
                for s in (1, -1):
                    pts = []
                    for i in range(-30, 31):
                        u = 0.4 * i / 30
                        v2 = u * u - c
                        if v2 >= 0:
                            pts.append((cx + (u if c > 0 else s * sqrt(v2)), 0.5 + (s * sqrt(v2) if c > 0 else u)))
                    F.pts([p for p in pts if abs(p[0] - cx) < 0.42 and abs(p[1] - 0.5) < 0.45], "c" if abs(c) < 0.1 else "m")
            F.line(cx - 0.4, 0.1, cx + 0.4, 0.9, "d")
            F.line(cx - 0.4, 0.9, cx + 0.4, 0.1, "d")
        else:
            for r in (0.1, 0.2, 0.3, 0.4):
                F.param(lambda t: (cx + r * 0.9 * cos(t), 0.5 + r * sin(t)), 0, 2 * pi, "c" if r == 0.2 else "m")
        F.dot(cx, 0.5, "dt", 2.4)
        F.text(cx, -0.1, lab, "middle", "t s", dy=4)
    return F

@fig
def de_phase_portraits():
    F = Fig((0, 4), (0, 1), 340, 120, (4, 4, 4, 18), "Phase portraits: stable node, saddle, stable spiral, centre")
    R = 0.42
    def clipped(pts, cx):
        return [p for p in pts if abs(p[0] - cx) <= R and abs(p[1] - 0.5) <= R]
    labs = ["stable node", "saddle", "stable spiral", "centre"]
    for k, lab in enumerate(labs):
        cx = 0.5 + k
        s = 0.42
        if k == 0:
            for a in [i * pi / 4 for i in range(8)]:
                F.pts(clipped([(cx + s * exp(-t) * cos(a), 0.5 + s * exp(-2 * t) * sin(a) * 1.0) for t in [j / 30 for j in range(0, 120)]], cx), "c")
        elif k == 1:
            for a in (0.15, -0.15, pi - 0.15, pi + 0.15):
                F.pts(clipped([(cx + 0.05 * exp(t) * cos(a) * 1.0 * (1 if cos(a) > 0 else 1), 0.5 + 0.4 * exp(-t) * (1 if sin(a) > 0 else -1)) for t in [j / 30 for j in range(0, 150)]], cx), "c")
            F.line(cx - R, 0.5, cx + R, 0.5, "c2")
            F.line(cx, 0.5 - R, cx, 0.5 + R, "c2")
        elif k == 2:
            F.pts([(cx + 0.4 * exp(-0.18 * t) * cos(t), 0.5 + 0.4 * exp(-0.18 * t) * sin(t)) for t in [j / 20 for j in range(0, 400)]], "c")
        else:
            for r in (0.13, 0.26, 0.39):
                F.param(lambda t: (cx + r * cos(t), 0.5 + 0.8 * r * sin(t)), 0, 2 * pi, "c")
        F.dot(cx, 0.5, "dt", 2.2)
        F.text(cx, -0.1, lab, "middle", "t s", dy=4)
    return F

# ---------------- Probability ----------------
@fig
def pr_partition():
    F = Fig((0, 4), (0, 2), 300, 160, (6, 6, 6, 6), "Law of total probability: a partition B₁, …, B₄ cutting A")
    F.rect(0.1, 0.1, 3.9, 1.9, "fb")
    for x in (1.1, 2.0, 2.9):
        F.line(x, 0.1, x, 1.9, "a")
    F.param(lambda t: (2.0 + 1.35 * cos(t), 1.0 + 0.6 * sin(t)), 0, 2 * pi, "f", close=True)
    F.param(lambda t: (2.0 + 1.35 * cos(t), 1.0 + 0.6 * sin(t)), 0, 2 * pi, "c", close=True)
    for i, x in enumerate((0.6, 1.55, 2.45, 3.4)):
        F.text(x, 1.7, "B" + "₁₂₃₄"[i], "middle")
    F.text(2.0, 0.95, "A", "middle")
    return F

@fig
def pr_binomial():
    F = Fig((-0.7, 10.7), (0, 0.3), title="Binomial(10, 0.3) probabilities")
    F.axes("k", "", -0.7, 0, arrows=False)
    n, p = 10, 0.3
    for k in range(n + 1):
        q = math.comb(n, k) * p ** k * (1 - p) ** (n - k)
        F.rect(k - 0.35, 0, k + 0.35, q, "fb")
        F.line(k - 0.35, q, k + 0.35, q, "c")
        if k % 2 == 0:
            F.text(k, -0.03, str(k), "middle", "t s", dy=6)
    F.text(9.8, 0.25, "n = 10, p = 0.3", "end", "t s")
    return F

@fig
def pr_poisson():
    F = Fig((-0.7, 12.7), (0, 0.4), title="Poisson probabilities for λ = 1 and λ = 4")
    F.axes("k", "", -0.7, 0, arrows=False)
    for lam, off, cls in ((1, -0.2, "c"), (4, 0.2, "c2")):
        for k in range(13):
            q = exp(-lam) * lam ** k / math.factorial(k)
            F.line(k + off, 0, k + off, q, cls)
            F.dot(k + off, q, "dt " + cls, 2.2)
    F.text(2.0, 0.37, "λ = 1", "start", "t s")
    F.text(6.6, 0.2, "λ = 4", "start", "t s")
    return F

@fig
def pr_markov():
    F = Fig((0, 4), (-0.1, 1.4), title="Markov: a·1{X ≥ a} ≤ X")
    F.axes("x", "", 0, 0, y0=-0.1)
    a = 1.5
    F.line(0, 0, 3.8, 3.8 / 3, "c")
    F.line(0, 0, a, 0, "c2")
    F.line(a, a / 3, 3.8, a / 3, "c2")
    F.dot(a, a / 3, "dt c2")
    F.dot(a, 0, "o", 2.4)
    F.text(3.75, 1.32, "x/a", "end")
    F.text(3.75, a / 3 - 0.12, "1{x ≥ a}", "end", "t s")
    F.text(a, -0.1, "a", "middle", "t", dy=6)
    return F

@fig
def pr_convex():
    F = Fig((0, 4), (0, 2.4), title="Convex f lies below its chords")
    f = lambda x: 0.22 * (x - 1.7) ** 2 + 0.3
    F.axes("x", "", 0, 0)
    F.curve(f, 0.1, 4, "c")
    a, b = 0.4, 3.6
    F.line(a, f(a), b, f(b), "c2")
    F.dot(a, f(a), "dt")
    F.dot(b, f(b), "dt")
    t = 0.6
    m = t * a + (1 - t) * b
    F.line(m, f(m), m, t * f(a) + (1 - t) * f(b), "d")
    F.dot(m, f(m), "dt")
    F.text(m + 0.08, f(m) - 0.18, "f(tx+(1−t)y)", "start", "t s")
    F.text(m - 0.05, t * f(a) + (1 - t) * f(b) + 0.15, "tf(x)+(1−t)f(y)", "end", "t s")
    return F

@fig
def pr_walk():
    import random
    rnd = random.Random(7)
    F = Fig((0, 60), (-6, 9), title="Simple random walk with absorbing barriers 0 and a")
    F.axes("n", "Sₙ", 0, 0, y0=-6)
    for seed, cls in ((3, "c"), (11, "c2")):
        rnd.seed(seed)
        s, pts = 2, [(0, 2)]
        for n in range(1, 61):
            s += 1 if rnd.random() < 0.5 else -1
            pts.append((n, s))
            if s in (-5, 8):
                break
        F.pts(pts, cls)
    F.line(0, 8, 60, 8, "d")
    F.line(0, -5, 60, -5, "d")
    F.text(59, 8.3, "a", "end")
    F.text(59, -4.7, "0", "end")
    return F

@fig
def pr_branching():
    F = Fig((0, 4), (0, 3.4), 300, 180, (6, 6, 6, 6), "A branching process family tree")
    import random
    rnd = random.Random(5)
    gen = [(2.0, 3.1)]
    F.dot(2.0, 3.1, "dt c3", 3.5)
    for g in range(1, 4):
        new = []
        kids = [rnd.choice((0, 1, 2, 2, 3)) for _ in gen]
        tot = sum(kids) or 1
        xs = [4 * (i + 0.5) / tot for i in range(tot)]
        i = 0
        for (x, y), k in zip(gen, kids):
            for _ in range(k):
                nx, ny = xs[i], 3.1 - g
                F.line(x, y, nx, ny, "c")
                new.append((nx, ny))
                i += 1
        for x, y in new:
            F.dot(x, y, "dt", 3)
        gen = new
        F.text(0.05, 3.1 - g + 0.1, "X" + "₀₁₂₃"[g] + " = " + str(len(new)), "start", "t s")
    F.text(0.05, 3.2, "X₀ = 1", "start", "t s")
    return F

@fig
def pr_extinction():
    F = Fig((0, 1.05), (0, 1.05), 240, 220, (24, 10, 10, 22), "Extinction probability: smallest root of G(x) = x")
    F.axes("x", "", 0, 0)
    F.line(0, 0, 1, 1, "m")
    G1 = lambda x: 0.25 + 0.25 * x + 0.5 * x * x       # mean 1.25 > 1
    G2 = lambda x: 0.5 + 0.3 * x + 0.2 * x * x          # mean 0.7 < 1
    F.curve(G1, 0, 1, "c")
    F.curve(G2, 0, 1, "c2")
    F.dot(0.5, 0.5, "dt c3", 3.2)
    F.dot(1, 1, "dt", 3)
    F.text(0.52, 0.42, "q < 1 (mean > 1)", "start", "t s")
    F.text(0.3, 0.68, "q = 1", "end", "t s")
    return F

@fig
def pr_cdf():
    F = Fig((-0.5, 5), (0, 1.15), title="A distribution function: right-continuous, from 0 up to 1")
    F.axes("x", "F", 0, 0, x0=-0.5)
    F.curve(lambda x: 0.3 * (1 - exp(-1.2 * x)) if x < 2 else 0.3 * (1 - exp(-2.4)) + 0.3 + 0.38 * (1 - exp(-(x - 2))), 0, 1.99, "c")
    F.curve(lambda x: 0.3 * (1 - exp(-2.4)) + 0.3 + 0.38 * (1 - exp(-(x - 2))) + (0.32 - 0.38 * exp(-3) + 0.38 * exp(-3)) * 0, 2, 5, "c")
    y0 = 0.3 * (1 - exp(-2.4))
    F.dot(2, y0, "o")
    F.dot(2, y0 + 0.3, "dt")
    F.line(-0.5, 1, 5, 1, "d")
    F.text(-0.4, 1.04, "1", "start", "t s")
    F.text(2.1, y0 + 0.13, "jump = P(X = x)", "start", "t s")
    return F

@fig
def pr_densities():
    F = Fig((0, 4), (0, 2.1), title="Exponential densities λe^(−λx)")
    F.axes("x", "f", 0, 0)
    for lam, cls in ((0.5, "m"), (1, "c"), (2, "c2")):
        F.curve(lambda x: lam * exp(-lam * x), 0, 4, cls)
        F.text(0.06, lam + 0.04, "λ = %g" % lam, "start", "t s")
    return F

@fig
def pr_normal():
    F = Fig((-3.6, 3.6), (0, 0.45), title="Standard normal density with ±1σ and ±2σ")
    F.axes("x", "", 0, 0, arrows=False)
    F.fill_between(normal, -2, 2, cls="fb")
    F.fill_between(normal, -1, 1, cls="f")
    F.curve(normal, -3.6, 3.6, "c")
    F.text(0, 0.12, "68%", "middle", "t s")
    F.text(1.5, 0.03, "95%", "middle", "t s")
    for x in (-2, -1, 1, 2):
        F.text(x, -0.02, "%+dσ" % x if x else "", "middle", "t s", dy=10)
    return F

@fig
def pr_gamma():
    F = Fig((0, 8), (0, 1.05), title="Gamma(n, 1) densities")
    F.axes("x", "f", 0, 0)
    for n, cls in ((1, "m"), (2, "c"), (4, "c2")):
        F.curve(lambda x: x ** (n - 1) * exp(-x) / math.factorial(n - 1), 0, 8, cls)
    F.text(0.2, 0.95, "n = 1", "start", "t s")
    F.text(1.2, 0.4, "n = 2", "start", "t s")
    F.text(3.6, 0.23, "n = 4", "start", "t s")
    return F

@fig
def pr_bivariate():
    F = Fig((-3, 3), (-2.4, 2.4), 260, 210, (8, 8, 8, 8), "Contours of a bivariate normal density with correlation")
    F.axes("x₁", "x₂", 0, 0)
    rho = 0.7
    for k in (0.6, 1.2, 1.8, 2.4):
        a, b = k * sqrt(1 + rho), k * sqrt(1 - rho)
        F.param(lambda t: ((a * cos(t) - b * sin(t)) / sqrt(2) * 1.0, (a * cos(t) + b * sin(t)) / sqrt(2)), 0, 2 * pi, "c" if k == 1.2 else "m")
    F.text(2.9, 2.1, "ρ = 0.7", "end", "t s")
    return F

@fig
def pr_lln():
    import random
    rnd = random.Random(3)
    F = Fig((0, 400), (0, 1), title="Running averages of coin tosses settle at 1/2")
    F.axes("n", "Sₙ/n", 0, 0)
    for seed, cls in ((1, "c"), (2, "c2"), (9, "c3")):
        rnd.seed(seed)
        s, pts = 0, []
        for n in range(1, 401):
            s += rnd.random() < 0.5
            pts.append((n, s / n))
        F.pts(pts, cls)
    F.line(0, 0.5, 400, 0.5, "d")
    return F

@fig
def pr_clt():
    F = Fig((-4, 4), (0, 0.45), title="Standardised Binomial(n, ½) approaching N(0, 1)")
    F.axes("z", "", 0, 0, arrows=False)
    n = 16
    s = sqrt(n) / 2
    for k in range(n + 1):
        z0, z1 = (k - 0.5 - n / 2) / s, (k + 0.5 - n / 2) / s
        h = math.comb(n, k) / 2 ** n * s
        F.rect(z0, 0, z1, h, "fb")
    F.curve(normal, -4, 4, "c")
    F.text(3.9, 0.38, "n = 16", "end", "t s")
    return F

@fig
def pr_inverse():
    F = Fig((-0.2, 4), (0, 1.1), title="Inverse transform: X = F⁻¹(U)")
    F.axes("x", "F", 0, 0, x0=-0.2)
    Fx = lambda x: 1 - exp(-x)
    F.curve(Fx, 0, 4, "c")
    u = 0.7
    x = -log(1 - u)
    F.arrow(0, u, x, u, "c2", 5)
    F.arrow(x, u, x, 0, "c2", 5)
    F.text(-0.05, u, "U", "end")
    F.text(x, -0.02, "X", "middle", "t", dy=10)
    F.line(-0.2, 1, 4, 1, "d")
    return F

# ---------------- Analysis I ----------------
@fig
def an_convergence():
    F = Fig((0, 30), (-0.2, 2.2), title="aₙ → a: eventually within ε of a")
    F.axes("n", "aₙ", 0, 0, y0=-0.2)
    a = 1
    F.rect(0, a - 0.25, 30, a + 0.25, "f")
    F.line(0, a, 30, a, "d")
    for n in range(1, 30):
        F.dot(n, a + 1.1 * (-1) ** n / sqrt(n) * 0.9, "dt", 2.2)
    F.line(13, -0.2, 13, 2.2, "c2")
    F.text(13.4, 2.0, "N", "start")
    F.text(29.5, a + 0.32, "a ± ε", "end", "t s")
    return F

@fig
def an_bw():
    F = Fig((0, 40), (-1.3, 1.3), title="A bounded sequence with convergent subsequences")
    F.axes("n", "", 0, 0, y0=-1.3)
    for n in range(1, 40):
        v = (-1) ** n * (1 - 1 / (n + 1))
        F.dot(n, v, "dt c" if n % 2 == 0 else "dt c2", 2.2)
    F.line(0, 1, 40, 1, "d")
    F.line(0, -1, 40, -1, "d")
    F.text(39.5, 1.08, "even terms → 1", "end", "t s")
    F.text(39.5, -1.2, "odd terms → −1", "end", "t s")
    return F

@fig
def an_integral_test():
    F = Fig((0.5, 8), (0, 1.1), title="Integral test: Σaₙ squeezes ∫f")
    F.axes("x", "", 0.5, 0, arrows=False)
    f = lambda x: 1 / x
    for n in range(1, 7):
        F.rect(n, 0, n + 1, f(n), "fb")
        F.rect(n, 0, n + 1, f(n + 1), "f")
    F.curve(f, 0.95, 8, "c")
    F.text(3.4, 0.6, "f(x)", "start")
    return F

@fig
def an_alternating():
    F = Fig((0, 16), (0, 1.1), title="Alternating series: partial sums close in on the sum")
    F.axes("n", "sₙ", 0, 0)
    s, pts = 0, []
    for n in range(1, 16):
        s += (-1) ** (n + 1) / n
        pts.append((n, s))
    F.pts(pts, "m")
    for n, v in pts:
        F.dot(n, v, "dt c" if n % 2 else "dt c2", 2.4)
    F.line(0, log(2), 16, log(2), "d")
    F.text(15.8, log(2) + 0.06, "log 2", "end", "t s")
    return F

@fig
def an_continuity():
    F = Fig((-1, 1), (-1.25, 1.25), title="sin(1/x): no limit at 0")
    F.axes("x", "", 0, 0, arrows=False)
    F.curve(lambda x: sin(1 / x) if x else None, -1, 1, "c", 3000)
    return F

@fig
def an_ivt():
    F = Fig((0, 4), (-0.2, 2.2), title="Intermediate value theorem")
    F.axes("x", "", 0, 0, y0=-0.2)
    f = lambda x: 0.25 + 0.42 * x + 0.32 * sin(2.2 * x)
    a, b = 0.3, 3.6
    F.curve(f, a, b, "c")
    y = 1.0
    F.line(0, y, 4, y, "d")
    F.text(0.05, y + 0.07, "y", "start")
    import bisect
    xs = [a + (b - a) * i / 2000 for i in range(2001)]
    for i in range(2000):
        if (f(xs[i]) - y) * (f(xs[i + 1]) - y) <= 0:
            F.dot(xs[i], y, "dt c3", 3)
            F.line(xs[i], 0, xs[i], y, "m")
    F.dot(a, f(a), "dt")
    F.dot(b, f(b), "dt")
    F.text(a, -0.1, "a", "middle", "t", dy=6)
    F.text(b, -0.1, "b", "middle", "t", dy=6)
    return F

@fig
def an_mvt():
    F = Fig((0, 4), (0, 2.4), title="Mean value theorem: a tangent parallel to the chord")
    F.axes("x", "", 0, 0)
    f = lambda x: 0.4 + 0.25 * x + 0.5 * sin(1.6 * x)
    a, b = 0.3, 3.7
    F.curve(f, 0.1, 3.9, "c")
    m = (f(b) - f(a)) / (b - a)
    F.line(a, f(a), b, f(b), "c2")
    # find c where f'(c)=m
    fp = lambda x: 0.25 + 0.8 * cos(1.6 * x)
    c = min((abs(fp(0.3 + i * 0.001) - m), 0.3 + i * 0.001) for i in range(1, 1200))[1]
    F.line(c - 0.9, f(c) - 0.9 * m, c + 0.9, f(c) + 0.9 * m, "d")
    F.dot(c, f(c), "dt c3", 3)
    F.dot(a, f(a), "dt")
    F.dot(b, f(b), "dt")
    F.text(c, f(c) + 0.15, "c", "middle")
    return F

@fig
def an_taylor():
    F = Fig((-3.6, 3.6), (-1.6, 1.6), title="Taylor polynomials of sin x at 0")
    F.axes("x", "", 0, 0, y0=-1.6)
    F.curve(sin, -3.6, 3.6, "c")
    for n, cls in ((1, "m"), (3, "c2"), (5, "c3")):
        F.curve(lambda x: sum((-1) ** k * x ** (2 * k + 1) / math.factorial(2 * k + 1) for k in range((n + 1) // 2)), -3.6, 3.6, cls)
    F.text(1.55, 1.45, "T₁", "start", "t s")
    F.text(-2.6, 1.45, "T₃", "start", "t s")
    F.text(3.5, 1.2, "T₅", "end", "t s")
    return F

@fig
def an_riemann():
    F = Fig((0, 4.2), (0, 2.3), title="Upper and lower Riemann sums")
    F.axes("x", "", 0, 0)
    f = lambda x: 0.6 + 0.35 * x + 0.35 * sin(2 * x)
    P = [0.3, 0.9, 1.6, 2.2, 3.0, 3.8]
    for x0, x1 in zip(P, P[1:]):
        vals = [f(x0 + (x1 - x0) * i / 50) for i in range(51)]
        F.rect(x0, 0, x1, max(vals), "fb")
        F.rect(x0, 0, x1, min(vals), "f")
    F.curve(f, 0.1, 4.0, "c")
    F.text(3.95, 2.15, "U(f, P) − L(f, P)", "end", "t s")
    return F

@fig
def an_ftc():
    F = Fig((0, 4), (0, 2), title="F(x) = ∫ f: area up to x, and F′(x) = f(x)")
    F.axes("t", "", 0, 0)
    f = lambda x: 0.7 + 0.4 * sin(1.5 * x) + 0.1 * x
    F.fill_between(f, 0.4, 2.5, cls="f")
    F.fill_between(f, 2.5, 2.8, cls="fb")
    F.curve(f, 0.2, 3.9, "c")
    F.text(1.4, 0.4, "F(x)", "middle")
    F.text(2.5, -0.1, "x", "middle", "t", dy=6)
    F.text(2.85, -0.1, "x+h", "start", "t s", dy=6)
    F.text(3.3, 1.35, "≈ h f(x)", "start", "t s")
    return F

@fig
def an_radius():
    F = Fig((-1.7, 1.7), (-1.3, 1.3), 260, 200, (8, 8, 8, 8), "Radius of convergence")
    F.param(lambda t: (cos(t), sin(t)), 0, 2 * pi, "f", close=True)
    F.param(lambda t: (cos(t), sin(t)), 0, 2 * pi, "c")
    F.dot(0, 0, "dt")
    F.line(0, 0, cos(0.6), sin(0.6), "c2")
    F.text(0.5 * cos(0.6) - 0.05, 0.5 * sin(0.6) + 0.08, "R", "end")
    F.text(0, -0.25, "a", "middle")
    F.text(-0.35, 0.32, "abs. conv.", "middle", "t s")
    F.text(1.65, -1.15, "diverges", "end", "t s")
    F.text(-1.62, 1.1, "|x − a| = R: ?", "start", "t s")
    return F

@fig
def an_exp_log():
    F = Fig((-2.5, 4), (-2.5, 4), 260, 240, (8, 8, 8, 8), "exp and log, reflections in y = x")
    F.axes("x", "y", 0, 0, x0=-2.5, y0=-2.5)
    F.line(-2.5, -2.5, 4, 4, "m")
    F.curve(exp, -2.5, 1.4, "c")
    F.curve(log, 0.08, 4, "c2")
    F.text(1.4, 3.6, "eˣ", "end")
    F.text(3.9, 1.0, "log x", "end")
    return F


# ---------------- Vectors and Matrices ----------------
def P3(x, y, z):
    return (x - 0.5 * y * 0.7, z - 0.5 * y * 0.5)

@fig
def vm_roots():
    F = Fig((-1.5, 1.5), (-1.3, 1.3), 240, 210, (8, 8, 8, 8), "Sixth roots of unity on the unit circle")
    F.axes("Re", "Im", 0, 0, x0=-1.5, y0=-1.3)
    F.param(lambda t: (cos(t), sin(t)), 0, 2 * pi, "c2")
    pts = [(cos(2 * pi * k / 6), sin(2 * pi * k / 6)) for k in range(6)]
    F.pts(pts, "f", close=True)
    F.pts(pts, "c", close=True)
    for x, y in pts:
        F.dot(x, y, "dt")
    F.text(1.08, 0.12, "1", "start")
    F.text(0.55, 0.98, "ω", "start")
    F.text(-0.6, 1.0, "ω²", "end")
    F.param(lambda t: (0.3 * cos(t), 0.3 * sin(t)), 0, pi / 3, "m")
    F.text(0.36, 0.14, "2π/6", "start", "t s")
    return F

@fig
def vm_projection():
    F = Fig((-0.3, 3.4), (-0.4, 2.1), 280, 180, (6, 6, 6, 6), "Projection of a onto b: |a| cos θ")
    a = (2.0, 1.7)
    F.line(0, 0, 3.4, 0, "m")
    F.arrow(0, 0, 3.0, 0, "c2")
    F.arrow(0, 0, *a, "c")
    F.line(a[0], a[1], a[0], 0, "d")
    F.line(0, -0.18, a[0], -0.18, "c3")
    F.text(3.05, 0.15, "b", "start")
    F.text(0.9, 1.0, "a", "end")
    F.text(0.55, 0.15, "θ", "start")
    F.text(a[0] / 2, -0.36, "a · b̂ = |a| cos θ", "middle", "t s")
    F.rect(a[0] - 0.12, 0, a[0], 0.12, "m")
    return F

@fig
def vm_cross():
    F = Fig((-0.8, 3.2), (-0.6, 2.4), 280, 200, (6, 6, 6, 6), "a × b ⟂ a, b with length the parallelogram area")
    a, b = (2.0, 0.0), (0.9, 0.75)
    s = (a[0] + b[0], a[1] + b[1])
    F.pts([(0, 0), a, s, b], "f", close=True)
    F.arrow(0, 0, *a, "c")
    F.arrow(0, 0, *b, "c2")
    F.line(*a, *s, "d")
    F.line(*b, *s, "d")
    F.arrow(0, 0, 0, 2.2, "c3")
    F.text(a[0] + 0.1, a[1] - 0.2, "a", "start")
    F.text(b[0] - 0.08, b[1] + 0.05, "b", "end")
    F.text(0.12, 2.15, "a × b", "start")
    F.text(1.4, 0.3, "area |a||b| sin θ", "middle", "t s")
    return F

@fig
def vm_triple():
    F = Fig((-1.0, 2.8), (-1.0, 2.2), 280, 200, (6, 6, 6, 6), "Parallelepiped volume [a, b, c] = a · (b × c)")
    A, B, C = (2, 0, 0), (0.4, -1.4, 0), (0.4, 0, 1.4)
    def add(*v):
        return tuple(sum(c) for c in zip(*v)) if v else (0, 0, 0)
    O = (0, 0, 0)
    V = {k: add(*[(A, B, C)[i] for i in range(3) if k >> i & 1]) for k in range(8)}
    edges = [(u, v) for u in range(8) for v in range(8) if u < v and bin(u ^ v).count("1") == 1]
    F.pts([P3(*V[1]), P3(*V[3]), P3(*V[7]), P3(*V[5])], "f", close=True)
    for u, v in edges:
        cls = "d" if 0 in (u, v) and False else "m"
        F.line(*P3(*V[u]), *P3(*V[v]), cls)
    F.arrow(*P3(*O), *P3(*A), "c")
    F.arrow(*P3(*O), *P3(*B), "c2")
    F.arrow(*P3(*O), *P3(*C), "c3")
    F.text(*P3(1.0, 0, -0.25), "a", "middle")
    F.text(*P3(0.05, -1.55, 0), "b", "end")
    F.text(*P3(0.1, 0, 1.0), "c", "end")
    return F

@fig
def vm_rotation():
    F = Fig((-1.4, 1.6), (-0.4, 1.4), 260, 170, (6, 6, 6, 6), "Rotation by θ and reflection in a line")
    F.axes("x", "y", 0, 0, x0=-1.4, y0=-0.4)
    t = 0.35
    F.arrow(0, 0, cos(t), sin(t), "c")
    F.arrow(0, 0, cos(t + 0.8), sin(t + 0.8), "c2")
    F.param(lambda u: (0.45 * cos(u), 0.45 * sin(u)), t, t + 0.8, "m")
    F.text(0.3 + 0.12, 0.42, "θ", "start")
    F.text(cos(t) + 0.05, sin(t), "x", "start")
    F.text(cos(t + 0.8) - 0.05, sin(t + 0.8) + 0.06, "Rx", "end")
    m = 2.0
    F.line(0, 0, -1.4 * cos(m) * -1, 0, "a") if False else None
    F.line(0, 0, 1.3 * cos(m), 1.3 * sin(m), "d")
    p = (cos(m + 0.5) * 0.8, sin(m + 0.5) * 0.8)
    q = (cos(m - 0.5) * 0.8, sin(m - 0.5) * 0.8)
    F.dot(*p, "o")
    F.dot(*q, "dt")
    F.line(*p, *q, "m")
    F.text(p[0] - 0.08, p[1], "y", "end")
    F.text(q[0] - 0.08, q[1] + 0.08, "Hy", "end")
    F.text(1.3 * cos(m) - 0.05, 1.3 * sin(m) - 0.05, "mirror", "end", "t s")
    return F

@fig
def vm_det():
    F = Fig((-0.3, 3.2), (-0.3, 2.2), 260, 170, (6, 6, 6, 6), "det A is the signed area of the image of the unit square")
    F.axes("x", "y", 0, 0, x0=-0.3, y0=-0.3)
    F.rect(0, 0, 1, 1, "fb")
    c1, c2 = (2.0, 0.5), (0.7, 1.5)
    F.pts([(0, 0), c1, (c1[0] + c2[0], c1[1] + c2[1]), c2], "f", close=True)
    F.arrow(0, 0, *c1, "c")
    F.arrow(0, 0, *c2, "c")
    F.text(0.5, 0.5, "1", "middle", "t s")
    F.text(c1[0] + 0.05, c1[1] - 0.2, "Ae₁", "start")
    F.text(c2[0] - 0.05, c2[1] + 0.05, "Ae₂", "end")
    F.text(1.75, 1.15, "|det A|", "middle", "t s")
    return F

@fig
def vm_planes():
    F = Fig((-2.2, 2.4), (-1.6, 1.8), 280, 200, (6, 6, 6, 6), "Three planes meeting in a point (unique solution)")
    def plane(c, u, v, cls):
        F.pts([P3(*[c[i] + s * u[i] + t * v[i] for i in range(3)]) for s, t in ((-1, -1), (1, -1), (1, 1), (-1, 1))], cls, close=True)
    plane((0, 0, 0), (1.5, 0, 0), (0, 1.5, 0), "fb")
    plane((0, 0, 0), (1.5, 0, 0), (0, 0, 1.2), "f")
    plane((0, 0, 0), (0, 1.5, 0), (0, 0, 1.2), "f")
    F.line(*P3(-1.5, 0, 0), *P3(1.5, 0, 0), "m")
    F.line(*P3(0, -1.5, 0), *P3(0, 1.5, 0), "m")
    F.line(*P3(0, 0, -1.2), *P3(0, 0, 1.2), "m")
    F.dot(0, 0, "dt c3", 3.5)
    F.text(0.12, -0.25, "x", "start")
    return F

@fig
def vm_gram_schmidt():
    F = Fig((-0.3, 2.8), (-0.4, 1.9), 280, 180, (6, 6, 6, 6), "Gram–Schmidt: subtract the projection, then normalise")
    w1, w2 = (2.4, 0), (1.3, 1.5)
    F.arrow(0, 0, *w1, "m")
    F.arrow(0, 0, *w2, "c2")
    F.arrow(0, 0, 1, 0, "c", 7)
    F.line(w2[0], w2[1], w2[0], 0, "d")
    F.arrow(0, 0, 0, w2[1], "c3")
    F.arrow(0, 0, 0, 1, "c", 7)
    F.text(2.4, -0.25, "w₁", "end")
    F.text(1.4, 1.55, "w₂", "start")
    F.text(0.75, -0.25, "u₁", "middle")
    F.text(-0.08, 0.6, "u₂", "end")
    F.text(0.08, 1.55, "w₂ − (u₁·w₂)u₁", "start", "t s")
    F.rect(0, 0, 0.13, 0.13, "m")
    return F

@fig
def vm_principal_axes():
    F = Fig((-1.6, 1.6), (-1.3, 1.3), 260, 210, (8, 8, 8, 8), "Ellipse 3/2 x² − xy + 3/2 y² = 1 on its principal axes")
    F.axes("x₁", "x₂", 0, 0, x0=-1.6, y0=-1.3)
    r = 1 / sqrt(2)
    F.line(-1.25, -1.25, 1.25, 1.25, "d")
    F.line(-1.25, 1.25, 1.25, -1.25, "d")
    a, b = 1.0, r
    F.param(lambda t: (a * cos(t) * r - b * sin(t) * r, a * cos(t) * r + b * sin(t) * r), 0, 2 * pi, "f", close=True)
    F.param(lambda t: (a * cos(t) * r - b * sin(t) * r, a * cos(t) * r + b * sin(t) * r), 0, 2 * pi, "c")
    F.arrow(0, 0, 0.5, 0.5, "c2")
    F.arrow(0, 0, -0.5, 0.5, "c2")
    F.text(1.25, 1.12, "u₁ (λ=1)", "end", "t s")
    F.text(-1.25, 1.12, "u₂ (λ=2)", "start", "t s")
    return F

@fig
def vm_focus_directrix():
    e, a = 0.6, 1.0
    b = a * sqrt(1 - e * e)
    F = Fig((-1.3, 2.1), (-1.0, 1.1), 290, 180, (6, 6, 6, 6), "Focus–directrix: PF = e · PD")
    F.param(lambda t: (a * cos(t), b * sin(t)), 0, 2 * pi, "c")
    F.line(a / e, -1.0, a / e, 1.05, "c3")
    F.text(a / e + 0.05, 0.9, "x = a/e", "start", "t s")
    F.line(-1.3, 0, 2.1, 0, "m")
    f = (a * e, 0)
    F.dot(*f, "dt")
    F.text(f[0], -0.2, "focus", "middle", "t s")
    t = 1.2
    p = (a * cos(t), b * sin(t))
    F.dot(*p, "dt")
    F.line(*p, *f, "c2")
    F.line(*p, a / e, p[1], "d")
    F.text(p[0] - 0.05, p[1] + 0.08, "P", "end")
    F.text(0.55, 0.4, "PF", "start", "t s")
    F.text(1.2, p[1] + 0.08, "PD", "middle", "t s")
    return F

@fig
def vm_lorentz():
    F = Fig((-2, 2), (-2, 2), 240, 240, (8, 8, 8, 8), "Lorentz boosts move points along hyperbolae x₀² − x₁² = k")
    F.axes("x₁", "x₀", 0, 0, x0=-2, y0=-2)
    F.line(-2, -2, 2, 2, "d")
    F.line(-2, 2, 2, -2, "d")
    lim = math.acosh(2 / 1.0)
    for k in (1.0,):
        F.param(lambda u: (sinh(u), cosh(u)), -1.4, 1.4, "c")
        F.param(lambda u: (sinh(u), -cosh(u)), -1.4, 1.4, "c")
        F.param(lambda u: (cosh(u), sinh(u)), -1.4, 1.4, "c2")
        F.param(lambda u: (-cosh(u), sinh(u)), -1.4, 1.4, "c2")
    F.dot(0, 1, "dt")
    F.dot(sinh(0.7), cosh(0.7), "dt c3")
    F.text(0.12, 0.82, "e₀", "start")
    F.text(sinh(0.7) + 0.1, cosh(0.7), "M(θ)e₀", "start", "t s")
    F.text(1.9, 1.75, "light cone", "end", "t s")
    return F


os.makedirs(OUT, exist_ok=True)
for name, fn in FIGS.items():
    open(os.path.join(OUT, name + ".svg"), "w").write(fn().svg() + "\n")
print(len(FIGS), "figures")
