"""Tiny SVG plotting helpers for the theorem-sheet sketches. Colours come from CSS classes."""
import math, html, re

def fmt(v):
    s = "%.1f" % v
    return s[:-2] if s.endswith(".0") else s


class Fig:
    def __init__(self, xr=(0, 1), yr=(0, 1), w=320, h=200, pad=(26, 14, 14, 24), title=""):
        # pad = left, top, right, bottom
        self.xr, self.yr, self.w, self.h = xr, yr, w, h
        self.l, self.t, self.r, self.b = pad
        self.el = []
        self.title = title

    def X(self, x):
        return self.l + (x - self.xr[0]) / (self.xr[1] - self.xr[0]) * (self.w - self.l - self.r)

    def Y(self, y):
        return self.h - self.b - (y - self.yr[0]) / (self.yr[1] - self.yr[0]) * (self.h - self.t - self.b)

    def P(self, x, y):
        return self.X(x), self.Y(y)

    def sx(self, d):  # length in px along x
        return d / (self.xr[1] - self.xr[0]) * (self.w - self.l - self.r)

    def sy(self, d):
        return d / (self.yr[1] - self.yr[0]) * (self.h - self.t - self.b)

    # raw (pixel) primitives
    def raw(self, s):
        self.el.append(s)

    def pts(self, ps, cls="c", close=False, px=False):
        if not ps:
            return
        q0 = ps if px else [self.P(*p) for p in ps]
        q = [q0[0]]
        for k, p in enumerate(q0[1:], 1):
            if k == len(q0) - 1 or math.hypot(p[0] - q[-1][0], p[1] - q[-1][1]) > 1.2:
                q.append(p)
        d = "M" + " L".join("%s %s" % (fmt(a), fmt(b)) for a, b in q) + (" Z" if close else "")
        self.el.append('<path class="%s" d="%s"/>' % (cls, d))

    def curve(self, f, a, b, cls="c", n=160, clip=True):
        segs, cur = [], []
        for i in range(n + 1):
            x = a + (b - a) * i / n
            try:
                y = f(x)
            except (ZeroDivisionError, ValueError, OverflowError):
                y = None
            if y is None or (clip and not (self.yr[0] - 1e-9 <= y <= self.yr[1] + 1e-9)) or y != y:
                if len(cur) > 1:
                    segs.append(cur)
                cur = []
                continue
            cur.append((x, y))
        if len(cur) > 1:
            segs.append(cur)
        for s in segs:
            self.pts(s, cls)

    def param(self, g, a, b, cls="c", n=200, close=False):
        self.pts([g(a + (b - a) * i / n) for i in range(n + 1)], cls, close)

    def fill_between(self, f, a, b, g=lambda x: 0, cls="f", n=120):
        up = [(a + (b - a) * i / n, f(a + (b - a) * i / n)) for i in range(n + 1)]
        dn = [(a + (b - a) * i / n, g(a + (b - a) * i / n)) for i in range(n, -1, -1)]
        self.pts(up + dn, cls, close=True)

    def line(self, x1, y1, x2, y2, cls="a"):
        a, b = self.P(x1, y1)
        c, d = self.P(x2, y2)
        self.el.append('<line class="%s" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (cls, fmt(a), fmt(b), fmt(c), fmt(d)))

    def arrow(self, x1, y1, x2, y2, cls="a", head=6, px=False):
        a, b = (x1, y1) if px else self.P(x1, y1)
        c, d = (x2, y2) if px else self.P(x2, y2)
        ang = math.atan2(d - b, c - a)
        L = math.hypot(c - a, d - b)
        e, f = c - 0.8 * head * math.cos(ang), d - 0.8 * head * math.sin(ang)
        if L > head:
            self.el.append('<line class="%s" x1="%s" y1="%s" x2="%s" y2="%s"/>' % (cls, fmt(a), fmt(b), fmt(e), fmt(f)))
        p1 = (c - head * math.cos(ang - 0.42), d - head * math.sin(ang - 0.42))
        p2 = (c - head * math.cos(ang + 0.42), d - head * math.sin(ang + 0.42))
        self.el.append('<path class="%s h" d="M%s %s L%s %s L%s %s Z"/>' % (
            cls, fmt(c), fmt(d), fmt(p1[0]), fmt(p1[1]), fmt(p2[0]), fmt(p2[1])))

    def axes(self, xl="x", yl="y", ox=0, oy=0, x0=None, x1=None, y0=None, y1=None, arrows=True):
        x0 = self.xr[0] if x0 is None else x0
        x1 = self.xr[1] if x1 is None else x1
        y0 = self.yr[0] if y0 is None else y0
        y1 = self.yr[1] if y1 is None else y1
        if arrows:
            self.arrow(x0, oy, x1, oy, "a", 5)
            self.arrow(ox, y0, ox, y1, "a", 5)
        else:
            self.line(x0, oy, x1, oy)
            self.line(ox, y0, ox, y1)
        if xl:
            X, Y = self.P(x1, oy)
            self.text(X - 2, Y + 13, xl, "end", px=True)
        if yl:
            X, Y = self.P(ox, y1)
            self.text(X + 5, Y + 9, yl, "start", px=True)

    def text(self, x, y, s, anchor="middle", cls="t", px=False, dy=0):
        X, Y = (x, y) if px else self.P(x, y)
        if not s.startswith("<"):
            s = re.sub(r"_(\w+)", lambda m: '<tspan class="sb" dy="3">%s</tspan><tspan dy="-3">\u200a</tspan>' % m.group(1),
                       html.escape(s, quote=False))
        self.el.append('<text class="%s" x="%s" y="%s" text-anchor="%s">%s</text>' % (cls, fmt(X), fmt(Y + dy), anchor, s))

    def dot(self, x, y, cls="dt", r=2.6, px=False):
        X, Y = (x, y) if px else self.P(x, y)
        self.el.append('<circle class="%s" cx="%s" cy="%s" r="%s"/>' % (cls, fmt(X), fmt(Y), fmt(r)))

    def circle(self, x, y, rpx, cls="c"):
        X, Y = self.P(x, y)
        self.el.append('<circle class="%s" cx="%s" cy="%s" r="%s"/>' % (cls, fmt(X), fmt(Y), fmt(rpx)))

    def rect(self, x0, y0, x1, y1, cls="f"):
        a, b = self.P(x0, y1)
        c, d = self.P(x1, y0)
        self.el.append('<rect class="%s" x="%s" y="%s" width="%s" height="%s"/>' % (
            cls, fmt(min(a, c)), fmt(min(b, d)), fmt(abs(c - a)), fmt(abs(d - b))))

    def svg(self):
        lab = html.escape(self.title, quote=True)
        return ('<svg viewBox="0 0 %d %d" role="img" aria-label="%s">' % (self.w, self.h, lab)
                + "".join(self.el) + "</svg>")


def it(s):
    """italic maths-like label with optional sub/superscripts: use _x and ^x as tspans"""
    return s


def tsp(base, sub=None, sup=None):
    out = html.escape(base, quote=False)
    if sub:
        out += '<tspan class="sb" dy="3">%s</tspan>' % html.escape(sub, quote=False)
        if sup:
            out += '<tspan dy="-3"></tspan>'
    if sup:
        out += '<tspan class="sb" dy="-5">%s</tspan>' % html.escape(sup, quote=False)
    return "<tspan>" + out + "</tspan>"
