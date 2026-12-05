/* Renders a Tripos mindmap from the <script type="text/x-mindmap"> block on the page.

   Format (one item per line, blank lines ignored):
     # Chapter name
     ## Group name
     ### card-id | Card title
     links: other-id, another-id
     @sum      (then the statement, one paragraph per line)
     @facts    (optional: key facts and examples)
     @proof    (the proof, one paragraph per line)
   Maths is LaTeX: \( ... \) inline and $$ ... $$ displayed. **text** is bold. */
(function () {
  "use strict";
  var KATEX = "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/";
  var MACROS = { "\\R": "\\mathbb{R}", "\\Z": "\\mathbb{Z}", "\\N": "\\mathbb{N}", "\\Q": "\\mathbb{Q}", "\\C": "\\mathbb{C}", "\\F": "\\mathbb{F}" };
  var THEME_KEY = "site-theme";
  var root = document.documentElement;
  var narrow = window.matchMedia("(max-width: 820px)");

  /* ---------- theme (shared with the main site) ---------- */
  function stored() { try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; } }
  function setTheme(t) { root.setAttribute("data-theme", t); }
  setTheme(stored() === "light" ? "light" : "dark");

  /* ---------- parse ---------- */
  function parse(src) {
    var map = { title: "", chapters: [] }, ch = null, g = null, card = null, field = null;
    src.split("\n").forEach(function (raw) {
      var line = raw.trim(), m;
      if (!line) return;
      if ((m = line.match(/^title:\s*(.*)$/)) && !card) { map.title = m[1]; return; }
      if ((m = line.match(/^###\s+([\w-]+)\s*\|\s*(.*)$/))) {
        card = { id: m[1], title: m[2], links: [], sum: [], facts: [], proof: [] };
        field = "sum"; g.cards.push(card); return;
      }
      if ((m = line.match(/^##\s+(.*)$/))) { g = { name: m[1], cards: [] }; ch.groups.push(g); card = null; return; }
      if ((m = line.match(/^#\s+(.*)$/))) { ch = { name: m[1], groups: [] }; map.chapters.push(ch); card = null; return; }
      if (!card) return;
      if ((m = line.match(/^links:\s*(.*)$/))) { card.links = m[1].split(",").map(function (s) { return s.trim(); }).filter(Boolean); return; }
      if ((m = line.match(/^@(sum|facts|proof)$/))) { field = m[1]; return; }
      card[field].push(line);
    });
    return map;
  }

  var ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ESC[c]; }); }
  function rich(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); }
  // Readability: one sentence per line, and matrices or long formulas on a line of their own.
  var ABBR = /(?:^|\s)(?:e\.g|i\.e|etc|cf|vs|resp|Prop|Cor|Thm|Lem|Ex|Def|No|ca)\.$/;
  function big(tex) {
    if (/\\begin\{[pbvV]?matrix\}|\\begin\{cases\}|\\dfrac|\\displaystyle/.test(tex)) return true;
    return tex.replace(/\\[a-zA-Z]+/g, "x").replace(/[\s{}_^]/g, "").length > 44;
  }
  function sentences(line) {
    var maths = [];
    var t = line.replace(/(\$\$[\s\S]+?\$\$|\\\([\s\S]+?\\\))([.,;:]?)/g, function (m, x, p) {
      var tex = x.slice(2, -2);
      if (x.charAt(0) === "$" || big(tex)) {            // displayed: the punctuation after it goes inside
        maths.push("$$" + tex.replace(/\\quad\\square\s*$/, "") + (p ? "\\," + p : "") + (/\\quad\\square\s*$/.test(tex) ? "\\quad\\square" : "") + "$$");
        return "\u0001" + (maths.length - 1) + "\u0002";
      }
      maths.push(x);
      return "\u0001" + (maths.length - 1) + "\u0002" + p;
    });
    var out = [], cur = "", re = /([.?!])(\s+)(?=[A-Z\u0001(‘"*]|\d+\.)/g, last = 0, m;
    while ((m = re.exec(t))) {
      var head = t.slice(last, m.index + 1);
      if (ABBR.test(cur + head)) { cur += t.slice(last, re.lastIndex); last = re.lastIndex; continue; }
      out.push(cur + head); cur = ""; last = re.lastIndex;
    }
    out.push(cur + t.slice(last));
    out = out.reduce(function (acc, x) {                 // a lone end-of-proof mark stays with its sentence
      var i = /^\u0001(\d+)\u0002$/.exec(x.trim());
      if (i && acc.length && /^\\\(\\(square|blacksquare)\\\)$/.test(maths[+i[1]])) acc[acc.length - 1] += " " + x.trim();
      else acc.push(x);
      return acc;
    }, []);
    return out.map(function (x) {
      return rich(x).replace(/\u0001(\d+)\u0002/g, function (_, i) { return esc(maths[+i]); });
    });
  }
  function para(l) {
    return sentences(l).map(function (x, i) {
      if (!i && x.indexOf("<b>") === 0) x = '<b class="mm-lbl">' + x.slice(3);   // a step label such as "Theorem 4.4."
      return /^\$\$[\s\S]*\$\$$/.test(x) ? '<div class="mm-eq">' + x + "</div>" : '<span class="mm-s">' + x + "</span>";
    }).join("");
  }
  function paras(lines) { return lines.map(function (l) { return "<p>" + para(l) + "</p>"; }).join(""); }
  function bullets(lines) { return '<ul class="mm-list">' + lines.map(function (l) { return "<li>" + para(l) + "</li>"; }).join("") + "</ul>"; }

  /* ---------- KaTeX ---------- */
  var katexReady = null;
  function loadScript(src) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  function katex() {
    if (!katexReady) {
      var l = document.createElement("link"); l.rel = "stylesheet"; l.href = KATEX + "katex.min.css"; document.head.appendChild(l);
      katexReady = loadScript(KATEX + "katex.min.js").then(function () { return loadScript(KATEX + "contrib/auto-render.min.js"); });
    }
    return katexReady;
  }
  function typeset(el) {
    if (el.getAttribute("data-tex")) return Promise.resolve();
    el.setAttribute("data-tex", "1");
    return katex().then(function () {
      window.renderMathInElement(el, { throwOnError: false, macros: MACROS, delimiters: [
        { left: "$$", right: "$$", display: true }, { left: "\\(", right: "\\)", display: false }] });
      glue(el);
    }).catch(function () {});
  }

  // keep punctuation that follows inline maths on the same line as it
  function glue(el) {
    Array.prototype.forEach.call(el.querySelectorAll(".katex"), function (k) {
      if (k.parentNode.classList && k.parentNode.classList.contains("katex-display")) return;
      var w0 = k.parentNode;                              // auto-render wraps each formula in a bare <span>
      if (w0 && w0.tagName === "SPAN" && !w0.className && w0.childNodes.length === 1) k = w0;
      var tex = k.querySelector("annotation");
      if (tex && tex.textContent.length > 28) return;      // long formulas must stay free to wrap
      var t = k.nextSibling;
      if (!t || t.nodeType !== 3) return;
      var m = t.nodeValue.match(/^[,.;:!?)\u2019]+/);
      if (!m) return;
      var w = document.createElement("span"); w.style.whiteSpace = "nowrap";
      k.parentNode.insertBefore(w, k); w.appendChild(k);
      w.appendChild(document.createTextNode(m[0])); t.nodeValue = t.nodeValue.slice(m[0].length);
    });
  }

  /* ---------- build ---------- */
  var dataEl = document.querySelector('script[type="text/x-mindmap"]');
  var MAP = parse(dataEl.textContent);
  var byId = {}, cardEl = {};
  var colours = 10;

  var top = document.createElement("header");
  top.className = "mm-top";
  top.innerHTML = '<a class="mm-back" href="../#/ia">&larr; Tripos resources</a><h1>' + esc(MAP.title) + " mindmap</h1>" +
    '<div class="mm-tools"><span class="mm-zoom"><button type="button" data-act="out" aria-label="Zoom out">&minus;</button> ' +
    '<button type="button" data-act="in" aria-label="Zoom in">+</button> <button type="button" data-act="fit">Fit</button></span>' +
    '<button type="button" data-act="all">Expand all</button><button type="button" data-act="none">Collapse all</button>' +
    '<button type="button" data-act="theme" aria-label="Toggle dark mode" title="Toggle dark mode"></button></div>';
  var view = document.createElement("div"); view.className = "mm-view";
  var sizer = document.createElement("div"); sizer.className = "mm-sizer";
  var stage = document.createElement("div"); stage.className = "mm-stage";
  var NS = "http://www.w3.org/2000/svg";
  var svg = document.createElementNS(NS, "svg"); svg.setAttribute("class", "mm-edges"); svg.setAttribute("aria-hidden", "true");
  stage.appendChild(svg); sizer.appendChild(stage); view.appendChild(sizer);
  document.body.insertBefore(view, dataEl); document.body.insertBefore(top, view);

  // split the chapters between the two sides so the card counts balance
  var counts = MAP.chapters.map(function (c) { return c.groups.reduce(function (n, g) { return n + g.cards.length; }, 0); });
  var total = counts.reduce(function (a, b) { return a + b; }, 0), split = 1, best = Infinity, run = 0;
  for (var i = 0; i < counts.length - 1; i++) { run += counts[i]; var d = Math.abs(total - 2 * run); if (d < best) { best = d; split = i + 1; } }

  var left = document.createElement("div"); left.className = "mm-side mm-left";
  var hub = document.createElement("div"); hub.className = "mm-hub";
  var rootEl = document.createElement("div"); rootEl.className = "mm-root"; rootEl.textContent = MAP.title; hub.appendChild(rootEl);
  var right = document.createElement("div"); right.className = "mm-side mm-right";
  stage.appendChild(left); stage.appendChild(hub); stage.appendChild(right);

  var edges = []; // [fromEl, toEl, colourVar, side]
  MAP.chapters.forEach(function (ch, ci) {
    var col = "var(--c" + (ci % colours + 1) + ")", side = ci < split ? "l" : "r";
    var sec = document.createElement("section"); sec.className = "mm-ch"; sec.style.setProperty("--col", col);
    var pill = document.createElement("h2"); pill.className = "mm-pill mm-chapter"; pill.textContent = (ci + 1) + ". " + ch.name;
    pill.style.margin = "0";
    var gs = document.createElement("div"); gs.className = "mm-groups";
    sec.appendChild(pill); sec.appendChild(gs);
    edges.push([rootEl, pill, col, side]);
    ch.groups.forEach(function (g) {
      var row = document.createElement("div"); row.className = "mm-g";
      var gp = document.createElement("h3"); gp.className = "mm-pill mm-group"; gp.style.margin = "0"; gp.textContent = g.name;
      typeset(gp);
      var cs = document.createElement("div"); cs.className = "mm-cards";
      row.appendChild(gp); row.appendChild(cs); gs.appendChild(row);
      edges.push([pill, gp, col, side]);
      g.cards.forEach(function (c) {
        byId[c.id] = c; c.side = side;
        var el = document.createElement("article"); el.className = "mm-card"; el.id = c.id;
        var head = document.createElement("button"); head.type = "button"; head.className = "mm-head"; head.setAttribute("aria-expanded", "false");
        head.innerHTML = "<span>" + rich(c.title) + "</span>";
        var body = document.createElement("div"); body.className = "mm-body"; body.hidden = true;
        el.appendChild(head); el.appendChild(body); cs.appendChild(el);
        typeset(head);
        cardEl[c.id] = el;
        edges.push([gp, el, col, side, head]);
        head.addEventListener("click", function () { toggle(c.id); });
      });
    });
    (side === "l" ? left : right).appendChild(sec);
  });

  function fill(c) {
    var el = cardEl[c.id], body = el.querySelector(".mm-body");
    if (body.childNodes.length) return;
    var h = '<div class="mm-sum">' + paras(c.sum) + "</div>";
    if (c.facts.length) h += "<h6>Key facts and examples</h6>" + bullets(c.facts);
    if (c.proof.length) h += '<h6>Proof</h6><div class="mm-proof">' + paras(c.proof) + "</div>";
    var rel = c.links.filter(function (id) { return byId[id]; });
    if (rel.length) h += '<div class="mm-rel">Related:' + rel.map(function (id) {
      return ' <button type="button" data-go="' + esc(id) + '">' + rich(byId[id].title) + "</button>";
    }).join("") + "</div>";
    body.innerHTML = h;
    typeset(body);
    Array.prototype.forEach.call(body.querySelectorAll("[data-go]"), function (b) {
      b.addEventListener("click", function () { go(b.getAttribute("data-go")); });
    });
  }

  /* ---------- open, close, select ---------- */
  var selected = null;
  function setOpen(id, open) {
    var el = cardEl[id];
    if (open) fill(byId[id]);
    el.classList.toggle("open", open);
    el.querySelector(".mm-body").hidden = !open;
    el.querySelector(".mm-head").setAttribute("aria-expanded", String(open));
  }
  function select(id) {
    Object.keys(cardEl).forEach(function (k) { cardEl[k].classList.remove("sel", "nb"); });
    selected = id;
    if (id) {
      cardEl[id].classList.add("sel");
      byId[id].links.forEach(function (l) { if (cardEl[l]) cardEl[l].classList.add("nb"); });
    }
  }
  // keep the clicked heading where it was on screen while the layout around it moves
  function anchored(el, fn) {
    var before = el.getBoundingClientRect();
    fn();
    layout();
    var after = el.getBoundingClientRect();
    if (narrow.matches) window.scrollBy(0, after.top - before.top);
    else { view.scrollTop += after.top - before.top; view.scrollLeft += after.left - before.left; }
  }
  function toggle(id) {
    var el = cardEl[id], open = !el.classList.contains("open");
    anchored(el.querySelector(".mm-head"), function () { setOpen(id, open); select(open ? id : null); });
  }
  function go(id) {
    if (!cardEl[id]) return;
    setOpen(id, true); select(id); layout();
    var el = cardEl[id];
    if (narrow.matches) el.scrollIntoView({ block: "start" });
    else {
      var r = el.getBoundingClientRect(), v = view.getBoundingClientRect();
      view.scrollLeft += r.left + r.width / 2 - (v.left + v.width / 2);
      view.scrollTop += r.top - v.top - 60;
    }
    el.querySelector(".mm-head").focus({ preventScroll: true });
  }

  /* ---------- zoom, layout and edges ---------- */
  var scale = 1;
  function pos(el) {
    var x = 0, y = 0, e = el;
    while (e && e !== stage) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; }
    return { x: x, y: y, w: el.offsetWidth, h: el.offsetHeight };
  }
  function curve(x1, y1, x2, y2) { var m = (x1 + x2) / 2; return "M" + x1 + "," + y1 + " C" + m + "," + y1 + " " + m + "," + y2 + " " + x2 + "," + y2; }
  function layout() {
    if (narrow.matches) { svg.innerHTML = ""; return; }
    var W = stage.offsetWidth, H = stage.offsetHeight;
    stage.style.transform = "scale(" + scale + ")";
    sizer.style.width = W * scale + "px"; sizer.style.height = H * scale + "px";
    svg.setAttribute("width", W); svg.setAttribute("height", H);
    var out = "";
    edges.forEach(function (e) {
      var a = pos(e[0]), b = pos(e[1]), l = e[3] === "l", ya = a.y + a.h / 2;
      var yb = e[4] ? b.y + e[4].offsetHeight / 2 : b.y + b.h / 2;
      var x1 = l ? a.x : a.x + a.w, x2 = l ? b.x + b.w : b.x;
      out += '<path d="' + curve(x1, ya, x2, yb) + '" style="stroke:' + e[2] + '"/>';
    });
    if (selected) out += links(selected);
    svg.innerHTML = out;
  }
  // Dashed links from the selected card to its related cards. Each one leaves and enters a card at the
  // middle of its heading, on the outer side, and runs in its own lane outside every card it passes,
  // so it never crosses a card. Links to the other side of the map take a curve through the middle.
  function elbow(pts, r) {
    var d = "M" + pts[0][0] + "," + pts[0][1];
    for (var i = 1; i < pts.length - 1; i++) {
      var p = pts[i - 1], q = pts[i], n = pts[i + 1];
      var l1 = Math.abs(q[0] - p[0]) + Math.abs(q[1] - p[1]), l2 = Math.abs(n[0] - q[0]) + Math.abs(n[1] - q[1]);
      var k = Math.min(r, l1 / 2, l2 / 2);
      var ax = q[0] - Math.sign(q[0] - p[0]) * k, ay = q[1] - Math.sign(q[1] - p[1]) * k;
      var bx = q[0] + Math.sign(n[0] - q[0]) * k, by = q[1] + Math.sign(n[1] - q[1]) * k;
      d += " L" + ax + "," + ay + " Q" + q[0] + "," + q[1] + " " + bx + "," + by;
    }
    var e = pts[pts.length - 1];
    return d + " L" + e[0] + "," + e[1];
  }
  function links(id) {
    var c = byId[id], rects = [], top = Infinity, bottom = -Infinity;
    Object.keys(cardEl).forEach(function (k) { var r = pos(cardEl[k]); r.side = byId[k].side; rects.push(r); });
    Array.prototype.forEach.call(stage.querySelectorAll(".mm-card, .mm-pill"), function (el) {
      var r = pos(el); top = Math.min(top, r.y); bottom = Math.max(bottom, r.y + r.h);
    });
    function outer(r, side) { return side === "l" ? r.x : r.x + r.w; }
    function inner(r, side) { return side === "l" ? r.x + r.w : r.x; }
    function lane(side, y1, y2, i) {                    // just outside every card on this side between y1 and y2
      var lo = Math.min(y1, y2), hi = Math.max(y1, y2), s = side === "l" ? -1 : 1, ext = null;
      rects.forEach(function (r) {
        if (r.side !== side || r.y > hi || r.y + r.h < lo) return;
        var x = outer(r, side);
        if (ext === null || s * x > s * ext) ext = x;
      });
      return ext + s * (26 + 14 * i);
    }
    var A = pos(cardEl[id]), ay = A.y + cardEl[id].querySelector(".mm-head").offsetHeight / 2, ax = outer(A, c.side);
    var out = "", ends = [], i = 0;
    var targets = c.links.filter(function (lid) { return cardEl[lid] && lid !== id; }).map(function (lid) {
      var B = pos(cardEl[lid]);
      return { o: byId[lid], B: B, by: B.y + cardEl[lid].querySelector(".mm-head").offsetHeight / 2 };
    });
    // nearer targets take the inner lanes, so links never cross one another
    targets.sort(function (p, q) {
      return (p.o.side !== c.side) - (q.o.side !== c.side) || Math.abs(p.by - ay) - Math.abs(q.by - ay);
    });
    targets.forEach(function (t) {
      var o = t.o, B = t.B, by = t.by, bx = outer(B, o.side);
      if (o.side === c.side) {
        var X = lane(c.side, ay, by, i);
        out += '<path class="lk" d="' + elbow([[ax, ay], [X, ay], [X, by], [bx, by]], 14) + '"/>';
        ends.push([ax, ay], [bx, by]);
      } else {                                         // other side: a curve through the middle, inner edge to inner edge
        var ix = inner(A, c.side), jx = inner(B, o.side);
        out += '<path class="lk" d="' + curve(ix, ay, jx, by) + '"/>';
        ends.push([ix, ay], [jx, by]);
      }
      i++;
    });
    if (!i) return "";
    var seen = {};
    ends = ends.filter(function (e) { var k = e.join(); return seen[k] ? false : (seen[k] = true); });
    return out + ends.map(function (e) { return '<circle class="lkd" cx="' + e[0] + '" cy="' + e[1] + '" r="5"/>'; }).join("");
  }
  function zoomTo(s) {
    s = Math.max(0.3, Math.min(1.6, s));
    var v = view, cx = (v.scrollLeft + v.clientWidth / 2) / scale, cy = (v.scrollTop + v.clientHeight / 2) / scale;
    scale = s; layout();
    v.scrollLeft = cx * s - v.clientWidth / 2; v.scrollTop = cy * s - v.clientHeight / 2;
  }
  function fitScale() { return Math.max(0.3, Math.min(1, (view.clientWidth - 4) / stage.offsetWidth)); }

  /* ---------- toolbar ---------- */
  var themeBtn = top.querySelector('[data-act="theme"]');
  var SUN = '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  function themeIcon() { themeBtn.innerHTML = root.getAttribute("data-theme") === "dark" ? SUN : MOON; }
  themeIcon();
  top.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-act]"); if (!b) return;
    var act = b.getAttribute("data-act");
    if (act === "in") zoomTo(scale + 0.1);
    else if (act === "out") zoomTo(scale - 0.1);
    else if (act === "fit") zoomTo(fitScale());
    else if (act === "all" || act === "none") { Object.keys(cardEl).forEach(function (id) { setOpen(id, act === "all"); }); select(null); layout(); }
    else if (act === "theme") {
      var t = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      setTheme(t); try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
      themeIcon();
    }
  });

  // drag the background to pan (mouse only; touch scrolls natively)
  var drag = null;
  view.addEventListener("pointerdown", function (ev) {
    if (ev.pointerType !== "mouse" || ev.button !== 0 || narrow.matches || ev.target.closest(".mm-card, button, a")) return;
    drag = { x: ev.clientX, y: ev.clientY, l: view.scrollLeft, t: view.scrollTop };
    view.classList.add("panning");
  });
  window.addEventListener("pointermove", function (ev) {
    if (!drag) return;
    view.scrollLeft = drag.l - (ev.clientX - drag.x); view.scrollTop = drag.t - (ev.clientY - drag.y);
  });
  window.addEventListener("pointerup", function () { drag = null; view.classList.remove("panning"); });

  // re-measure when fonts or maths change sizes, or the window changes width
  if (window.ResizeObserver) {
    var pending = false, ro = new ResizeObserver(function () {
      if (pending) return; pending = true;
      requestAnimationFrame(function () { pending = false; layout(); });
    });
    ro.observe(stage);
    Array.prototype.forEach.call(stage.querySelectorAll(".mm-card, .mm-pill"), function (el) { ro.observe(el); });
  }
  narrow.addEventListener && narrow.addEventListener("change", function () {
    if (narrow.matches) { stage.style.transform = ""; } else { scale = fitScale(); }
    layout();
  });

  scale = narrow.matches ? 1 : fitScale();
  layout();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!narrow.matches) scale = fitScale(); layout(); });
  var hash = decodeURIComponent(location.hash.slice(1));
  if (hash && cardEl[hash]) setTimeout(function () { go(hash); }, 50);
})();
