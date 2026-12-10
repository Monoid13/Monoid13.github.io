/* Renders the site from window.SITE (defined in content.js).
   You normally don't need to touch this file — edit content.js / use editor.html instead. */
(function () {
  "use strict";

  var ICONS = {
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    twitter: '<path d="M4 4l16 16M20 4L4 20"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
    scholar: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
    cv: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
  };
  var DEFAULT_ORDER = ["about", "news", "tripos", "theorems", "experience", "projects", "custom", "education", "publications", "skills", "puzzles", "flashcards", "contact"];
  var THEME_KEY = "site-theme";
  var root = document.documentElement;
  var app = document.getElementById("app");
  var isPreview = /[?&]preview=1\b/.test(location.search) && window.parent !== window;
  var reduced = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  var lastSite = null;

  /* ---------- helpers ---------- */
  var ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ESC[c]; }); }
  function unesc(s) { return s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&"); }
  function safeUrl(u, isImage) {
    u = String(u == null ? "" : u).trim();
    if (!u) return "";
    var scheme = u.replace(/[\s\u0000-\u001f]/g, "").toLowerCase();
    if (/^(javascript|vbscript):/.test(scheme)) return "";
    if (/^data:/.test(scheme) && !(isImage && /^data:image\//.test(scheme))) return "";
    return u;
  }
  function ext(url) { return /^https?:/i.test(url) ? ' target="_blank" rel="noopener"' : ""; }
  function a(text, url, cls) {
    var u = safeUrl(url);
    if (!u) return text;
    return '<a href="' + esc(u) + '"' + (cls ? ' class="' + cls + '"' : "") + ext(u) + ">" + text + "</a>";
  }
  function icon(name) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || ICONS.link) + "</svg>"; }
  function guessIcon(url) {
    url = String(url || "").toLowerCase();
    if (url.indexOf("mailto:") === 0) return "mail";
    if (url.indexOf("github.com") > -1) return "github";
    if (url.indexOf("linkedin.com") > -1) return "linkedin";
    if (/\/\/(www\.)?(twitter|x)\.com/.test(url)) return "twitter";
    if (url.indexOf("scholar.google") > -1 || url.indexOf("orcid.org") > -1 || url.indexOf("researchgate") > -1) return "scholar";
    if (/\.pdf($|[?#])/.test(url)) return "cv";
    return "link";
  }
  function slug(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "page"; }
  function list(str) { return String(str || "").split(",").map(function (t) { return t.trim(); }).filter(Boolean); }
  function items(arr) { return (arr || []).filter(function (x) { return x && typeof x === "object"; }); }
  function fmt(v) { try { return Number(v).toLocaleString("en-GB"); } catch (e) { return String(v); } }

  /* Tiny markdown: **bold**, *italic*, `code`, [text](url), "- " lists, blank line = paragraph */
  function inline(s) {
    var h = esc(s);
    h = h.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, text, url) { return a(text, unesc(url)); });
    h = h.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
         .replace(/(^|[^*\w])\*([^*\s][^*]*?)\*/g, "$1<em>$2</em>")
         .replace(/`([^`]+)`/g, "<code>$1</code>");
    return h;
  }
  function md(s) {
    return String(s || "").split(/\n\s*\n/).map(function (b) { return b.trim(); }).filter(Boolean).map(function (b) {
      var lines = b.split("\n");
      if (lines.every(function (l) { return /^\s*[-*]\s+/.test(l); })) {
        return "<ul>" + lines.map(function (l) { return "<li>" + inline(l.replace(/^\s*[-*]\s+/, "")) + "</li>"; }).join("") + "</ul>";
      }
      return "<p>" + lines.map(inline).join("<br>") + "</p>";
    }).join("");
  }

  /* ---------- section renderers ---------- */
  function when(e) { return [e.start, e.end].filter(Boolean).map(esc).join(" – "); }
  function entries(arr, titleKey, orgKey) {
    var l = items(arr);
    if (!l.length) return "";
    return l.map(function (e) {
      var org = e[orgKey] ? a(esc(e[orgKey]), e.url) : "", title = esc(e[titleKey]);
      var meta = [when(e), esc(e.location)].filter(Boolean).join(" · ");
      return '<div class="entry"><div class="entry-head">' + (org ? "<strong>" + org + "</strong>" : "") + (org && title ? " — " : "") + title + "</div>" +
        (meta ? '<div class="entry-meta">' + meta + "</div>" : "") +
        (e.description ? '<div class="prose">' + md(e.description) + "</div>" : "") + "</div>";
    }).join("");
  }
  function chart(str, label) {
    var rows = String(str || "").split(",").map(function (x) {
      var i = x.lastIndexOf(":");
      if (i < 0) return null;
      var v = parseFloat(x.slice(i + 1).replace(/[^0-9.\-]/g, ""));
      return isNaN(v) ? null : [x.slice(0, i).trim(), v];
    }).filter(Boolean);
    if (!rows.length) return "";
    var max = Math.max.apply(null, rows.map(function (r) { return Math.abs(r[1]); })) || 1;
    return '<figure class="chart">' + (label ? "<figcaption>" + esc(label) + "</figcaption>" : "") + rows.map(function (r) {
      return '<div class="bar-row"><span class="bar-l">' + esc(r[0]) + '</span><span class="bar-track"><span class="bar" style="width:' +
        (100 * Math.abs(r[1]) / max).toFixed(1) + '%"></span></span><span class="bar-v">' + esc(fmt(r[1])) + "</span></div>";
    }).join("") + "</figure>";
  }

  function triposCards(site) {                               // flashcards and questions sit in the Tripos section, under the mindmaps
    var fc = (site || {}).flashcards, q = (site || {}).questions, h = "";
    if (fc && fc.show !== false) {
      var inner = RENDER.flashcards(fc);
      if (inner) h += '<h3 class="part">' + esc(fc.title || "Flashcards") + "</h3>" + inner;
    }
    if (q && q.show !== false) h += '<h3 class="part">' + esc(q.title || "Questions") + "</h3>" + RENDER.questions(q);
    return h;
  }
  var WIP_LOGO = '<svg class="wip-logo" viewBox="0 0 200 200" role="img" aria-label="Work in progress">  <defs>    <pattern id="wip-stripes" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">      <rect width="6" height="12" fill="var(--accent)"/>    </pattern>    <path id="wip-top" d="M34,100 A66,66 0 0 1 166,100"/>    <path id="wip-bottom" d="M18,100 A82,82 0 0 0 182,100"/>  </defs>  <circle cx="100" cy="100" r="95" fill="var(--soft)" stroke="var(--accent)" stroke-width="3"/>  <circle cx="100" cy="100" r="86" fill="none" stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="2 5" stroke-linecap="round" opacity=".8"/>  <text class="wip-arc"><textPath href="#wip-top" startOffset="50%" text-anchor="middle">WORK IN PROGRESS</textPath></text>  <text class="wip-arc wip-small"><textPath href="#wip-bottom" startOffset="50%" text-anchor="middle">CHECK BACK SOON</textPath></text>  <circle cx="24" cy="100" r="3" fill="var(--accent)"/><circle cx="176" cy="100" r="3" fill="var(--accent)"/>  <text class="wip-q" x="100" y="122" text-anchor="middle">?</text>  <rect x="64" y="130" width="72" height="14" rx="3" fill="url(#wip-stripes)" stroke="var(--accent)" stroke-width="1.5"/></svg>';

  /* 屯 (Zhun), hexagram 3, drawn top line first; lines 1 and 5 from the bottom are solid and red */
  var ZHUN = (function () {
    var lines = [0, 1, 0, 0, 0, 1], h = "";
    lines.forEach(function (solid, i) {
      var y = i * 48;
      h += solid ? '<rect class="hx-red" x="0" y="' + y + '" width="272" height="30" rx="4"/>'
        : '<rect x="0" y="' + y + '" width="121" height="30" rx="4"/><rect x="151" y="' + y + '" width="121" height="30" rx="4"/>';
    });
    return '<svg class="hexagram" viewBox="0 0 272 270" role="img" aria-label="屯 (Zhun), hexagram 3">' + h + "</svg>";
  })();

  /* 乾 (Qian), hexagram 1: six solid lines */
  var QIAN = (function () {
    var h = "";
    for (var i = 0; i < 6; i++) h += '<rect x="0" y="' + i * 48 + '" width="272" height="24" rx="4"/>';
    return '<svg class="hexagram hx-qian" viewBox="0 0 272 270" role="img" aria-label="乾 (Qian), hexagram 1">' + h + "</svg>";
  })();
  /* a hexagram from its lines, bottom line first ("1" solid, "0" broken) */
  function hexSvg(lines, label) {
    var h = "", l = String(lines || "").split("").reverse();
    l.forEach(function (c, i) {
      var y = i * 48;
      h += c === "1" ? '<rect x="0" y="' + y + '" width="272" height="24" rx="4"/>'
        : '<rect x="0" y="' + y + '" width="118" height="24" rx="4"/><rect x="154" y="' + y + '" width="118" height="24" rx="4"/>';
    });
    return '<svg class="hexagram hx-mini" viewBox="0 0 272 264" role="img" aria-label="' + esc(label) + '">' + h + "</svg>";
  }
  function motto(m) {
    if (!m || !(m.quote || m.text)) return "";
    return '<section class="motto">' +
      (m.quote ? '<figure class="motto-quote">' + QIAN + "<div><blockquote>“" + inline(m.quote) + "”</blockquote>" +
        (m.source ? "<figcaption>— " + esc(m.source) + "</figcaption>" : "") + "</div></figure>" : "") +
      (m.text ? '<div class="prose motto-text">' + md(m.text) + "</div>" : "") +
      (items(m.hexagrams).length ? '<ul class="hx-list" lang="zh-Hans">' + items(m.hexagrams).map(function (x) {
        return "<li>" + hexSvg(x.lines, x.symbol + " " + x.name) + '<span class="hx-name">' + esc(x.name) + '</span><span class="hx-sep">·</span><span class="hx-text">' + esc(x.text) + "</span>" + (x.en ? '<span class="hx-en" lang="en">' + esc(x.en) + "</span>" : "") + (x.tag ? '<span class="hx-tag">(' + esc(x.tag) + ")</span>" : "") + "</li>";
      }).join("") + "</ul>" : "") +
      (m.zh ? '<div class="prose motto-zh" lang="zh-Hans">' + md(m.zh) + "</div>" : "") +
      (m.verse ? '<p class="motto-verse" lang="zh-Hans">' + inline(m.verse) +
        (m.verseSource ? '<span class="motto-verse-src">——' + esc(m.verseSource) + "</span>" : "") + "</p>" : "") + "</section>";
  }

  var RENDER = {
    highlights: function (sec) {
      var l = items(sec.items).filter(function (h) { return h.value || h.label; });
      if (!l.length) return "";
      return "<ul>" + l.map(function (h) { return "<li><strong>" + esc(h.value) + "</strong> — " + inline(h.label) + "</li>"; }).join("") + "</ul>";
    },
    about: function (sec) { return sec.text ? '<div class="prose">' + md(sec.text) + "</div>" + (sec.more ? '<div class="prose">' + md(sec.more) + "</div>" : "") : ""; },
    news: function (sec) {
      var l = items(sec.items);
      if (!l.length) return "";
      return '<table class="news"><tbody>' + l.map(function (n) {
        var img = safeUrl(n.image, true);
        return '<tr><th scope="row">' + esc(n.date) + "</th><td>" + inline(n.text) +
          (img ? '<a class="news-img" href="' + esc(img) + '" target="_blank" rel="noopener"><img src="' + esc(img) + '" alt="' + esc(n.imageAlt || "") + '" loading="lazy"></a>' : "") +
          "</td></tr>";
      }).join("") + "</tbody></table>";
    },
    tripos: function (sec, site) {
      if (sec.underConstruction) {                          // the whole section is hidden behind a badge
        return '<div class="wip">' + WIP_LOGO + '<div class="wip-text"><div class="prose">' + md(sec.underConstruction) + "</div></div></div>";
      }
      var notes = items(sec.notes);
      var parts = items(sec.parts).filter(function (p) { return p.name || p.courses; });
      if (!parts.length) return "";
      return (sec.intro ? '<p class="desc">' + inline(sec.intro) + "</p>" : "") + parts.map(function (p) {
        if (String(p.key || "").trim().toLowerCase() === "mindmaps") {
          return (p.name ? "<h3 class=\"part\">" + esc(p.name) + "</h3>" : "") + '<div class="courses mindmap-links">' + list(p.courses).map(function (c) {
            return notes.filter(function (n) {
              return String(n.course || "").trim().toLowerCase() === c.toLowerCase() &&
                String(n.part || "").trim().toLowerCase() === "mindmaps";
            }).map(function (n) {
              var f = safeUrl(n.file);
              return f ? '<p class="note-standalone"><a href="' + esc(f) + '" target="_blank" rel="noopener">' + esc(n.title || (c + " Mindmap")) + ' <span aria-hidden="true">↗</span></a></p>' : "";
            }).join("");
          }).join("") + "</div>" + triposCards(site);
        }
        return (p.name ? "<h3 class=\"part\">" + esc(p.name) + "</h3>" : "") + '<div class="courses">' + list(p.courses).map(function (c) {
          var mine = notes.filter(function (n) {
            return String(n.course || "").trim().toLowerCase() === c.toLowerCase() &&
              String(n.part || "").trim().toLowerCase() === String(p.key || "").trim().toLowerCase();   // a note's "part" picks the list it appears in
          });
          var body = mine.length ? mine.map(function (n) {
            var f = safeUrl(n.file);
            if (n.standalone && f) {
              return '<p class="note-standalone"><a href="' + esc(f) + '" target="_blank" rel="noopener">' + esc(n.title || "Open resource") + ' <span aria-hidden="true">↗</span></a></p>';
            }
            if (n.inline && f) {                              // shown as soon as the course opens (e.g. a definitions list)
              return '<div class="note-slot inline-slot" data-src="' + esc(f) + '"><p class="muted">Loading…</p></div>';
            }
            return '<details class="note-fold"><summary><span class="note-title">' + esc(n.title || "Notes") + "</span></summary>" +
              '<div class="note-slot"' + (f ? ' data-src="' + esc(f) + '"' : "") + ">" +
              (f ? '<p class="muted">Loading…</p>' : '<div class="note"><div class="prose">' + md(n.text) + "</div></div>") + "</div>" +
              '<div class="note-close-row"><button type="button" class="note-close">Close this note</button></div></details>';
          }).join("") : '<p class="muted">Nothing here yet.</p>';
          return '<details class="course"><summary>' + esc(c) +
            (mine.length ? '<span class="count">' + esc(mine.length === 1 && mine[0].countLabel ? mine[0].countLabel
              : mine.length + (mine.length === 1 ? " note" : " notes")) + "</span>" : "") +
            '</summary><div class="course-body">' + body + "</div></details>";
        }).join("") + "</div>";
      }).join("");
    },
    iching: function (sec) {                                // the 64 hexagrams, loaded from a JSON file; click one for its six lines
      var f = safeUrl(sec.file);
      if (!f) return "";
      return (sec.intro ? '<p class="desc">' + inline(sec.intro) + "</p>" : "") +
        '<div class="ic" data-ic data-src="' + esc(f) + '"><div class="ic-grid" lang="zh-Hans"><p class="muted">Loading…</p></div>' +
        '<dialog class="ic-dlg" lang="zh-Hans" aria-label="Hexagram" tabindex="-1"></dialog></div>';
    },
    theorems: function (sec) {                              // a spreadsheet of results, loaded from a JSON file
      var f = safeUrl(sec.file);
      if (!f) return "";
      return (sec.intro ? '<p class="desc">' + inline(sec.intro) + "</p>" : "") +
        '<div class="xl" data-xl data-src="' + esc(f) + '">' +
        '<div class="xl-tools"><input class="xl-search" type="search" placeholder="Search this sheet" aria-label="Search this sheet">' +
        '<select class="xl-kind" aria-label="Show"><option value="">All rows</option></select>' +
        '<select class="xl-readf" aria-label="Read status"><option value="">Read and not read</option><option value="1">Read</option><option value="0">Not read</option></select>' +
        '<span class="xl-count" aria-live="polite"></span>' +
        '<button type="button" class="xl-btn xl-read-all">Mark all read</button>' +
        '<button type="button" class="xl-btn xl-open-all">Open all proofs</button>' +
        '<button type="button" class="xl-btn xl-view" aria-pressed="false">Vertical view</button>' +
        '<button type="button" class="xl-btn xl-full" aria-pressed="false">Full screen</button></div>' +
        '<div class="xl-fbar"><span class="xl-fx">fx</span><span class="xl-sel"></span><span class="xl-hx">' + ZHUN + "</span></div>" +
        '<div class="xl-grid" tabindex="0"><table class="xl-table"><colgroup><col class="xl-c0"><col class="xl-c1"><col class="xl-c2"><col class="xl-c3"></colgroup>' +
        '<thead><tr class="xl-letters"><th class="xl-corner"></th><th>A</th><th>B</th><th>C</th></tr>' +
        '<tr class="xl-head"><th class="xl-rn"></th><th>Theorem / Definition</th><th>Statement</th><th>Proof</th></tr></thead>' +
        '<tbody><tr><td class="xl-rn"></td><td colspan="3" class="xl-empty">Loading…</td></tr></tbody></table></div>' +
        '<div class="xl-tabs" role="tablist" aria-label="Sheets"></div></div>';
    },
    experience: function (sec) { return entries(sec.items, "role", "organization"); },
    education: function (sec) { return entries(sec.items, "degree", "institution"); },
    projects: function (sec) {
      var l = items(sec.items);
      if (!l.length) return "";
      return '<ol class="numbered">' + l.map(function (p) {
        var links = [];
        if (safeUrl(p.url)) links.push(a("Website", p.url));
        if (safeUrl(p.repo)) links.push(a("Code", p.repo));
        var meta = list(p.tags).map(esc).join(" · ");
        return '<li><div class="item-title">' + a(esc(p.name), p.url || p.repo) + "</div>" +
          (p.description ? "<p>" + inline(p.description) + "</p>" : "") +
          (meta || links.length ? '<div class="entry-meta">' + [meta].concat(links).filter(Boolean).join(" · ") + "</div>" : "") +
          chart(p.chart, p.chartLabel) + "</li>";
      }).join("") + "</ol>";
    },
    publications: function (sec, site) {
      var l = items(sec.items), me = esc((site.profile || {}).name || "");
      if (!l.length) return "";
      return '<ol class="numbered">' + l.map(function (p) {
        var authors = esc(p.authors);
        if (me) authors = authors.split(me).join("<strong>" + me + "</strong>");
        var venue = [esc(p.venue), esc(p.year)].filter(Boolean).join(", ");
        var links = [["PDF", p.pdf], ["Code", p.code]].filter(function (x) { return safeUrl(x[1]); }).map(function (x) { return a(x[0], x[1]); });
        return '<li><div class="item-title">' + a(esc(p.title), p.url || p.pdf) + "</div>" +
          (authors ? "<div>" + authors + "</div>" : "") + (venue ? '<div class="entry-meta"><em>' + venue + "</em></div>" : "") +
          (links.length ? '<div class="entry-meta">' + links.join(" · ") + "</div>" : "") + "</li>";
      }).join("") + "</ol>";
    },
    skills: function (sec) {
      var l = items(sec.groups);
      if (!l.length) return "";
      return "<ul>" + l.map(function (g) { return "<li><strong>" + esc(g.name) + ":</strong> " + list(g.list).map(esc).join(", ") + "</li>"; }).join("") + "</ul>";
    },
    puzzles: function (sec) {
      var l = items(sec.items).filter(function (p) { return p.question; });
      if (!l.length) return "";
      return (sec.intro ? "<p>" + inline(sec.intro) + "</p>" : "") + l.map(function (p) {
        return '<div class="puzzle"><div class="prose">' + md(p.question) + "</div>" +
          (p.answer ? '<button class="reveal-btn" type="button" aria-expanded="false">Show answer</button>' +
            '<div class="puzzle-a prose" hidden>' + md(p.answer) + "</div>" : "") + "</div>";
      }).join("");
    },
    flashcards: function (sec) {
      var l = items(sec.items).filter(function (c) { return c.front && c.back; });
      if (!l.length) return "";
      var decks = [];
      l.forEach(function (c) { if (c.course && decks.indexOf(c.course) < 0) decks.push(c.course); });
      function rich(t) { return esc(t).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>"); }
      return (sec.intro ? '<p class="desc">' + inline(sec.intro) + "</p>" : "") + '<div class="fc" data-fc>' +
        '<div class="fc-decks" role="group" aria-label="Choose a deck">' + ["All"].concat(decks).map(function (d, i) {
          var n = d === "All" ? l.length : l.filter(function (c) { return c.course === d; }).length;
          return '<button type="button" class="fc-deck' + (i ? "" : " on") + '" data-deck="' + esc(d) + '" aria-pressed="' + !i + '">' + esc(d) + ' <span class="fc-n">' + n + "</span></button>";
        }).join("") + "</div>" +
        '<div class="fc-stage">' + l.map(function (c, i) {
          return '<div class="fc-card" data-course="' + esc(c.course || "") + '" tabindex="0" role="button" aria-expanded="false"' + (i ? " hidden" : "") + ">" +
            '<div class="fc-course">' + esc(c.course || "") + "</div>" +
            '<div class="fc-front">' + rich(c.front) + "</div>" +
            '<div class="fc-back" hidden>' + rich(c.back) +
            (c.kind === "definition" ? '<div class="fc-tag">Definition</div>' : "") +
            (c.proof ? '<div class="fc-proof"><div class="fc-proof-h">Proof</div>' + String(c.proof).split(/\n+/).map(function (para) {
              return "<p>" + rich(para) + "</p>";
            }).join("") + "</div>" : "") + "</div>" +
            '<div class="fc-hint">Tap to reveal</div></div>';
        }).join("") + "</div>" +
        '<div class="fc-nav"><button type="button" class="fc-btn" data-go="-1" aria-label="Previous card">← Prev</button>' +
        '<span class="fc-pos" aria-live="polite"></span>' +
        '<button type="button" class="fc-btn" data-go="1" aria-label="Next card">Next →</button>' +
        '<button type="button" class="fc-btn" data-shuffle>Shuffle</button></div></div>';
    },
    questions: function (sec) {                            // a "work in progress" badge until questions are written
      return '<div class="wip">' + WIP_LOGO + '<div class="wip-text">' +
        (sec.text ? '<div class="prose">' + md(sec.text) + "</div>" : "") + "</div></div>";
    },
    contact: function (sec, site) {
      var email = (site.profile || {}).email;
      var h = sec.text ? '<div class="prose">' + md(sec.text) + "</div>" : "";
      if (email) h += '<p>Email: <a href="mailto:' + esc(email) + '">' + esc(email) + "</a></p>";
      return h;
    }
  };

  /* ---------- pages ---------- */
  function pagesOf(site) {
    var ps = items(site.pages).filter(function (p) { return p.title; });
    if (!ps.length) ps = [{ title: "About", sections: (Array.isArray(site.sectionOrder) ? site.sectionOrder : DEFAULT_ORDER).join(",") }];
    var seen = {};
    return ps.map(function (p, i) {
      var s = i === 0 ? "" : slug(p.title);
      while (seen[s]) s += "-2";
      seen[s] = true;
      return { title: p.title, intro: p.intro, slug: s, keys: list(p.sections), group: p.group || "", clock: !!p.clock };
    });
  }
  function currentSlug() { var m = location.hash.match(/^#\/([\w-]*)/); return m ? m[1] : ""; }

  function sectionsFor(page, site, isHome) {
    var out = [];
    page.keys.forEach(function (key) {
      if (key === "custom") {
        items(site.customSections).forEach(function (cs, i) {
          if (cs.show === false || !cs.text && !cs.title) return;
          out.push('<section id="x-' + slug(cs.title || "custom-" + i) + '" data-custom><h2>' + esc(cs.title) + '</h2><div class="prose">' + md(cs.text) + "</div></section>");
        });
        return;
      }
      if (isHome && key === "about") return;                // the home page draws About itself
      var sec = site[key], fn = RENDER[key];
      if (!sec || !fn || sec.show === false) return;
      var inner = fn(sec, site);
      if (!inner) return;
      var h = "<h2>" + esc(sec.title || key) + "</h2>";
      if (sec.collapse) {                                   // folded by default: a click opens it
        out.push('<section id="' + key + '"><details class="fold"><summary>' + h +
          '<span class="fold-hint">' + esc(sec.collapse) + "</span></summary>" + inner + "</details></section>");
      } else {
        out.push('<section id="' + key + '">' + h + inner + "</section>");
      }
    });
    return out.join("");
  }

  document.addEventListener("click", function (e) {
    Array.prototype.forEach.call(document.querySelectorAll(".nav-group[open]"), function (g) { if (!g.contains(e.target)) g.open = false; });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") Array.prototype.forEach.call(document.querySelectorAll(".nav-group[open]"), function (g) { g.open = false; });
  });

  /* top menu: pages with a "group" sit in a drop-down named after it */
  function navLinks(pages, page) {
    function link(x) { return '<a href="#/' + x.slug + '"' + (x === page ? ' class="active" aria-current="page"' : "") + ">" + esc(x.title) + "</a>"; }
    var out = [], groups = {};
    pages.forEach(function (x) {
      if (!x.group) return out.push(link(x));
      if (!groups[x.group]) { groups[x.group] = []; out.push({ g: x.group }); }
      groups[x.group].push(x);
    });
    return out.map(function (o) {
      if (typeof o === "string") return o;
      var l = groups[o.g], on = l.indexOf(page) > -1;
      return '<details class="nav-group"><summary' + (on ? ' class="active"' : "") + ">" + esc(o.g) + '<span class="nav-caret" aria-hidden="true"></span></summary>' +
        '<div class="nav-menu">' + l.map(link).join("") + "</div></details>";
    }).join("");
  }

  function home(page, site) {
    var p = site.profile || {}, ab = site.about || {};
    var av = safeUrl(p.avatar, true), banner = safeUrl(p.banner, true);
    var showAbout = page.keys.indexOf("about") > -1 && ab.show !== false;
    var social = items(site.links).filter(function (l) { return safeUrl(l.url); }).map(function (l) {
      var ic = !l.icon || l.icon === "auto" ? guessIcon(l.url) : l.icon;
      return a(icon(ic), l.url, "social").replace("<a ", '<a title="' + esc(l.label || "") + '" aria-label="' + esc(l.label || l.url) + '" ');
    });
    if (safeUrl(p.cvUrl)) social.unshift(a('<span class="cv-glyph" aria-hidden="true">CV</span>', p.cvUrl, "social").replace("<a ", '<a title="CV" aria-label="CV" '));
    return '<h1 class="page-title">' + esc(p.name) + "</h1>" +
      (p.headline ? '<p class="desc">' + inline(p.headline) + "</p>" : "") +
      '<div class="banner">' + (banner ? '<img src="' + esc(banner) + '" alt="">' : '<canvas aria-hidden="true"></canvas>') + "</div>" +
      motto(p.motto) +
      '<div class="intro clearfix" id="about">' +
        (av ? '<img class="profile-pic" src="' + esc(av) + '" alt="' + esc(p.name) + '">' : "") +
        (showAbout && ab.text ? '<div class="prose">' + md(ab.text) + "</div>" : "") +
        (showAbout && safeUrl(p.cvUrl) ? "<p>My " + a("CV", p.cvUrl) + ".</p>" : "") +
        (showAbout && p.email ? '<p>Email: <a href="mailto:' + esc(p.email) + '">' + esc(p.email) + "</a></p>" : "") +
        (showAbout && ab.more ? '<div class="prose">' + md(ab.more) + "</div>" : "") +
      "</div>" +
      sectionsFor(page, site, true) +
      (social.length ? '<div class="social-row">' + social.join("") + "</div>" : "");
  }

  /* ---------- theme ---------- */
  function storedTheme() { if (isPreview) return null; try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; } }
  function applyTheme(pref) {
    var t = storedTheme() || pref || "auto";
    if (t === "light" || t === "dark") root.setAttribute("data-theme", t); else root.removeAttribute("data-theme");
  }
  function effectiveTheme() {
    return root.getAttribute("data-theme") || (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  }
  function themeIcon() { return icon(effectiveTheme() === "dark" ? "sun" : "moon"); }

  /* ---------- banner: gold random-walk price paths over moving water ---------- */
  var stopBanner = null;
  /* home page fits the window without scrolling: shrink the banner, then tighten the text */
  var fitBound = false;
  function fitHome() {
    var banner = document.querySelector(".banner");
    if (!banner || !root.classList.contains("home")) return;
    banner.style.height = "";
    root.classList.remove("home-tight", "home-tighter", "home-no-banner");
    var base = banner.offsetHeight, min = Math.min(base, 72);
    var main = document.querySelector("main");
    main.style.flex = "none";                              // measure the content, not the panel stretched to the window
    var foot = document.querySelector(".footer");
    function over() { return Math.ceil(foot.getBoundingClientRect().bottom + window.scrollY - window.innerHeight); }
    var o = over();
    if (o > 0 && base - o < min) { root.classList.add("home-tight"); o = over(); }
    if (o > 0 && base - o < min) { root.classList.add("home-tighter"); o = over(); min = Math.min(base, 24); }
    if (o > 0) { banner.style.height = Math.max(min, base - o) + "px"; o = over(); }
    if (o > 0) root.classList.add("home-no-banner");       // the smallest phones drop the banner
    else if ((o = over()) < 0) banner.style.height = Math.min(base * 1.5, banner.offsetHeight - o) + "px";   // a compact layout can leave room: give it to the banner
    main.style.flex = "";
    if (!fitBound) {
      fitBound = true;
      window.addEventListener("resize", fitHome);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { fitHome(); window.dispatchEvent(new Event("resize")); });
    }
  }

  function startBanner(canvas) {
    var ctx = canvas.getContext && canvas.getContext("2d");
    if (!ctx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2), W = 0, H = 0, paths = [], raf = null, visible = true, io = null;
    function gauss() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
    function makePath(i) {
      var n = 150, pts = [], y = H * (0.35 + Math.random() * 0.45), vol = H * 0.022;
      for (var k = 0; k < n; k++) { pts.push(y); y += gauss() * vol; y = Math.max(H * 0.1, Math.min(H * 0.95, y)); }
      return { pts: pts, t: 0, speed: 0.3 + Math.random() * 0.4, alpha: 0.25 + 0.12 * (i % 3), fade: 1 };
    }
    function size() {
      var r = canvas.getBoundingClientRect();
      W = Math.max(1, r.width); H = Math.max(1, r.height);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paths = [];
      for (var k = 0; k < 6; k++) { var p = makePath(k); p.t = reduced || isPreview ? p.pts.length - 1 : Math.random() * p.pts.length * 0.8; paths.push(p); }
    }
    var t0 = Date.now();
    function draw(step) {
      var time = (Date.now() - t0) / 1000;
      var g = ctx.createLinearGradient(0, 0, 0, H);           // deep water
      g.addColorStop(0, "#0a2236"); g.addColorStop(0.5, "#0d3d52"); g.addColorStop(1, "#11606b");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      var sun = ctx.createRadialGradient(W * 0.78, H * 0.18, 0, W * 0.78, H * 0.18, H * 0.9);   // gold light from above
      sun.addColorStop(0, "rgba(241,210,122,0.35)"); sun.addColorStop(1, "rgba(241,210,122,0)");
      ctx.fillStyle = sun; ctx.fillRect(0, 0, W, H);
      for (var w = 0; w < 4; w++) {                         // layered swells
        var base = H * (0.42 + w * 0.15), amp = 4 + w * 2.5, len = 160 + w * 70, sp = 0.35 + w * 0.18;
        ctx.beginPath(); ctx.moveTo(0, H);
        for (var x = 0; x <= W; x += 8) {
          ctx.lineTo(x, base + Math.sin(x / len * 6.2832 + time * sp + w) * amp + Math.sin(x / (len * 0.37) - time * sp * 1.6) * amp * 0.35);
        }
        ctx.lineTo(W, H); ctx.closePath();
        ctx.fillStyle = "rgba(95,179,192," + (0.07 + w * 0.035) + ")"; ctx.fill();
      }
      for (var s = 0; s < 46; s++) {                        // glints on the surface
        var sx = (s * 97.3 + time * (6 + s % 4)) % W, sy = H * 0.35 + ((s * 53.1) % (H * 0.6));
        var tw = 0.5 + 0.5 * Math.sin(time * 2.2 + s * 1.7);
        ctx.fillStyle = "rgba(241,210,122," + (0.08 + 0.32 * tw) + ")"; ctx.fillRect(sx, sy, 2 + (s % 3), 1);
      }
      for (var k = 0; k < paths.length; k++) {
        var p = paths[k], n = p.pts.length, upto = Math.min(n - 1, Math.floor(p.t)), dx = W / (n - 1);
        ctx.globalAlpha = (p.alpha + 0.2) * p.fade; ctx.strokeStyle = "#e9c46a"; ctx.lineWidth = 1.6;
        ctx.shadowColor = "rgba(241,210,122,0.6)"; ctx.shadowBlur = 6; ctx.beginPath();
        for (var i = 0; i <= upto; i++) { if (i) ctx.lineTo(i * dx, p.pts[i]); else ctx.moveTo(0, p.pts[0]); }
        ctx.stroke(); ctx.shadowBlur = 0;
        if (upto < n - 1) { ctx.globalAlpha = 0.95; ctx.fillStyle = "#fff4cf"; ctx.beginPath(); ctx.arc(upto * dx, p.pts[upto], 2.6, 0, 6.2832); ctx.fill(); }
        ctx.globalAlpha = 1;
        if (step) {
          if (p.t < n - 1) p.t += p.speed;
          else { p.fade -= 0.008; if (p.fade <= 0) paths[k] = makePath(k); }
        }
      }
    }
    size();
    if (reduced || isPreview) draw(false);
    else {
      var loop = function () { if (visible && !document.hidden) draw(true); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
      if ("IntersectionObserver" in window) { io = new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }); io.observe(canvas); }
    }
    var onResize = function () { size(); if (reduced || isPreview) draw(false); };
    window.addEventListener("resize", onResize);
    stopBanner = function () { if (raf) cancelAnimationFrame(raf); if (io) io.disconnect(); window.removeEventListener("resize", onResize); };
  }

  /* ---------- Tripos notes: fetched when a course is opened, maths typeset with KaTeX ---------- */
  var KATEX = "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/";
  var katexReady = null;
  function loadScript(src) {
    return new Promise(function (ok, fail) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = fail; document.head.appendChild(s); });
  }
  function katex() {
    if (!katexReady) {
      var css = document.createElement("link"); css.rel = "stylesheet"; css.href = KATEX + "katex.min.css"; document.head.appendChild(css);
      katexReady = loadScript(KATEX + "katex.min.js").then(function () { return loadScript(KATEX + "contrib/auto-render.min.js"); });
    }
    return katexReady;
  }
  function typeset(el) {
    return katex().then(function () {
      window.renderMathInElement(el, { throwOnError: false, delimiters: [
        { left: "$$", right: "$$", display: true }, { left: "\\[", right: "\\]", display: true }, { left: "\\(", right: "\\)", display: false }],
        macros: { "\\R": "\\mathbb{R}", "\\Z": "\\mathbb{Z}", "\\N": "\\mathbb{N}", "\\Q": "\\mathbb{Q}", "\\C": "\\mathbb{C}" } });
    });
  }
  function loadNotes(d) {
    var slots = d.classList.contains("note-slot") ? [d] : d.querySelectorAll(".note-slot");
    Array.prototype.forEach.call(slots, function (slot) {
      if (slot.getAttribute("data-done")) return;
      slot.setAttribute("data-done", "1");
      var src = slot.getAttribute("data-src");
      var done = src ? fetch(src).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
        .then(function (html) { slot.innerHTML = html; }, function () {
          slot.innerHTML = '<p class="muted">Could not load these notes. <a href="' + esc(src) + '">Open them directly</a>.</p>';
          throw new Error("notes");
        }) : Promise.resolve();
      done.then(function () { return typeset(slot); }).catch(function () {});   // without KaTeX the notes still show, as plain TeX
    });
  }

  /* ---------- theorems spreadsheet: one tab per course, proofs open in column C ---------- */
  function sheet(box) {
    var grid = box.querySelector(".xl-grid"), table = box.querySelector(".xl-table"), tabs = box.querySelector(".xl-tabs");
    var search = box.querySelector(".xl-search"), kindSel = box.querySelector(".xl-kind"), count = box.querySelector(".xl-count");
    var selView = box.querySelector(".xl-sel"), fullBtn = box.querySelector(".xl-full");
    var allBtn = box.querySelector(".xl-open-all"), viewBtn = box.querySelector(".xl-view");
    var narrow = window.matchMedia ? matchMedia("(max-width: 640px)") : null;   // phones always get the vertical view
    function viewPref() { try { return localStorage.getItem("xl-view"); } catch (e) { return null; } }
    function applyView() {
      var v = !!(narrow && narrow.matches) || viewPref() === "vertical";
      box.classList.toggle("vertical", v);
      viewBtn.setAttribute("aria-pressed", String(v));
      viewBtn.textContent = v ? "Table view" : "Vertical view";
    }
    applyView();
    if (narrow) { if (narrow.addEventListener) narrow.addEventListener("change", applyView); else if (narrow.addListener) narrow.addListener(applyView); }
    var data = null, cur = 0, bodies = [], texts = [];
    var readAllBtn = box.querySelector(".xl-read-all");
    var readSel = box.querySelector(".xl-readf"), READ_KEY = "xl-read", read = {};   // rows marked as read, kept in this browser
    try { read = JSON.parse(localStorage.getItem(READ_KEY) || "{}") || {}; } catch (e) { read = {}; }
    function rkey(i, r) { return data.sheets[i].name + "|" + r.kind + " " + r.num + "|" + r.name; }
    function isRead(i, k) { return !!read[rkey(i, data.sheets[i].rows[k])]; }
    function readBtn(on) { return '<button type="button" class="xl-rd' + (on ? " on" : "") + '" aria-pressed="' + on + '">' + (on ? "Read" : "Not read") + "</button>"; }
    function saveRead() { try { localStorage.setItem(READ_KEY, JSON.stringify(read)); } catch (e) {} }
    function setRead(tr, on, batch) {
      var k = Number(tr.getAttribute("data-k")), key = rkey(cur, data.sheets[cur].rows[k]);
      if (on) read[key] = 1; else delete read[key];
      if (!batch) saveRead();
      tr.classList.toggle("is-read", on);
      tr.querySelector(".xl-rd").outerHTML = readBtn(on);
    }
    function plain(h) { return unesc(String(h || "").replace(/<figure[\s\S]*?<\/figure>/g, " ").replace(/<[^>]+>/g, " ")).replace(/\\[a-zA-Z]+/g, " ").replace(/[\\{}$^_]/g, " ").toLowerCase(); }
    function label(r) {
      return '<span class="xl-k xl-k-' + esc(r.kind.toLowerCase()) + '">' + esc(r.kind + " " + r.num) + "</span>" +
        (r.name ? '<span class="xl-nm">' + esc(r.name) + "</span>" : "");
    }
    function build(i) {
      if (bodies[i]) return bodies[i];
      var tb = document.createElement("tbody");
      tb.innerHTML = data.sheets[i].rows.map(function (r, k) {
        var on = isRead(i, k);
        return '<tr data-k="' + k + '"' + (on ? ' class="is-read"' : "") + '><th class="xl-rn" scope="row">' + (k + 1) + "</th>" +
          '<td class="xl-a">' + label(r) + readBtn(on) + "</td>" +
          '<td class="xl-b">' + r.s + "</td>" +
          '<td class="xl-c">' + (r.p ? '<button type="button" class="xl-pf" aria-expanded="false">Show proof</button><div class="xl-proof" hidden></div>'
            : '<span class="xl-none">—</span>') + "</td></tr>";
      }).join("") + '<tr class="xl-nomatch" hidden><th class="xl-rn"></th><td colspan="3" class="xl-empty">No rows match.</td></tr>';
      texts[i] = data.sheets[i].rows.map(function (r) { return plain(r.kind + " " + r.num + " " + r.name + " " + r.s + " " + r.p); });
      bodies[i] = tb;
      typeset(tb).catch(function () {});
      return tb;
    }
    function q() { return search.value.trim().toLowerCase().split(/\s+/).filter(Boolean); }
    function hits(i) {
      var words = q(), kind = kindSel.value, rs = readSel.value, rows = data.sheets[i].rows;
      return rows.map(function (r, k) {
        if (kind && r.kind !== kind) return false;
        if (rs && String(+isRead(i, k)) !== rs) return false;
        if (!texts[i]) texts[i] = rows.map(function (r) { return plain(r.kind + " " + r.num + " " + r.name + " " + r.s + " " + r.p); });
        return words.every(function (w) { return texts[i][k].indexOf(w) > -1; });
      });
    }
    function filter() {
      var tb = bodies[cur], h = hits(cur), n = 0;
      Array.prototype.forEach.call(tb.querySelectorAll("tr[data-k]"), function (tr) {
        var ok = h[Number(tr.getAttribute("data-k"))];
        tr.hidden = !ok; if (ok) n++;
      });
      tb.querySelector(".xl-nomatch").hidden = n > 0;
      var total = data.sheets[cur].rows.length, nr = 0;
      for (var k = 0; k < total; k++) if (isRead(cur, k)) nr++;
      count.textContent = (n === total ? total + " rows" : n + " of " + total + " rows") + " · " + nr + " read";
      var vis = 0, visRead = 0;                              // the button acts on the rows on screen
      Array.prototype.forEach.call(tb.querySelectorAll("tr[data-k]"), function (tr) { if (!tr.hidden) { vis++; if (tr.classList.contains("is-read")) visRead++; } });
      readAllBtn.disabled = !vis;
      readAllBtn.textContent = vis && visRead === vis ? "Mark all unread" : "Mark all read";
      var filtering = q().length || kindSel.value || readSel.value;
      Array.prototype.forEach.call(tabs.children, function (t, i) {
        var m = filtering ? hits(i).filter(Boolean).length : data.sheets[i].rows.length;
        t.querySelector(".xl-tn").textContent = m;
      });
    }
    function show(i) {
      cur = i;
      var old = table.querySelector("tbody"), tb = build(i);
      if (old !== tb) table.replaceChild(tb, old);
      Array.prototype.forEach.call(tabs.children, function (t, j) { t.classList.toggle("on", j === i); t.setAttribute("aria-selected", String(j === i)); });
      grid.scrollTop = 0; grid.scrollLeft = 0;
      select(null);
      filter();
      syncAll();
    }
    function select(tr) {
      Array.prototype.forEach.call(table.querySelectorAll("tr.sel"), function (x) { x.classList.remove("sel"); });
      if (!tr) { selView.textContent = "Theorem / Definition"; return; }
      tr.classList.add("sel");
      var r = data.sheets[cur].rows[Number(tr.getAttribute("data-k"))];
      selView.innerHTML = label(r);
      typeset(selView).catch(function () {});
    }
    function proof(tr, open) {
      var btn = tr.querySelector(".xl-pf");
      if (!btn) return;
      var div = btn.nextElementSibling;
      if (open && !div.getAttribute("data-done")) {
        div.setAttribute("data-done", "1");
        div.innerHTML = data.sheets[cur].rows[Number(tr.getAttribute("data-k"))].p;
        typeset(div).catch(function () {});
      }
      div.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "Hide proof" : "Show proof";
      tr.classList.toggle("open", open);
    }
    function syncAll() {
      var btns = bodies[cur].querySelectorAll(".xl-pf"), openN = bodies[cur].querySelectorAll('.xl-pf[aria-expanded="true"]').length;
      allBtn.textContent = btns.length && openN === btns.length ? "Close all proofs" : "Open all proofs";
      allBtn.disabled = !btns.length;
    }
    function full(on) {
      box.classList.toggle("full", on);
      document.documentElement.classList.toggle("xl-lock", on);
      fullBtn.setAttribute("aria-pressed", String(on));
      fullBtn.textContent = on ? "Exit full screen" : "Full screen";
    }
    box.addEventListener("click", function (e) {
      var t = e.target;
      var tab = t.closest(".xl-tab");
      if (tab) {
        show(Number(tab.getAttribute("data-i")));
        var top = grid.getBoundingClientRect().top - tabs.getBoundingClientRect().bottom;   // on phones the page scrolls: go back to the first row
        if (top < 0) window.scrollBy(0, top);
        return;
      }
      if (!data) return;
      var rd = t.closest(".xl-rd");
      if (rd) { var rtr = rd.closest("tr"); setRead(rtr, rd.getAttribute("aria-pressed") !== "true"); return filter(); }
      if (t === readAllBtn) {
        var mark = readAllBtn.textContent === "Mark all read";
        Array.prototype.forEach.call(bodies[cur].querySelectorAll("tr[data-k]"), function (tr) { if (!tr.hidden) setRead(tr, mark, true); });
        saveRead();
        return filter();
      }
      var pf = t.closest(".xl-pf");
      if (pf) { var tr = pf.closest("tr"); proof(tr, pf.getAttribute("aria-expanded") !== "true"); select(tr); return syncAll(); }
      if (t === allBtn) {
        var open = allBtn.textContent.indexOf("Open") === 0;
        Array.prototype.forEach.call(bodies[cur].querySelectorAll("tr[data-k]"), function (tr) { if (!tr.hidden || !open) proof(tr, open); });
        return syncAll();
      }
      if (t === fullBtn) return full(!box.classList.contains("full"));
      if (t === viewBtn) {
        try { localStorage.setItem("xl-view", box.classList.contains("vertical") ? "table" : "vertical"); } catch (e) {}
        return applyView();
      }
      var row = t.closest("tbody tr[data-k]");
      if (row && !t.closest("a")) select(row);
    });
    box.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && box.classList.contains("full")) full(false);
    });
    search.addEventListener("input", function () { if (data) filter(); });
    kindSel.addEventListener("change", function () { if (data) filter(); });
    readSel.addEventListener("change", function () { if (data) filter(); });
    fetch(box.getAttribute("data-src")).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) {
      data = d;
      var kinds = [];
      d.sheets.forEach(function (s) { s.rows.forEach(function (r) { if (kinds.indexOf(r.kind) < 0) kinds.push(r.kind); }); });
      var order = ["Definition", "Axiom", "Theorem", "Proposition", "Lemma", "Corollary"];
      kinds.sort(function (x, y) { return (order.indexOf(x) + 99) % 99 - (order.indexOf(y) + 99) % 99; });
      kindSel.innerHTML = '<option value="">All rows</option>' + kinds.map(function (k) {
        return '<option value="' + esc(k) + '">' + esc(k === "Theorem" ? "Theorems" : k + "s") + "</option>";
      }).join("");
      tabs.innerHTML = d.sheets.map(function (s, i) {
        return '<button type="button" role="tab" class="xl-tab" data-i="' + i + '">' + esc(s.name) + ' <span class="xl-tn">' + s.rows.length + "</span></button>";
      }).join("");
      show(0);
    }).catch(function () {
      table.querySelector(".xl-empty").innerHTML = 'Could not load the sheet. <a href="' + esc(box.getAttribute("data-src")) + '">Open the data directly</a>.';
    });
  }

  /* ---------- I Ching: 64 hexagrams in King Wen order; a dialog shows the judgement and six lines ---------- */
  var TRIGRAM = { "乾": ["☰", "天"], "兑": ["☱", "泽"], "离": ["☲", "火"], "震": ["☳", "雷"], "巽": ["☴", "风"], "坎": ["☵", "水"], "艮": ["☶", "山"], "坤": ["☷", "地"] };
  function iching(box) {
    var grid = box.querySelector(".ic-grid"), dlg = box.querySelector(".ic-dlg"), data = null, cur = 0;
    function tri(n) { var t = TRIGRAM[n] || ["", ""]; return '<span class="ic-trigram"><span class="ic-tri">' + t[0] + "</span>" + esc(n) + "（" + esc(t[1]) + "）</span>"; }
    function line(bit) {                                   // one line of a hexagram
      return '<svg class="ic-line" viewBox="0 0 272 24" aria-hidden="true">' + (bit === "1" ? '<rect width="272" height="24" rx="4"/>'
        : '<rect width="118" height="24" rx="4"/><rect x="154" width="118" height="24" rx="4"/>') + "</svg>";
    }
    function open(i) {
      cur = (i + data.length) % data.length;
      var h = data[cur];
      var rows = h.yao.map(function (y, k) {
        return '<li class="ic-yao' + (h.lines[k] === "1" ? " yang" : " yin") + '">' + line(h.lines[k]) +
          '<span class="ic-lab">' + esc(y.label) + '</span><span class="ic-txt">' + esc(y.text) + "</span></li>";
      }).reverse().join("");                               // the top line is read last but drawn first
      dlg.innerHTML = '<div class="ic-dhead"><div class="ic-big">' + hexSvg(h.lines, h.name) + "</div>" +
        '<div><div class="ic-no">第 ' + h.n + ' 卦</div><h3 class="ic-name">' + esc(h.name) + "</h3>" +
        '<div class="ic-tris"><span class="ic-trigram">上卦 ' + tri(h.upper) + '</span> <span class="ic-trigram">下卦 ' + tri(h.lower) + "</span></div></div>" +
        '<button type="button" class="ic-x" aria-label="Close">×</button></div>' +
        '<p class="ic-judg"><span class="ic-lab">卦辞</span>' + esc(h.judgement) + "</p>" +
        '<h4 class="ic-h">六爻</h4><ol class="ic-yaos">' + rows + "</ol>" +
        (h.extra ? '<p class="ic-extra"><span class="ic-lab">' + esc(h.extra.label) + "</span>" + esc(h.extra.text) + "</p>" : "") +
        '<div class="ic-nav"><button type="button" class="xl-btn ic-prev">‹ ' + esc(data[(cur + 63) % 64].name) + "</button>" +
        '<button type="button" class="xl-btn ic-next">' + esc(data[(cur + 1) % 64].name) + " ›</button></div>";
      if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); }
      dlg.scrollTop = 0;
      dlg.focus({ preventScroll: true });
    }
    function close() { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); }
    grid.addEventListener("click", function (e) {
      var c = e.target.closest(".ic-card");
      if (c) open(Number(c.getAttribute("data-i")));
    });
    dlg.addEventListener("click", function (e) {
      var t = e.target;
      if (t === dlg || t.closest(".ic-x")) return close();   // a click on the backdrop lands on the dialog itself
      if (t.closest(".ic-prev")) return open(cur - 1);
      if (t.closest(".ic-next")) return open(cur + 1);
    });
    document.addEventListener("keydown", function (e) {     // the buttons are redrawn, so focus can leave the dialog
      if (!dlg.open || !document.body.contains(dlg)) return;
      if (e.key === "ArrowLeft") open(cur - 1);
      else if (e.key === "ArrowRight") open(cur + 1);
    });
    fetch(box.getAttribute("data-src")).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) {
      data = d;
      grid.innerHTML = d.map(function (h, i) {
        return '<button type="button" class="ic-card" data-i="' + i + '" aria-label="第' + h.n + "卦 " + esc(h.name) + '">' +
          hexSvg(h.lines, h.name) + '<span class="ic-cn">' + h.n + '</span><span class="ic-cname">' + esc(h.name) + "</span></button>";
      }).join("");
    }).catch(function () {
      grid.innerHTML = '<p class="muted">Could not load the hexagrams. <a href="' + esc(box.getAttribute("data-src")) + '">Open the data directly</a>.</p>';
    });
  }

  /* ---------- clock: Gregorian and Chinese lunisolar date and time, bottom right ---------- */
  var clockTimer = null;
  var BRANCH = "子丑寅卯辰巳午未申酉戌亥", ANIMAL = "鼠牛虎兔龙蛇马羊猴鸡狗猪";
  var lunarFmt = null;
  try { lunarFmt = new Intl.DateTimeFormat("zh-CN-u-ca-chinese", { dateStyle: "full" }); if (!lunarFmt.formatToParts) lunarFmt = null; } catch (e) { lunarFmt = null; }
  function clockHtml(d) {
    function two(n) { return (n < 10 ? "0" : "") + n; }
    var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    var h = '<div class="clk-time">' + two(d.getHours()) + ":" + two(d.getMinutes()) + ":" + two(d.getSeconds()) + "</div>" +
      '<div class="clk-date">' + days[d.getDay()] + " " + d.getDate() + " " + months[d.getMonth()] + " " + d.getFullYear() + "</div>";
    if (lunarFmt) {
      var p = {};
      lunarFmt.formatToParts(d).forEach(function (x) { p[x.type] = (p[x.type] || "") + x.value; });
      var yn = p.yearName || "", animal = yn ? ANIMAL.charAt(BRANCH.indexOf(yn.charAt(1))) : "";
      var shi = BRANCH.charAt(Math.floor(((d.getHours() + 1) % 24) / 2)) + "时";
      if (yn && p.month && p.day) h += '<div class="clk-lunar" lang="zh-Hans">' + esc(yn) + "年" + (animal ? "（" + animal + "）" : "") + " " + esc(p.month) + esc(p.day) + " · " + shi + "</div>";
    }
    return h;
  }
  function startClock(el) {
    function tick() { el.innerHTML = clockHtml(new Date()); }
    tick();
    clockTimer = setInterval(tick, 1000);
  }

  /* ---------- flashcards: one card at a time, click to flip ---------- */
  function flashcards(box) {
    var all = Array.prototype.slice.call(box.querySelectorAll(".fc-card"));
    var order = all.slice(), i = 0, pos = box.querySelector(".fc-pos");
    function flip(c, open) {
      c.querySelector(".fc-back").hidden = !open;
      c.querySelector(".fc-hint").hidden = open;
      c.classList.toggle("open", open);
      c.setAttribute("aria-expanded", String(open));
    }
    function show() {
      all.forEach(function (c) { c.hidden = true; flip(c, false); });
      if (!order.length) { pos.textContent = "0 / 0"; return; }
      order[i].hidden = false;
      pos.textContent = (i + 1) + " / " + order.length;
    }
    function deck(name) {
      order = all.filter(function (c) { return name === "All" || c.getAttribute("data-course") === name; });
      i = 0; show();
    }
    box.addEventListener("click", function (e) {
      var t = e.target;
      if (t.closest("a")) return;
      var d = t.closest(".fc-deck");
      if (d) {
        Array.prototype.forEach.call(box.querySelectorAll(".fc-deck"), function (b) { b.classList.toggle("on", b === d); b.setAttribute("aria-pressed", String(b === d)); });
        return deck(d.getAttribute("data-deck"));
      }
      var g = t.closest("[data-go]");
      if (g) { i = (i + Number(g.getAttribute("data-go")) + order.length) % order.length; return show(); }
      if (t.closest("[data-shuffle]")) {
        for (var k = order.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)), x = order[k]; order[k] = order[j]; order[j] = x; }
        i = 0; return show();
      }
      var c = t.closest(".fc-card");
      if (c) flip(c, !c.classList.contains("open"));
    });
    box.addEventListener("keydown", function (e) {
      if (e.target.closest(".fc-card") && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); e.target.click(); }
      else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        i = (i + (e.key === "ArrowRight" ? 1 : -1) + order.length) % order.length; show();
        order[i].focus();
      }
    });
    show();
    typeset(box).catch(function () {});
  }

  /* ---------- page ---------- */
  function setMeta(name, value) {
    var m = document.querySelector('meta[name="' + name + '"]');
    if (!m) { m = document.createElement("meta"); m.setAttribute("name", name); document.head.appendChild(m); }
    m.setAttribute("content", value || "");
  }

  function render(site) {
    if (stopBanner) { stopBanner(); stopBanner = null; }
    if (clockTimer) { clearInterval(clockTimer); clockTimer = null; }
    lastSite = site;
    if (!site || typeof site !== "object") {
      app.innerHTML = '<div class="wrap empty">Could not load <code>content.js</code>. Check it for typos (it must be valid JSON after <code>window.SITE =</code>).</div>';
      return;
    }
    var s = site.settings || {}, p = site.profile || {};
    var pages = pagesOf(site), cur = currentSlug();
    var page = pages.filter(function (x) { return x.slug === cur; })[0] || pages[0];
    var isHome = page === pages[0];
    document.title = isHome ? (s.siteTitle || p.name || "Home") : page.title + " | " + (s.siteTitle || p.name || "");
    setMeta("description", s.description);
    if (s.accentColor) root.style.setProperty("--accent", s.accentColor); else root.style.removeProperty("--accent");
    applyTheme(s.theme);

    app.innerHTML =
      '<header class="topbar"><div class="wrap">' +
        "<span></span>" +                                  // the name only appears on the home page itself
        '<nav class="nav" aria-label="Pages">' + navLinks(pages, page) +
        '<button class="theme-btn" type="button" aria-label="Toggle dark mode" title="Toggle dark mode">' + themeIcon() + "</button></nav>" +
      "</div></header>" +
      '<main class="wrap">' +
        (page.title === "IA" ? '<div class="hx-panel">' + ZHUN + "</div>" : "") +
        (isHome ? home(page, site)
                : '<h1 class="page-title">' + esc(page.title) + "</h1>" + (page.intro ? '<p class="desc">' + inline(page.intro) + "</p>" : "") + sectionsFor(page, site, false)) +
      "</main>" +
      '<footer class="footer"><div class="wrap">' + inline(s.footerText || "") + "</div></footer>" +
      (page.clock ? '<aside class="clk" aria-label="Date and time"></aside>' : "");
    root.classList.toggle("has-clock", !!page.clock);

    root.classList.toggle("home", !!isHome);
    if (!isHome) root.classList.remove("home-tight", "home-tighter", "home-no-banner");
    if (isHome) fitHome();
    var canvas = app.querySelector(".banner canvas");
    if (canvas) startBanner(canvas);
    Array.prototype.forEach.call(app.querySelectorAll(".nav-group"), function (g) {
      g.addEventListener("click", function (e) { if (e.target.closest(".nav-menu a")) g.open = false; });
    });
    var btn = app.querySelector(".theme-btn");
    btn.addEventListener("click", function () {
      var next = effectiveTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      if (!isPreview) { try { localStorage.setItem(THEME_KEY, next); } catch (e) {} }
      btn.innerHTML = themeIcon();
    });
    Array.prototype.forEach.call(app.querySelectorAll("details.note-fold"), function (d) {
      d.addEventListener("toggle", function () { if (d.open) loadNotes(d); });
    });
    Array.prototype.forEach.call(app.querySelectorAll("details.course"), function (d) {
      if (!d.querySelector(".inline-slot")) return;
      d.addEventListener("toggle", function () {
        if (d.open) Array.prototype.forEach.call(d.querySelectorAll(".inline-slot"), loadNotes);
      });
    });
    Array.prototype.forEach.call(app.querySelectorAll(".note-close"), function (b) {
      b.addEventListener("click", function () {
        var d = b.closest("details.note-fold"), sum = d.querySelector("summary");
        d.open = false;
        var top = sum.getBoundingClientRect().top;               // bring the closed note's title back into view
        if (top < 70) window.scrollBy({ top: top - 80, behavior: reduced ? "auto" : "smooth" });
        sum.focus({ preventScroll: true });
      });
    });
    Array.prototype.forEach.call(app.querySelectorAll("[data-fc]"), flashcards);
    document.documentElement.classList.remove("xl-lock");
    Array.prototype.forEach.call(app.querySelectorAll("[data-xl]"), sheet);
    Array.prototype.forEach.call(app.querySelectorAll("[data-ic]"), iching);
    var clk = app.querySelector(".clk");
    if (clk) startClock(clk);
    Array.prototype.forEach.call(app.querySelectorAll(".reveal-btn"), function (b) {
      b.addEventListener("click", function () {
        var ans = b.nextElementSibling, open = ans.hidden;
        ans.hidden = !open;
        b.setAttribute("aria-expanded", String(open));
        b.textContent = open ? "Hide answer" : "Show answer";
      });
    });
  }

  window.addEventListener("hashchange", function () { render(lastSite); window.scrollTo(0, 0); });
  render(window.SITE);

  /* Live preview support for editor.html */
  if (isPreview) {
    window.addEventListener("message", function (e) {
      if (e.source !== window.parent || !e.data) return;
      if (e.data.type === "site-preview") render(e.data.site);
      if (e.data.type === "site-scroll") {
        var id = e.data.id, site = lastSite || {};
        var key = id === "custom" ? "custom" : id;
        var pg = pagesOf(site).filter(function (x) { return x.keys.indexOf(key) > -1; })[0];
        if (pg && pg.slug !== currentSlug()) { history.replaceState(null, "", "#/" + pg.slug); render(site); }
        var target = id === "custom" ? document.querySelector("[data-custom]") : document.getElementById(id);
        if (id === "top" || !target) window.scrollTo({ top: 0, behavior: "smooth" });
        else target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
    window.parent.postMessage({ type: "site-ready" }, "*");
  }
})();
