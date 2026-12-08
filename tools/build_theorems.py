"""Builds notes/ia-theorems.json from notes/ia-theorems/*.txt. Run from the repository root."""
import html, json, re, sys

SHEETS = [("Vectors and Matrices", "vm"), ("Differential Equations", "de"),
          ("Numbers and Sets", "ns"), ("Groups", "gr"), ("Analysis I", "an"),
          ("Probability", "prob"), ("Dynamics and Relativity", "dr")]
TEX = "notes/ia-theorems"
OUT = "notes/ia-theorems.json"

MATH = re.compile(r"\$\$.*?\$\$|\\\(.*?\\\)", re.S)


def inline(s):
    keep = []

    def stash(m):
        keep.append(m.group(0))
        return "\x00%d\x00" % (len(keep) - 1)

    s = MATH.sub(stash, s)
    s = html.escape(s, quote=False)
    s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"(?<![\w*])\*([^*\s][^*]*?)\*(?![\w*])", r"<em>\1</em>", s)
    if "*" in s:
        print("stray *:", s[:120], file=sys.stderr)
    return re.sub(r"\x00(\d+)\x00", lambda m: html.escape(keep[int(m.group(1))], quote=False), s)


def figure(name):
    svg = open("%s/figs/%s.svg" % (TEX, name), encoding="utf-8").read().strip()
    cap = re.search(r'aria-label="([^"]*)"', svg)
    return '<figure class="xl-fig">' + svg + ("<figcaption>%s</figcaption>" % cap.group(1) if cap else "") + "</figure>"


ITEM = re.compile(r"^( *)(- |\d+\. )(.*)$")


def blocks(text):
    lines = text.split("\n")
    out = []
    i = 0
    para = []

    def flush():
        if para:
            out.append("<p>" + " ".join(inline(x) for x in para) + "</p>")
            para.clear()

    while i < len(lines):
        ln = lines[i]
        if not ln.strip():
            flush()
            i += 1
            continue
        m = ITEM.match(ln)
        if m:
            flush()
            # gather a list (with one level of nesting)
            items = []  # (depth, kind, [segments])
            while i < len(lines):
                ln = lines[i]
                m = ITEM.match(ln)
                if m:
                    depth = 1 if len(m.group(1)) >= 2 else 0
                    kind = "ul" if m.group(2) == "- " else "ol"
                    num = None if kind == "ul" else int(m.group(2)[:-2])
                    items.append([depth, kind, num, [m.group(3)]])
                    i += 1
                    continue
                if ln.startswith("!fig "):
                    break
                if ln.strip() == "":
                    j = i
                    while j < len(lines) and not lines[j].strip():
                        j += 1
                    if j < len(lines) and lines[j].startswith("$$"):
                        i = j
                        continue
                    break
                items[-1][3].append(ln.strip())
                i += 1
            out.append(render_list(items))
            continue
        if ln.startswith("!fig "):
            flush()
            out.append(figure(ln[5:].strip()))
            i += 1
            continue
        if ln.startswith("$$"):
            flush()
            out.append('<div class="mx">' + html.escape(ln, quote=False) + "</div>")
            i += 1
            continue
        para.append(ln)
        i += 1
    flush()
    return "".join(out)


def seg(parts):
    h = []
    buf = []
    for p in parts:
        if p.startswith("$$"):
            if buf:
                h.append(" ".join(inline(x) for x in buf))
                buf = []
            h.append('<div class="mx">' + html.escape(p, quote=False) + "</div>")
        else:
            buf.append(p)
    if buf:
        h.append(" ".join(inline(x) for x in buf))
    return "".join(h)


def render_list(items):
    h = []
    stack = []  # open list tags by depth
    for depth, kind, num, parts in items:
        while len(stack) > depth + 1:
            h.append("</li></%s>" % stack.pop())
        if len(stack) == depth + 1 and stack[-1] != kind:
            h.append("</li></%s>" % stack.pop())
        if len(stack) < depth + 1:
            start = ' start="%d"' % num if kind == "ol" and num and num != 1 else ""
            h.append("<%s%s>" % (kind, start))
            stack.append(kind)
        else:
            h.append("</li>")
        h.append("<li>" + seg(parts))
    while stack:
        h.append("</li></%s>" % stack.pop())
    return "".join(h)


LABEL = re.compile(r"^(\w+) ([\d.]+)(?: \((.*)\))?$")
sheets = []
for name, *files in SHEETS:
    src = "\n".join(open("%s/%s.txt" % (TEX, f), encoding="utf-8").read().strip() for f in files)
    rows = []
    for chunk in re.split(r"(?m)^# ", src)[1:]:
        label, _, body = chunk.partition("\n")
        m = LABEL.match(label.strip())
        assert m, label
        st, sep, pf = body.partition("\n---\n")
        rows.append({"kind": m.group(1), "num": m.group(2), "name": m.group(3) or "",
                     "s": blocks(st.strip()), "p": blocks(pf.strip()) if sep else ""})
    sheets.append({"name": name, "rows": rows})
    print(name, len(rows), file=sys.stderr)

json.dump({"sheets": sheets}, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
