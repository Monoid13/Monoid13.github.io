// All the content of your site lives in this file.
// Easiest way to edit: open editor.html (visual editor with live preview).
// You can also edit by hand — keep everything after "window.SITE =" valid JSON.
window.SITE = {
  "settings": {
    "siteTitle": "Joe Wu",
    "description": "Joe (Junhan) Wu — Mathematics student at King's College, Cambridge, interested in probability, game theory and quantitative trading.",
    "accentColor": "#c9a227",
    "theme": "dark",
    "footerText": "© 2026 Joe Wu. Hosted by GitHub Pages."
  },
  "profile": {
    "name": "Joe Wu",
    "headline": "Mathematics student at King's College, University of Cambridge",
    "tagline": "Interested in probability, game theory and quantitative trading.",
    "location": "Cambridge, UK",
    "avatar": "",
    "banner": "",
    "email": "jw2585@cam.ac.uk",
    "cvUrl": "assets/Joe_Wu_CV.pdf?v=10"
  },
  "links": [
    {
      "label": "GitHub",
      "url": "https://github.com/Monoid13",
      "icon": "auto"
    },
    {
      "label": "Email",
      "url": "mailto:jw2585@cam.ac.uk",
      "icon": "auto"
    }
  ],
  "pages": [
    {
      "title": "About",
      "intro": "",
      "sections": "about, news"
    },
    {
      "title": "IA",
      "intro": "",
      "sections": "tripos"
    }
  ],
  "sectionOrder": [
    "highlights",
    "tripos",
    "about",
    "experience",
    "projects",
    "custom",
    "education",
    "skills",
    "news",
    "puzzles",
    "publications",
    "contact"
  ],
  "highlights": {
    "show": false,
    "title": "Highlights",
    "items": [
      {
        "value": "7th / 62",
        "label": "Teams in Optiver's Cambridge vs Oxford Trading Academy"
      },
      {
        "value": "1st / 30",
        "label": "Blotto tournament at a Wintermute workshop"
      },
      {
        "value": "Grade 1",
        "label": "STEP 2 and STEP 3"
      },
      {
        "value": "A*A*A*",
        "label": "Maths, Further Maths and Physics A-levels"
      }
    ]
  },
  "about": {
    "show": true,
    "title": "About",
    "text": "Hi! I'm Joe (Junhan) Wu, a first-year Mathematics student at King's College, University of Cambridge. I'm interested in probability, game theory and quantitative trading.\n\nThis term I took part in Optiver's Cambridge vs Oxford Trading Academy, where my team finished 7th of 62, and I won a Blotto tournament at a Wintermute industry workshop.",
    "more": "Away from maths, I play poker with the Cambridge Poker Society and table tennis for King's, and I enjoy cycling and running. I also play the violin, and have ABRSM Grade 8."
  },
  "tripos": {
    "show": true,
    "title": "Tripos Resources",
    "intro": "Notes and proofs from the Cambridge Mathematical Tripos. Click a course to open it.",
    "parts": [
      {
        "name": "Mindmaps",
        "key": "mindmaps",
        "courses": "Groups, Numbers and Sets, Vectors and Matrices, Differential Equations"
      },
      {
        "name": "Part IA",
        "courses": "Groups, Numbers and Sets, Vectors and Matrices, Differential Equations, Analysis I, Probability, Vector Calculus, Dynamics and Relativity"
      }
    ],
    "notes": [
      {
        "course": "Groups",
        "part": "mindmaps",
        "title": "Groups Mindmap",
        "file": "notes/Groups_ mindmap with proofs.html?v=29",
        "standalone": true
      },
      {
        "course": "Numbers and Sets",
        "title": "Countable and uncountable sets",
        "file": "notes/countability.html"
      },
      {
        "course": "Numbers and Sets",
        "part": "mindmaps",
        "title": "Numbers and Sets Mindmap",
        "file": "notes/Numbers and Sets_ mindmap with proofs.html?v=29",
        "standalone": true
      },
      {
        "course": "Groups",
        "title": "Orbits are disjoint",
        "file": "notes/orbits-disjoint.html"
      },
      {
        "course": "Groups",
        "title": "Burnside's lemma",
        "file": "notes/burnside.html"
      },
      {
        "course": "Vectors and Matrices",
        "title": "Laplace (cofactor) expansion of the determinant",
        "file": "notes/laplace-expansion.html"
      },
      {
        "course": "Vectors and Matrices",
        "part": "mindmaps",
        "title": "Vectors and Matrices Mindmap",
        "file": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29",
        "standalone": true
      },
      {
        "course": "Differential Equations",
        "part": "mindmaps",
        "title": "Differential Equations Mindmap",
        "file": "notes/Differential Equations_ mindmap with proofs.html?v=29",
        "standalone": true
      }
    ]
  },
  "news": {
    "show": true,
    "title": "News",
    "collapse": "Click to see the news",
    "items": [
      {
        "date": "Nov 2026",
        "text": "Completed the Optiver & University of Cambridge Trading Academy, finishing **7th of 62** teams in the Cambridge cohort and developing a functional options market-making algorithm on Optibook.",
        "image": "assets/img/optiver-certificate.jpg",
        "imageAlt": "Optiver Certificate of Achievement awarded to Joe Wu for completing the Optiver & University of Cambridge Trading Academy"
      },
      {
        "date": "Nov 2026",
        "text": "Came **5th** in the Susquehanna (SIG) Brainteaser Battle."
      },
      {
        "date": "Nov 2026",
        "text": "Ranked **1st of 30** in a Blotto tournament at a Wintermute industry workshop."
      },
      {
        "date": "Oct 2026",
        "text": "Started Mathematics at King's College, University of Cambridge."
      }
    ]
  },
  "experience": {
    "show": true,
    "title": "Programmes and work",
    "items": [
      {
        "role": "Cambridge vs Oxford Trading Academy",
        "organization": "Optiver",
        "url": "",
        "location": "Cambridge",
        "start": "Oct 2026",
        "end": "Dec 2026",
        "description": "- Finished 7th of 62 teams in the Cambridge cohort of an 8-week programme trading options, ETFs and futures.\n- Priced options with the Black–Scholes model and built an algorithmic trading bot in Python.\n- Trained a neural network on historical price trends; dropped it from the live bot as its latency was too high."
      },
      {
        "role": "Industry Workshop",
        "organization": "Wintermute",
        "url": "",
        "location": "",
        "start": "Nov 2026",
        "end": "",
        "description": "Ranked 1st of 30 participants in a Blotto tournament, a game-theory contest in allocating limited resources and sizing bets against opponents."
      },
      {
        "role": "Summer Work Experience, System Administration",
        "organization": "Orfium",
        "url": "",
        "location": "",
        "start": "Aug 2024",
        "end": "",
        "description": "Helped replace server hardware and observed system administrators' daily security checks."
      },
      {
        "role": "Summer Work Experience",
        "organization": "Santander",
        "url": "",
        "location": "",
        "start": "Jul 2024",
        "end": "",
        "description": "Observed the quantitative methodology and risk teams, learning how a bank is structured and measures risk."
      }
    ]
  },
  "education": {
    "show": true,
    "title": "Education",
    "items": [
      {
        "degree": "Mathematics (Mathematical Tripos), Part IA",
        "institution": "King's College, University of Cambridge",
        "url": "",
        "location": "Cambridge, UK",
        "start": "Oct 2026",
        "end": "Present",
        "description": ""
      },
      {
        "degree": "A-levels",
        "institution": "Queen Elizabeth's School",
        "url": "",
        "location": "",
        "start": "2019",
        "end": "2026",
        "description": "- A* Mathematics, A* Further Mathematics, A* Physics\n- STEP: Grade 1 in STEP 2 and STEP 3"
      }
    ]
  },
  "projects": {
    "show": true,
    "title": "Projects",
    "items": [
      {
        "name": "Optibook Trading Bot",
        "description": "Python bot for Optiver's Optibook exchange, now at version 21. It runs several strategies on one connection: market making on stocks and second listings, queue-priority joining on the ETF and futures, taking stale quotes, and timing orders ahead of predictable sweeps. Fair value is inferred from the informed bots' quotes, and each sweep's edge is chosen by a multi-armed bandit scored on 5-second markouts.\n\nEvery order passes one guard that blocks self-trades and keeps positions, resting orders and unconfirmed fills inside the exchange limits and a shared net-delta budget per family. That budget avoids the exchange's forced close-outs. An account-wide drawdown limit, startup and round-end order checks, and per-strategy fill logs make each run measurable.",
        "url": "",
        "repo": "",
        "image": "",
        "tags": "Python, Market making, Options, Risk management, Bandits",
        "chart": "Stale-quote taking:6185, Stock market making:3731, ETF and futures joining:2864, Dual-listing arbitrage:595, Sweep timing:360, Derivatives taking:98, Informed-flow follower (now off):-2705",
        "chartLabel": "PnL per hour by strategy, best live run (11 min, +11.1k/hour in total)"
      },
      {
        "name": "OpenWeather API Client",
        "description": "A Python client for the OpenWeather API that tracks recent weather data.",
        "url": "",
        "repo": "",
        "image": "",
        "tags": "Python, APIs",
        "chart": "",
        "chartLabel": ""
      }
    ]
  },
  "publications": {
    "show": false,
    "title": "Publications",
    "items": []
  },
  "skills": {
    "show": true,
    "title": "Skills",
    "groups": [
      {
        "name": "Programming",
        "list": "Python, NumPy, pandas, PyTorch, C++"
      },
      {
        "name": "Mathematics",
        "list": "Probability, Combinatorics, Statistics, Markov Chains, Game Theory, Algorithms and Data Structures"
      },
      {
        "name": "Languages",
        "list": "English (native), Mandarin (native), German (A2)"
      },
      {
        "name": "Music",
        "list": "Violin (ABRSM Grade 8)"
      }
    ]
  },
  "customSections": [
    {
      "show": true,
      "title": "Competitions",
      "text": "- **British Mathematical Olympiad Round 1 (BMO1)** — Distinction in 2024 (38/60, top 10.4%)\n- **UKMT Maclaurin Olympiad** — Bronze Medal, 2023\n- **UKMT Hamilton Olympiad** — Bronze Medal, 2022\n- **Wintermute Blotto tournament** — 1st of 30, 2026"
    }
  ],
  "flashcards": {
    "show": true,
    "title": "Flashcards",
    "intro": "Useful theorems and definitions from every Part IA course with a mindmap. Click a card to see the statement, pick a deck with the course buttons, and follow the link to the proof.",
    "items": [
      {
        "course": "Groups",
        "front": "Group axioms",
        "back": "A group is a set \\(G\\) with an associative operation, an identity \\(e\\) and inverses. The identity and each inverse are unique, and \\((ab)^{-1}=b^{-1}a^{-1}\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#axioms"
      },
      {
        "course": "Groups",
        "front": "Symmetric group",
        "back": "\\(\\operatorname{Sym}(X)\\) is the group of bijections \\(X\\to X\\) under composition. \\(|S_n|=n!\\), and \\(S_n\\) is non-abelian for \\(n\\ge3\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#sym"
      },
      {
        "course": "Groups",
        "front": "Subgroup test",
        "back": "A non-empty subset \\(H\\subseteq G\\) is a subgroup if and only if \\(ab^{-1}\\in H\\) for all \\(a,b\\in H\\). Intersections of subgroups are subgroups.",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#subgp"
      },
      {
        "course": "Groups",
        "front": "Subgroups of \\(\\mathbb Z\\)",
        "back": "Every subgroup of \\((\\mathbb Z,+)\\) is \\(n\\mathbb Z\\) for some \\(n\\ge0\\): take \\(n\\) to be its least positive element and use the division algorithm.",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#subgp"
      },
      {
        "course": "Groups",
        "front": "Three point lemma",
        "back": "\\(\\operatorname{Isom}(\\mathbb R^2)\\le\\operatorname{Sym}(\\mathbb R^2)\\), and an isometry of the plane that fixes three non-collinear points is the identity.",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#isometry"
      },
      {
        "course": "Groups",
        "front": "Dihedral group \\(D_{2n}\\)",
        "back": "The symmetries of a regular \\(n\\)-gon: \\(D_{2n}=\\{e,r,\\dots,r^{n-1},s,rs,\\dots,r^{n-1}s\\}\\), where \\(r^n=s^2=e\\) and \\(sr=r^{-1}s\\). So \\(|D_{2n}|=2n\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#dihedral"
      },
      {
        "course": "Groups",
        "front": "Homomorphisms",
        "back": "If \\(\\varphi:G\\to H\\) is a homomorphism, then \\(\\varphi(e)=e\\), \\(\\varphi(g^{-1})=\\varphi(g)^{-1}\\), \\(\\ker\\varphi\\le G\\) and \\(\\operatorname{im}\\varphi\\le H\\). \\(\\varphi\\) is injective if and only if \\(\\ker\\varphi=\\{e\\}\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#hom"
      },
      {
        "course": "Groups",
        "front": "Isomorphism invariants",
        "back": "Isomorphic groups have the same order and the same number of elements of each order, and one is abelian if and only if the other is. \\(\\cong\\) is an equivalence relation.",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#iso"
      },
      {
        "course": "Groups",
        "front": "Classification of cyclic groups",
        "back": "Every cyclic group is isomorphic to \\(C_n\\) for some \\(n\\), or to \\(\\mathbb Z\\). Every subgroup of a cyclic group is cyclic.",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#cyclic"
      },
      {
        "course": "Groups",
        "front": "Order of an element",
        "back": "\\(o(g)\\) is the least \\(n\\ge1\\) with \\(g^n=e\\), and \\(o(g)=|\\langle g\\rangle|\\). If \\(g^m=e\\) then \\(o(g)\\mid m\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#cyclic"
      },
      {
        "course": "Groups",
        "front": "Recognising \\(D_{2n}\\)",
        "back": "If \\(G=\\langle a,b\\rangle\\) with \\(a^n=e\\), \\(b^2=e\\), \\(ba=a^{-1}b\\) and \\(|G|=2n\\), then \\(G\\cong D_{2n}\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#dihpres"
      },
      {
        "course": "Groups",
        "front": "Cosets",
        "back": "The left cosets \\(gH\\) partition \\(G\\), each has \\(|H|\\) elements, and \\(gH=kH\\) if and only if \\(k^{-1}g\\in H\\). The index \\(|G:H|\\) is the number of cosets.",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#cosets"
      },
      {
        "course": "Groups",
        "front": "Lagrange’s Theorem",
        "back": "If \\(H\\le G\\) and \\(G\\) is finite, then \\(|H|\\) divides \\(|G|\\); in fact \\(|G|=|H|\\,|G:H|\\). Hence the order of every element divides \\(|G|\\), and a group of prime order is cyclic.",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#lagrange"
      },
      {
        "course": "Groups",
        "front": "Fermat–Euler from Lagrange",
        "back": "\\(\\mathbb Z_n^\\times=\\{x:\\operatorname{hcf}(x,n)=1\\}\\) is a group of order \\(\\varphi(n)\\) under multiplication, so Lagrange gives \\(x^{\\varphi(n)}\\equiv1\\pmod n\\) when \\(\\operatorname{hcf}(x,n)=1\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#eulerfermat"
      },
      {
        "course": "Groups",
        "front": "Cayley’s Theorem",
        "back": "Every group \\(G\\) is isomorphic to a subgroup of \\(\\operatorname{Sym}(G)\\). In particular a group of order \\(n\\) embeds in \\(S_n\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#action"
      },
      {
        "course": "Groups",
        "front": "Group actions",
        "back": "An action of \\(G\\) on \\(X\\) satisfies \\(ex=x\\) and \\((gh)x=g(hx)\\). Actions of \\(G\\) on \\(X\\) correspond exactly to homomorphisms \\(G\\to\\operatorname{Sym}(X)\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#action"
      },
      {
        "course": "Groups",
        "front": "Orbit–Stabiliser Theorem",
        "back": "If a finite group \\(G\\) acts on \\(X\\), then for each \\(x\\in X\\), \\(|G|=|\\operatorname{orb}(x)|\\,|\\operatorname{stab}(x)|\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#orbstab"
      },
      {
        "course": "Groups",
        "front": "Orbits and stabilisers",
        "back": "The orbits of an action partition \\(X\\), each stabiliser \\(\\operatorname{Stab}(x)\\) is a subgroup, and \\(g\\operatorname{Stab}(x)\\mapsto gx\\) is a bijection from the cosets to the orbit \\(Gx\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#orbstab"
      },
      {
        "course": "Groups",
        "front": "Cauchy’s Theorem",
        "back": "If \\(G\\) is finite and a prime \\(p\\) divides \\(|G|\\), then \\(G\\) has an element of order \\(p\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#cauchy"
      },
      {
        "course": "Groups",
        "front": "Class equation",
        "back": "The conjugacy classes partition \\(G\\), and \\(|\\operatorname{ccl}(g)|=|G:C_G(g)|\\), so each class size divides \\(|G|\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#conj"
      },
      {
        "course": "Groups",
        "front": "Centre",
        "back": "\\(Z(G)=\\{z\\in G: zg=gz\\text{ for all }g\\}\\) is a normal subgroup of \\(G\\), and \\(\\operatorname{ccl}(g)=\\{g\\}\\) if and only if \\(g\\in Z(G)\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#conj"
      },
      {
        "course": "Groups",
        "front": "Möbius group",
        "back": "The maps \\(z\\mapsto\\frac{az+b}{cz+d}\\) with \\(ad-bc\\neq0\\) form a group under composition, and \\(\\mathrm{GL}_2(\\mathbb C)\\to\\mathcal M\\) is a surjective homomorphism with kernel the non-zero scalar matrices.",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#mobius"
      },
      {
        "course": "Groups",
        "front": "Möbius maps: triple transitivity",
        "back": "Given distinct \\(z_1,z_2,z_3\\) and distinct \\(w_1,w_2,w_3\\) in \\(\\mathbb C_\\infty\\), there is a unique Möbius map with \\(f(z_i)=w_i\\). A non-identity Möbius map has 1 or 2 fixed points.",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#fixed"
      },
      {
        "course": "Groups",
        "front": "Cross ratio",
        "back": "\\([z_1,z_2,z_3,z_4]=\\dfrac{(z_4-z_1)(z_2-z_3)}{(z_4-z_3)(z_2-z_1)}\\) is unchanged by every Möbius map.",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#fixed"
      },
      {
        "course": "Groups",
        "front": "Generators of the Möbius group",
        "back": "Every Möbius map is a composite of dilations \\(z\\mapsto az\\), translations \\(z\\mapsto z+b\\) and the inversion \\(z\\mapsto1/z\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#mobgen"
      },
      {
        "course": "Groups",
        "front": "Möbius maps preserve circles",
        "back": "A Möbius map sends circles and lines in \\(\\mathbb C_\\infty\\) to circles and lines, and preserves cross-ratios.",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#circles"
      },
      {
        "course": "Groups",
        "front": "Concyclic points",
        "back": "Four distinct points of \\(\\mathbb C_\\infty\\) lie on a common circle or line if and only if their cross ratio is real.",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#circles"
      },
      {
        "course": "Groups",
        "front": "Direct Product Theorem",
        "back": "If \\(H,K\\le G\\) with \\(H\\cap K=\\{e\\}\\), \\(hk=kh\\) for all \\(h\\in H,\\,k\\in K\\), and \\(G=HK\\), then \\(G\\cong H\\times K\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#dprod"
      },
      {
        "course": "Groups",
        "front": "\\(C_m\\times C_n\\)",
        "back": "\\(C_m\\times C_n\\cong C_{mn}\\) if and only if \\(\\operatorname{hcf}(m,n)=1\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#order4"
      },
      {
        "course": "Groups",
        "front": "Groups of order \\(p\\) and \\(4\\)",
        "back": "A group of prime order \\(p\\) is \\(C_p\\). A group of order \\(4\\) is \\(C_4\\) or the Klein four-group \\(C_2\\times C_2\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#order4"
      },
      {
        "course": "Groups",
        "front": "Groups of order \\(6\\)",
        "back": "Every group of order \\(6\\) is \\(C_6\\) or \\(D_6\\cong S_3\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#order6"
      },
      {
        "course": "Groups",
        "front": "Groups of order \\(8\\)",
        "back": "There are five: \\(C_8\\), \\(C_4\\times C_2\\), \\(C_2\\times C_2\\times C_2\\), \\(D_8\\), and the quaternion group \\(Q_8=\\{\\pm1,\\pm i,\\pm j,\\pm k\\}\\) with \\(i^2=j^2=k^2=ijk=-1\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#order8"
      },
      {
        "course": "Groups",
        "front": "Normal subgroups",
        "back": "\\(H\\trianglelefteq G\\) if \\(ghg^{-1}\\in H\\) for all \\(g\\in G\\), \\(h\\in H\\); equivalently \\(gH=Hg\\) for all \\(g\\). Kernels, subgroups of index \\(2\\), and all subgroups of abelian groups are normal.",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#normal"
      },
      {
        "course": "Groups",
        "front": "Quotient groups",
        "back": "If \\(H\\trianglelefteq G\\) then the cosets form a group \\(G/H\\) with \\((g_1H)(g_2H)=g_1g_2H\\), of order \\(|G|/|H|\\). E.g. \\(\\mathbb Z/n\\mathbb Z\\cong C_n\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#quotient"
      },
      {
        "course": "Groups",
        "front": "First Isomorphism Theorem",
        "back": "If \\(\\phi:G\\to H\\) is a homomorphism, then \\(\\ker\\phi\\trianglelefteq G\\) and \\(G/\\ker\\phi\\cong\\operatorname{im}\\phi\\), via \\(g\\ker\\phi\\mapsto\\phi(g)\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#iso1"
      },
      {
        "course": "Groups",
        "front": "Disjoint cycle decomposition",
        "back": "Every \\(\\sigma\\in S_n\\) is a product of disjoint cycles, unique up to order and rotating each cycle. The order of \\(\\sigma\\) is the lcm of its cycle lengths.",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#cycles"
      },
      {
        "course": "Groups",
        "front": "Sign homomorphism",
        "back": "Every permutation is a product of transpositions, and the parity of their number is well defined. \\(\\operatorname{sgn}:S_n\\to\\{\\pm1\\}\\) is a homomorphism, with kernel \\(A_n\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#sign"
      },
      {
        "course": "Groups",
        "front": "Sign of a cycle",
        "back": "A \\(k\\)-cycle is a product of \\(k-1\\) transpositions, so its sign is \\((-1)^{k-1}\\). \\(A_n\\) has index \\(2\\) in \\(S_n\\) for \\(n\\ge2\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#sign"
      },
      {
        "course": "Groups",
        "front": "Conjugacy in \\(S_n\\)",
        "back": "Two permutations in \\(S_n\\) are conjugate if and only if they have the same cycle type.",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#conjSn"
      },
      {
        "course": "Groups",
        "front": "Conjugacy in \\(A_n\\)",
        "back": "For \\(\\gamma\\in A_n\\): if some odd permutation commutes with \\(\\gamma\\), its \\(A_n\\)-class equals its \\(S_n\\)-class; otherwise the \\(S_n\\)-class splits into two \\(A_n\\)-classes of equal size.",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#conjAn"
      },
      {
        "course": "Groups",
        "front": "\\(A_5\\) is simple",
        "back": "The only normal subgroups of \\(A_5\\) are \\(\\{e\\}\\) and \\(A_5\\). The class sizes are \\(1,15,20,12,12\\), and no union containing \\(\\{e\\}\\) has size dividing 60 except \\(1\\) and \\(60\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#a5"
      },
      {
        "course": "Groups",
        "front": "\\(GL_n\\) and \\(SL_n\\)",
        "back": "\\(\\det:GL_n(\\mathbb R)\\to\\mathbb R^\\times\\) is a surjective homomorphism with kernel \\(SL_n(\\mathbb R)\\), so \\(SL_n\\trianglelefteq GL_n\\) and \\(GL_n/SL_n\\cong\\mathbb R^\\times\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#gl"
      },
      {
        "course": "Groups",
        "front": "Orthogonal group",
        "back": "\\(O(n)=\\{A: A^{\\mathsf T}A=I\\}\\): the matrices that preserve lengths and dot products. Every \\(A\\in O(n)\\) has \\(\\det A=\\pm1\\), and \\(SO(n)=\\ker\\det\\) has index \\(2\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#glsl"
      },
      {
        "course": "Groups",
        "front": "Reflections generate \\(\\mathrm O(n)\\)",
        "back": "Every element of \\(\\mathrm O(n)\\) is a product of at most \\(n\\) reflections.",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#refl"
      },
      {
        "course": "Groups",
        "front": "\\(\\mathrm{SO}(3)\\)",
        "back": "Every element of \\(\\mathrm{SO}(3)\\) is a rotation about some axis. Every element of \\(\\mathrm O(2)\\) is a rotation or a reflection.",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#rot"
      },
      {
        "course": "Groups",
        "front": "Symmetries of the tetrahedron",
        "back": "The full symmetry group is \\(S_4\\) (order \\(24\\)) and the rotation group is \\(A_4\\) (order \\(12\\)).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#tetra"
      },
      {
        "course": "Groups",
        "front": "Symmetries of the cube",
        "back": "Orbit–stabiliser gives \\(48\\) symmetries (\\(6\\) faces, stabiliser \\(D_8\\)). The rotation group is \\(S_4\\) and the full group is \\(S_4\\times C_2\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#cube"
      },
      {
        "course": "Groups",
        "front": "Symmetries of the dodecahedron",
        "back": "There are \\(120\\) symmetries. The rotation group is \\(A_5\\) and the full group is \\(A_5\\times C_2\\).",
        "link": "notes/Groups_ mindmap with proofs.html?v=29#dodec"
      },
      {
        "course": "Numbers and Sets",
        "front": "Common errors in proofs",
        "back": "A proof is a gap-free chain of true statements. Classic errors: proving the converse \\(B\\Rightarrow A\\) instead of \\(A\\Rightarrow B\\), and using an assumption that has not been justified.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#proofs"
      },
      {
        "course": "Numbers and Sets",
        "front": "Proof by contradiction",
        "back": "To prove \\(A\\Rightarrow B\\), assume \\(A\\) and \\(\\neg B\\) and derive a contradiction. A single counterexample disproves \\(\\forall x\\,P(x)\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#contra"
      },
      {
        "course": "Numbers and Sets",
        "front": "Negating statements",
        "back": "\\(A\\Rightarrow B\\equiv\\neg B\\Rightarrow\\neg A\\) (contrapositive). \\(\\neg(A\\Rightarrow B)\\equiv A\\land\\neg B\\). \\(\\neg\\forall x\\,P(x)\\equiv\\exists x\\,\\neg P(x)\\) and \\(\\neg\\exists x\\,P(x)\\equiv\\forall x\\,\\neg P(x)\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#logic"
      },
      {
        "course": "Numbers and Sets",
        "front": "Algebraic and transcendental",
        "back": "A real number is algebraic if it is a root of a non-zero polynomial with integer coefficients, and transcendental otherwise.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#numsys"
      },
      {
        "course": "Numbers and Sets",
        "front": "De Morgan’s laws for sets",
        "back": "\\(A\\setminus(B\\cup C)=(A\\setminus B)\\cap(A\\setminus C)\\) and \\(A\\setminus(B\\cap C)=(A\\setminus B)\\cup(A\\setminus C)\\). Also \\(\\cup\\) and \\(\\cap\\) each distribute over the other.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#setops"
      },
      {
        "course": "Numbers and Sets",
        "front": "Russell’s paradox",
        "back": "\\(\\{x: x\\notin x\\}\\) is not a set: if it were a set \\(R\\), then \\(R\\in R\\iff R\\notin R\\). Only \\(\\{x\\in A: P(x)\\}\\) is guaranteed to be a set.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#russell"
      },
      {
        "course": "Numbers and Sets",
        "front": "Images and preimages",
        "back": "Preimages preserve unions, intersections and complements. Images preserve unions, but only \\(f(A\\cap B)\\subseteq f(A)\\cap f(B)\\) in general.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#func"
      },
      {
        "course": "Numbers and Sets",
        "front": "Injective, surjective, bijective",
        "back": "Injective: \\(f(a)=f(a')\\Rightarrow a=a'\\). Surjective: every \\(b\\in B\\) is some \\(f(a)\\). Bijective: both. If \\(|A|=|B|\\) is finite, \\(f:A\\to B\\) is injective iff surjective.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#fprop"
      },
      {
        "course": "Numbers and Sets",
        "front": "Indicator functions",
        "back": "\\(i_{A\\cap B}=i_Ai_B\\), \\(i_{X\\setminus A}=1-i_A\\) and \\(i_{A\\cup B}=i_A+i_B-i_{A\\cap B}\\). Since \\(|A|=\\sum_xi_A(x)\\), they prove inclusion–exclusion.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#indic"
      },
      {
        "course": "Numbers and Sets",
        "front": "Composition",
        "back": "Composition is associative, \\(h\\circ(g\\circ f)=(h\\circ g)\\circ f\\), but not commutative. Composites of injections are injective, and composites of surjections are surjective.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#comp"
      },
      {
        "course": "Numbers and Sets",
        "front": "Invertible \\(\\iff\\) bijective",
        "back": "\\(f:A\\to B\\) has a two-sided inverse if and only if it is a bijection. A left inverse exists iff \\(f\\) is injective (and \\(A\\neq\\emptyset\\)); a right inverse exists iff \\(f\\) is surjective.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#inv"
      },
      {
        "course": "Numbers and Sets",
        "front": "Binary operations",
        "back": "A binary operation on \\(A\\) is a map \\(A\\times A\\to A\\). It is commutative if \\(x*y=y*x\\) and associative if \\(x*(y*z)=(x*y)*z\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#binop"
      },
      {
        "course": "Numbers and Sets",
        "front": "Equivalence relations",
        "back": "A relation \\(\\sim\\) is an equivalence relation if it is reflexive (\\(x\\sim x\\)), symmetric (\\(x\\sim y\\Rightarrow y\\sim x\\)) and transitive (\\(x\\sim y\\), \\(y\\sim z\\Rightarrow x\\sim z\\)).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#rel"
      },
      {
        "course": "Numbers and Sets",
        "front": "Equivalence classes",
        "back": "The classes \\([x]=\\{y: y\\sim x\\}\\) of an equivalence relation partition the set, and every partition comes from an equivalence relation.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#eqclass"
      },
      {
        "course": "Numbers and Sets",
        "front": "Quotient sets",
        "back": "For an equivalence relation \\(R\\) on \\(X\\), \\(X/R=\\{[x]: x\\in X\\}\\), and the quotient map \\(q:X\\to X/R\\), \\(x\\mapsto[x]\\), is surjective.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#quot"
      },
      {
        "course": "Numbers and Sets",
        "front": "Peano axioms",
        "back": "\\(\\mathbb N\\) has an element \\(1\\) and a successor map \\(S\\) such that \\(1\\) is not a successor, \\(S\\) is injective, and any subset containing \\(1\\) and closed under \\(S\\) is all of \\(\\mathbb N\\) (induction).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#peano"
      },
      {
        "course": "Numbers and Sets",
        "front": "Strong induction and well-ordering",
        "back": "If \\(P(1)\\) holds and \\(P(1),\\dots,P(n)\\Rightarrow P(n+1)\\), then \\(P(n)\\) holds for all \\(n\\). Equivalently, every non-empty subset of \\(\\mathbb N\\) has a least element.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#induct"
      },
      {
        "course": "Numbers and Sets",
        "front": "Number of subsets",
        "back": "A set with \\(n\\) elements has \\(2^n\\) subsets, so \\(|\\mathcal P(A)|=2^{|A|}\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#powerset"
      },
      {
        "course": "Numbers and Sets",
        "front": "Binomial coefficients",
        "back": "\\(\\binom nk\\) counts \\(k\\)-element subsets of an \\(n\\)-set. \\(\\binom nk=\\binom n{n-k}\\), \\(\\binom nk=\\binom{n-1}{k-1}+\\binom{n-1}k\\) (Pascal), and \\(\\sum_k\\binom nk=2^n\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#binom"
      },
      {
        "course": "Numbers and Sets",
        "front": "Binomial Theorem",
        "back": "\\((a+b)^n=\\sum_{k=0}^n\\binom nk a^kb^{n-k}\\), where \\(\\binom nk=\\frac{n!}{k!\\,(n-k)!}\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#binthm"
      },
      {
        "course": "Numbers and Sets",
        "front": "Inclusion–Exclusion",
        "back": "\\(\\big|\\bigcup_{i=1}^nA_i\\big|=\\sum_i|A_i|-\\sum_{i<j}|A_i\\cap A_j|+\\cdots+(-1)^{n+1}|A_1\\cap\\cdots\\cap A_n|\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#incl"
      },
      {
        "course": "Numbers and Sets",
        "front": "Existence of prime factorisation",
        "back": "Every \\(n\\ge2\\) is a product of primes. Strong induction: if \\(n\\) is not prime, \\(n=ab\\) with \\(1<a,b<n\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#div"
      },
      {
        "course": "Numbers and Sets",
        "front": "Infinitely many primes",
        "back": "Euclid: if \\(p_1,\\dots,p_k\\) were all the primes, no \\(p_i\\) would divide \\(p_1p_2\\cdots p_k+1\\), yet it has a prime factor.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#infprimes"
      },
      {
        "course": "Numbers and Sets",
        "front": "Division algorithm",
        "back": "For \\(n,k\\in\\mathbb N\\) there are unique \\(q,r\\) with \\(n=qk+r\\) and \\(0\\le r<k\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#divalg"
      },
      {
        "course": "Numbers and Sets",
        "front": "Euclid’s algorithm",
        "back": "\\(\\operatorname{hcf}(a,b)=\\operatorname{hcf}(b,r)\\) where \\(a=qb+r\\). Repeating, the last non-zero remainder is \\(\\operatorname{hcf}(a,b)\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#euclid"
      },
      {
        "course": "Numbers and Sets",
        "front": "Bézout’s identity",
        "back": "For \\(a,b\\in\\mathbb Z\\), not both 0, there are \\(x,y\\in\\mathbb Z\\) with \\(ax+by=\\operatorname{hcf}(a,b)\\). Euclid’s algorithm finds them.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#bezout"
      },
      {
        "course": "Numbers and Sets",
        "front": "Linear Diophantine equations",
        "back": "\\(ax+by=c\\) has integer solutions if and only if \\(\\operatorname{hcf}(a,b)\\mid c\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#bezout"
      },
      {
        "course": "Numbers and Sets",
        "front": "Fundamental Theorem of Arithmetic",
        "back": "Every integer \\(n>1\\) is a product of primes, uniquely up to order. Key step (Euclid’s Lemma): if \\(p\\) is prime and \\(p\\mid ab\\), then \\(p\\mid a\\) or \\(p\\mid b\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#fta"
      },
      {
        "course": "Numbers and Sets",
        "front": "hcf and lcm from factorisations",
        "back": "Write \\(x=\\prod p_i^{a_i}\\) and \\(y=\\prod p_i^{b_i}\\). Then \\(\\operatorname{hcf}(x,y)=\\prod p_i^{\\min(a_i,b_i)}\\), \\(\\operatorname{lcm}(x,y)=\\prod p_i^{\\max(a_i,b_i)}\\), and \\(\\operatorname{hcf}\\cdot\\operatorname{lcm}=xy\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#ftaapp"
      },
      {
        "course": "Numbers and Sets",
        "front": "Congruences",
        "back": "\\(x\\equiv y\\pmod n\\) iff \\(n\\mid x-y\\). This is an equivalence relation, and if \\(a\\equiv b\\), \\(c\\equiv d\\) then \\(a+c\\equiv b+d\\) and \\(ac\\equiv bd\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#congr"
      },
      {
        "course": "Numbers and Sets",
        "front": "Units mod \\(n\\)",
        "back": "\\(a\\) has an inverse mod \\(n\\) if and only if \\(\\operatorname{hcf}(a,n)=1\\), and the inverse is unique mod \\(n\\). Mod a prime, every non-zero residue is a unit.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#units"
      },
      {
        "course": "Numbers and Sets",
        "front": "Linear congruences",
        "back": "With \\(d=\\operatorname{hcf}(a,n)\\), \\(ax\\equiv b\\pmod n\\) is solvable iff \\(d\\mid b\\). It then has \\(d\\) solutions mod \\(n\\), from \\(\\frac ad x\\equiv\\frac bd\\pmod{\\frac nd}\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#lincong"
      },
      {
        "course": "Numbers and Sets",
        "front": "Chinese Remainder Theorem",
        "back": "If \\(\\operatorname{hcf}(m,n)=1\\), then for any \\(a,b\\) there is an \\(x\\) with \\(x\\equiv a\\pmod m\\) and \\(x\\equiv b\\pmod n\\), unique modulo \\(mn\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#crt"
      },
      {
        "course": "Numbers and Sets",
        "front": "Euler’s totient",
        "back": "\\(\\varphi\\) is multiplicative: \\(\\varphi(mn)=\\varphi(m)\\varphi(n)\\) when \\(\\operatorname{hcf}(m,n)=1\\). Hence \\(\\varphi(n)=n\\prod_{p\\mid n}\\big(1-\\tfrac1p\\big)\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#totient"
      },
      {
        "course": "Numbers and Sets",
        "front": "Fermat’s Little Theorem",
        "back": "If \\(p\\) is prime and \\(p\\nmid a\\), then \\(a^{p-1}\\equiv1\\pmod p\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#flt"
      },
      {
        "course": "Numbers and Sets",
        "front": "Fermat–Euler Theorem",
        "back": "If \\(\\operatorname{hcf}(a,n)=1\\), then \\(a^{\\varphi(n)}\\equiv1\\pmod n\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#fe"
      },
      {
        "course": "Numbers and Sets",
        "front": "Wilson’s Theorem",
        "back": "If \\(p\\) is prime, then \\((p-1)!\\equiv-1\\pmod p\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#wilson"
      },
      {
        "course": "Numbers and Sets",
        "front": "Square roots of \\(1\\) mod \\(p\\)",
        "back": "If \\(p\\) is prime, then \\(x^2\\equiv1\\pmod p\\) if and only if \\(x\\equiv\\pm1\\pmod p\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#wilson"
      },
      {
        "course": "Numbers and Sets",
        "front": "When is \\(-1\\) a square mod \\(p\\)?",
        "back": "For an odd prime \\(p\\), \\(x^2\\equiv-1\\pmod p\\) has a solution if and only if \\(p\\equiv1\\pmod 4\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#sqm1"
      },
      {
        "course": "Numbers and Sets",
        "front": "RSA",
        "back": "Publish \\(n=pq\\) and \\(e\\) coprime to \\(\\varphi(n)=(p-1)(q-1)\\); send \\(M^e\\bmod n\\). With \\(ed\\equiv1\\pmod{\\varphi(n)}\\), Fermat–Euler gives \\((M^e)^d\\equiv M\\pmod n\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#rsa"
      },
      {
        "course": "Numbers and Sets",
        "front": "Constructing \\(\\mathbb Z\\) and \\(\\mathbb Q\\)",
        "back": "\\(\\mathbb Z=(\\mathbb N\\times\\mathbb N)/\\sim\\) with \\((a,b)\\sim(c,d)\\iff a+d=b+c\\). \\(\\mathbb Q=(\\mathbb Z\\times\\mathbb N)/\\sim\\) with \\((a,b)\\sim(c,d)\\iff ad=bc\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#construct"
      },
      {
        "course": "Numbers and Sets",
        "front": "Gaps in \\(\\mathbb Q\\)",
        "back": "No rational squares to \\(2\\), and \\(\\{p\\in\\mathbb Q: p^2<2\\}\\) has no least upper bound in \\(\\mathbb Q\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#gaps"
      },
      {
        "course": "Numbers and Sets",
        "front": "Least upper bound axiom",
        "back": "Every non-empty set of reals that is bounded above has a supremum. \\(s=\\sup A\\) iff \\(s\\) is an upper bound and for every \\(\\varepsilon>0\\) some \\(a\\in A\\) has \\(a>s-\\varepsilon\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#lub"
      },
      {
        "course": "Numbers and Sets",
        "front": "Axiom of Archimedes",
        "back": "\\(\\mathbb N\\) is not bounded above in \\(\\mathbb R\\). Equivalently, \\(1/n\\to0\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#arch"
      },
      {
        "course": "Numbers and Sets",
        "front": "\\(\\sqrt2\\) exists in \\(\\mathbb R\\)",
        "back": "Let \\(x=\\sup\\{t: t^2<2\\}\\). If \\(x^2<2\\) or \\(x^2>2\\), a slightly larger or smaller number contradicts this, so \\(x^2=2\\). The same works for \\(n\\)-th roots.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#sqrt2"
      },
      {
        "course": "Numbers and Sets",
        "front": "Density",
        "back": "Between any two reals \\(a<b\\) there is a rational and an irrational.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#dense"
      },
      {
        "course": "Numbers and Sets",
        "front": "Convergence of sequences",
        "back": "\\(a_n\\to\\ell\\) if for every \\(\\varepsilon>0\\) there is \\(N\\) with \\(|a_n-\\ell|<\\varepsilon\\) for all \\(n\\ge N\\). Limits are unique, and convergent sequences are bounded.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#conv"
      },
      {
        "course": "Numbers and Sets",
        "front": "Monotone Convergence Theorem",
        "back": "Every increasing sequence of reals that is bounded above converges (to its supremum). This is equivalent to the least upper bound axiom.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#mct"
      },
      {
        "course": "Numbers and Sets",
        "front": "Limits and inequalities",
        "back": "If \\(a_n\\to a\\) and \\(b_n\\to b\\), then \\(a_n+b_n\\to a+b\\), and \\(a_n\\le b_n\\) for all \\(n\\) implies \\(a\\le b\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#mct"
      },
      {
        "course": "Numbers and Sets",
        "front": "Standard series",
        "back": "\\(\\sum_{n\\ge0}r^n=\\frac1{1-r}\\) for \\(|r|<1\\) (and diverges for \\(|r|\\ge1\\)). \\(\\sum\\frac1n\\) diverges, and \\(\\sum\\frac1{n^2}\\) converges.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#series"
      },
      {
        "course": "Numbers and Sets",
        "front": "Decimals and rationals",
        "back": "A real number is rational if and only if its decimal expansion is eventually periodic. Expansions are unique except for pairs like \\(0.4999\\ldots=0.5\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#decimals"
      },
      {
        "course": "Numbers and Sets",
        "front": "\\(e\\) is irrational",
        "back": "If \\(e=p/q\\), then \\(q!\\big(e-\\sum_{n\\le q}\\frac1{n!}\\big)\\) is a positive integer, but it is less than \\(\\frac1{q+1}+\\frac1{(q+1)^2}+\\cdots=\\frac1q\\le1\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#euler"
      },
      {
        "course": "Numbers and Sets",
        "front": "Liouville’s Theorem",
        "back": "If \\(\\alpha\\) is a real algebraic number of degree \\(n\\ge2\\), there is \\(C>0\\) with \\(\\big|\\alpha-\\frac pq\\big|>\\frac C{q^n}\\) for all rationals \\(p/q\\). So \\(\\sum10^{-k!}\\) is transcendental.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#liouville"
      },
      {
        "course": "Numbers and Sets",
        "front": "\\(\\mathbb C\\) as pairs",
        "back": "\\(\\mathbb C=\\mathbb R^2\\) with \\((a,b)+(c,d)=(a+c,b+d)\\) and \\((a,b)(c,d)=(ac-bd,ad+bc)\\); then \\(i=(0,1)\\) has \\(i^2=-1\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#complex"
      },
      {
        "course": "Numbers and Sets",
        "front": "Countable sets",
        "back": "\\(X\\) is countable if it is finite or in bijection with \\(\\mathbb N\\). \\(\\mathbb N\\), \\(\\mathbb Z\\) and every subset of a countable set are countable.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#countable"
      },
      {
        "course": "Numbers and Sets",
        "front": "Equivalent forms of countability",
        "back": "These are equivalent: \\(X\\) is countable; there is an injection \\(X\\to\\mathbb N\\); \\(X=\\varnothing\\) or there is a surjection \\(\\mathbb N\\to X\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#equiv"
      },
      {
        "course": "Numbers and Sets",
        "front": "\\(\\mathbb N\\times\\mathbb N\\) is countable",
        "back": "\\((a,b)\\mapsto2^a3^b\\) is an injection \\(\\mathbb N\\times\\mathbb N\\to\\mathbb N\\), by uniqueness of prime factorisation. Hence every \\(\\mathbb Z^k\\) is countable.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#nxn"
      },
      {
        "course": "Numbers and Sets",
        "front": "Countable unions",
        "back": "A countable union of countable sets is countable. Hence \\(\\mathbb Q\\) and the algebraic numbers are countable, so transcendental numbers exist.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#union"
      },
      {
        "course": "Numbers and Sets",
        "front": "\\(\\mathbb R\\) is uncountable",
        "back": "Cantor’s diagonal argument: given any list of reals in \\((0,1)\\), change the \\(n\\)th digit of the \\(n\\)th number to build a real not on the list.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#uncount"
      },
      {
        "course": "Numbers and Sets",
        "front": "Cantor’s Theorem",
        "back": "For any set \\(X\\) there is no surjection \\(X\\to\\mathcal P(X)\\): consider \\(\\{x\\in X:x\\notin f(x)\\}\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#powerN"
      },
      {
        "course": "Numbers and Sets",
        "front": "Disjoint open intervals",
        "back": "Any family of pairwise disjoint non-empty open intervals in \\(\\mathbb R\\) is countable: each contains a different rational.",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#disjoint"
      },
      {
        "course": "Numbers and Sets",
        "front": "Schröder–Bernstein",
        "back": "If there are injections \\(A\\to B\\) and \\(B\\to A\\), then there is a bijection \\(A\\to B\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#sizes"
      },
      {
        "course": "Numbers and Sets",
        "front": "Injections and surjections",
        "back": "For non-empty sets, there is an injection \\(A\\to B\\) if and only if there is a surjection \\(B\\to A\\).",
        "link": "notes/Numbers and Sets_ mindmap with proofs.html?v=29#sizes"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Complex arithmetic",
        "back": "\\((a+ib)(c+id)=(ac-bd)+i(ad+bc)\\), and \\(\\frac1z=\\frac{\\bar z}{|z|^2}\\) for \\(z\\neq0\\), so \\(\\mathbb C\\) is a field. \\(z\\bar z=|z|^2\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#def"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Polar form",
        "back": "\\(z=re^{i\\theta}\\) with \\(r=|z|\\) and \\(\\theta=\\arg z\\) (mod \\(2\\pi\\)). Then \\(|zw|=|z||w|\\) and \\(\\arg(zw)=\\arg z+\\arg w\\) (mod \\(2\\pi\\)). \\(\\operatorname{Re}z=\\frac{z+\\bar z}2\\), \\(\\operatorname{Im}z=\\frac{z-\\bar z}{2i}\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#arg"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Triangle inequality in \\(\\mathbb C\\)",
        "back": "\\(|z_1+z_2|\\le|z_1|+|z_2|\\) and \\(|z_1-z_2|\\ge\\big||z_1|-|z_2|\\big|\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#mod"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Fundamental Theorem of Algebra",
        "back": "Every non-constant polynomial with complex coefficients has a root in \\(\\mathbb C\\). Hence a degree \\(n\\) polynomial has exactly \\(n\\) roots, counted with multiplicity.",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#fta"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Real polynomials",
        "back": "The non-real roots of a real polynomial come in conjugate pairs, so it factors over \\(\\mathbb R\\) into linear and quadratic factors.",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#fta"
      },
      {
        "course": "Vectors and Matrices",
        "front": "De Moivre’s Theorem",
        "back": "\\((\\cos\\theta+i\\sin\\theta)^n=\\cos n\\theta+i\\sin n\\theta\\), since \\(e^{i\\theta}=\\cos\\theta+i\\sin\\theta\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#exp"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Euler’s formula",
        "back": "\\(e^{i\\theta}=\\cos\\theta+i\\sin\\theta\\), so \\(\\cos\\theta=\\frac{e^{i\\theta}+e^{-i\\theta}}2\\) and \\(\\sin\\theta=\\frac{e^{i\\theta}-e^{-i\\theta}}{2i}\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#exp"
      },
      {
        "course": "Vectors and Matrices",
        "front": "When is \\(e^z=1\\)?",
        "back": "\\(e^z=1\\) if and only if \\(z=2n\\pi i\\) for some \\(n\\in\\mathbb Z\\). So \\(e^z=e^w\\iff z-w\\in2\\pi i\\mathbb Z\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#exp1"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Roots of unity",
        "back": "\\(z^n=1\\) has exactly \\(n\\) solutions \\(e^{2\\pi ik/n}\\), \\(k=0,\\dots,n-1\\): the vertices of a regular \\(n\\)-gon. For \\(n\\ge2\\) they sum to \\(0\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#roots"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Complex logarithm",
        "back": "\\(\\log z=\\ln|z|+i\\arg z\\) is multivalued (defined up to \\(2\\pi i\\)), and \\(z^w=e^{w\\log z}\\). E.g. \\(i^i=e^{-\\pi/2-2n\\pi}\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#log"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Lines and circles in \\(\\mathbb C\\)",
        "back": "\\(|z-c|=r\\) is a circle and \\(|z-a|=|z-b|\\) the perpendicular bisector of \\(a,b\\). For \\(k\\neq1\\), \\(|z-a|=k|z-b|\\) is a circle (Apollonius).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#lines"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Span",
        "back": "The span of \\(v_1,\\dots,v_n\\) is the set of linear combinations \\(\\sum\\alpha_iv_i\\); it is the smallest subspace containing them.",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#axioms"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Subspaces and independence",
        "back": "\\(U\\subseteq V\\) is a subspace if it contains \\(0\\) and is closed under addition and scalar multiplication. \\(v_1,\\dots,v_n\\) are independent if \\(\\sum\\alpha_iv_i=0\\Rightarrow\\) every \\(\\alpha_i=0\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#sub"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Bases and dimension",
        "back": "A basis is an independent spanning set, and all bases have the same size \\(\\dim V\\). In an \\(n\\)-dimensional space, \\(n\\) independent vectors or \\(n\\) spanning vectors form a basis.",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#basis"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Cauchy–Schwarz inequality",
        "back": "\\(|\\mathbf x\\cdot\\mathbf y|\\le|\\mathbf x|\\,|\\mathbf y|\\), with equality if and only if \\(\\mathbf x\\) and \\(\\mathbf y\\) are parallel.",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#dot"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Triangle inequality in \\(\\mathbb R^n\\)",
        "back": "\\(|x+y|\\le|x|+|y|\\). Proof: \\(|x+y|^2=|x|^2+2x\\cdot y+|y|^2\\le(|x|+|y|)^2\\) by Cauchy–Schwarz.",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#ctri"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Orthogonal vectors are independent",
        "back": "Non-zero, mutually orthogonal vectors are linearly independent: dot \\(\\sum\\alpha_iv_i=0\\) with \\(v_j\\). In an orthonormal basis, \\(x=\\sum(u_i\\cdot x)u_i\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#ortho"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Cross product",
        "back": "\\(|a\\times b|=|a||b|\\sin\\theta\\), and \\(a\\times b\\) is perpendicular to \\(a\\) and \\(b\\). It is bilinear and \\(a\\times b=-b\\times a\\); in components \\((a\\times b)_k=\\varepsilon_{ijk}a_ib_j\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#cross"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Scalar triple product",
        "back": "\\([\\mathbf a,\\mathbf b,\\mathbf c]=\\mathbf a\\cdot(\\mathbf b\\times\\mathbf c)=\\det(\\mathbf a\\ \\mathbf b\\ \\mathbf c)\\) is the signed volume of the parallelepiped. It is zero iff the vectors are coplanar.",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#trip"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Vector triple product",
        "back": "\\(a\\times(b\\times c)=(a\\cdot c)\\,b-(a\\cdot b)\\,c\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#trip"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Lines and planes",
        "back": "Line: \\(r=a+\\lambda u\\), equivalently \\((r-a)\\times u=0\\). Plane: \\(r\\cdot n=d\\). The distance from \\(p\\) to the plane (\\(|n|=1\\)) is \\(|p\\cdot n-d|\\); to the line it is \\(\\frac{|(p-a)\\times u|}{|u|}\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#lp"
      },
      {
        "course": "Vectors and Matrices",
        "front": "\\(\\varepsilon\\delta\\) identity",
        "back": "\\(\\varepsilon_{ijk}\\varepsilon_{ipq}=\\delta_{jp}\\delta_{kq}-\\delta_{jq}\\delta_{kp}\\). Hence \\(\\mathbf a\\times(\\mathbf b\\times\\mathbf c)=(\\mathbf a\\cdot\\mathbf c)\\mathbf b-(\\mathbf a\\cdot\\mathbf b)\\mathbf c\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#eps"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Contractions of \\(\\varepsilon\\)",
        "back": "\\(\\varepsilon_{ijk}\\varepsilon_{ijl}=2\\delta_{kl}\\) and \\(\\varepsilon_{ijk}\\varepsilon_{ijk}=6\\). Also \\(\\delta_{ii}=3\\) and \\(\\delta_{ij}a_j=a_i\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#eps"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Complex inner product",
        "back": "On \\(\\mathbb C^n\\), \\((z,w)=z^\\dagger w=\\sum\\bar z_iw_i\\). It is linear in \\(w\\), \\((z,w)=\\overline{(w,z)}\\), and \\((z,z)>0\\) for \\(z\\neq0\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#rn"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Kernel and image",
        "back": "For a linear map \\(T:V\\to W\\), \\(\\ker T\\) and \\(\\operatorname{im}T\\) are subspaces. \\(T\\) is injective iff \\(\\ker T=\\{0\\}\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#lin"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Rank–Nullity Theorem",
        "back": "For a linear map \\(f:V\\to W\\) with \\(V\\) finite-dimensional, \\(\\dim\\ker f+\\dim\\operatorname{im}f=\\dim V\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#rank"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Row rank equals column rank",
        "back": "For an \\(m\\times n\\) matrix, the number of independent columns equals the number of independent rows, and rank \\(+\\) nullity \\(=n\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#rank"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Matrix of a linear map",
        "back": "Column \\(j\\) of the matrix of \\(T\\) is the image of \\(e_j\\): \\(T(e_j)=\\sum_iM_{ij}e_i\\). Composition of maps is matrix multiplication.",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#mat"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Rotations in \\(\\mathbb R^2\\)",
        "back": "\\(R(\\theta)=\\begin{pmatrix}\\cos\\theta&-\\sin\\theta\\\\\\sin\\theta&\\cos\\theta\\end{pmatrix}\\), with \\(R(\\theta_1)R(\\theta_2)=R(\\theta_1+\\theta_2)\\), \\(R(\\theta)^{-1}=R(\\theta)^{\\mathsf T}\\) and \\(\\det R=1\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#geom"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Inverses",
        "back": "\\((AB)^{-1}=B^{-1}A^{-1}\\), and \\(\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#mult"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Transpose and trace",
        "back": "\\((AB)^{\\mathsf T}=B^{\\mathsf T}A^{\\mathsf T}\\), \\((AB)^\\dagger=B^\\dagger A^\\dagger\\), and \\(\\operatorname{tr}(AB)=\\operatorname{tr}(BA)\\), so the trace is cyclic: \\(\\operatorname{tr}(ABC)=\\operatorname{tr}(BCA)\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#tr"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Orthogonal and unitary matrices",
        "back": "\\(Q^{\\mathsf T}Q=I\\) iff \\(Q\\) preserves the dot product, iff its columns are orthonormal. Then \\(\\det Q=\\pm1\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#unit"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Symmetric plus antisymmetric",
        "back": "Every square matrix is uniquely \\(M=S+A\\) with \\(S=\\frac12(M+M^{\\mathsf T})\\) symmetric and \\(A=\\frac12(M-M^{\\mathsf T})\\) antisymmetric.",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#decomp"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Determinant formula",
        "back": "\\(\\det M=\\sum_{\\rho\\in S_n}\\operatorname{sgn}(\\rho)\\prod_iM_{\\rho(i)i}\\). In 3D, \\(\\det M=\\varepsilon_{ijk}M_{i1}M_{j2}M_{k3}\\). It is multilinear and alternating in the columns.",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#det"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Determinant and independence",
        "back": "\\(\\det A\\neq0\\) if and only if the columns of \\(A\\) are linearly independent.",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#detind"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Laplace expansion",
        "back": "\\(\\det M=\\sum_iM_{ij}\\Delta_{ij}\\) along any column \\(j\\) (or row), where \\(\\Delta_{ij}=(-1)^{i+j}\\) times the minor with row \\(i\\) and column \\(j\\) deleted.",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#lap"
      },
      {
        "course": "Vectors and Matrices",
        "front": "\\(\\det(AB)=\\det A\\det B\\)",
        "back": "The determinant is multiplicative. Hence \\(\\det A^{-1}=1/\\det A\\), and similar matrices have the same determinant.",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#mp"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Determinant as volume",
        "back": "In \\(\\mathbb R^2\\), \\(ad-bc\\) is the signed area of the parallelogram on the columns. In \\(\\mathbb R^3\\), \\(\\det(a\\ b\\ c)=a\\cdot(b\\times c)\\) is the signed volume.",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#det23"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Column operations and \\(\\det\\)",
        "back": "Adding a multiple of one column to another leaves \\(\\det\\) unchanged; swapping two columns negates it; scaling a column by \\(\\lambda\\) scales it by \\(\\lambda\\). Also \\(\\det M^{\\mathsf T}=\\det M\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#detprop"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Adjugate formula",
        "back": "\\(A\\operatorname{adj}A=(\\det A)I\\). So \\(A\\) is invertible iff \\(\\det A\\neq0\\), and then \\(A^{-1}=\\frac{\\operatorname{adj}A}{\\det A}\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#adj"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Block triangular determinant",
        "back": "\\(\\det\\begin{pmatrix}A&B\\\\O&D\\end{pmatrix}=\\det A\\det D\\) for square blocks \\(A\\) and \\(D\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#block"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Linear systems",
        "back": "The solutions of \\(Ax=b\\) are one particular solution plus \\(\\ker A\\). If \\(\\det A\\neq0\\) the solution is unique (Cramer: \\(x_i=\\det A_i/\\det A\\)); if \\(\\det A=0\\) there are none or infinitely many.",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#sys"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Eigenvalues",
        "back": "\\(\\lambda\\) is an eigenvalue iff \\(\\det(A-\\lambda I)=0\\). Geometric multiplicity \\(\\le\\) algebraic multiplicity. The sum of the eigenvalues is \\(\\operatorname{tr}A\\) and their product is \\(\\det A\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#eig"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Distinct eigenvalues",
        "back": "Eigenvectors for distinct eigenvalues are linearly independent. So an \\(n\\times n\\) matrix with \\(n\\) distinct eigenvalues is diagonalisable.",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#indep"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Diagonalisability",
        "back": "\\(A\\) is diagonalisable if and only if, for every eigenvalue, the geometric multiplicity equals the algebraic multiplicity.",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#diag"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Similarity invariants",
        "back": "Similar matrices \\(B=P^{-1}AP\\) have the same characteristic polynomial, and hence the same eigenvalues, trace and determinant.",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#sim"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Change of basis",
        "back": "If the columns of \\(P\\) are the new basis vectors, then components transform as \\(x'=P^{-1}x\\) and the matrix of the map becomes \\(P^{-1}AP\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#cob"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Hermitian matrices",
        "back": "If \\(A^\\dagger=A\\), its eigenvalues are real, and eigenvectors for distinct eigenvalues are orthogonal. Any Hermitian matrix is unitarily diagonalisable (real symmetric: \\(A=PDP^{\\mathsf T}\\) with \\(P\\) orthogonal).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#herm"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Gram–Schmidt",
        "back": "\\(u_1=\\frac{v_1}{|v_1|}\\); \\(w_k=v_k-\\sum_{j<k}(u_j,v_k)\\,u_j\\), \\(u_k=\\frac{w_k}{|w_k|}\\). This turns any basis into an orthonormal one.",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#gs"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Cayley–Hamilton Theorem",
        "back": "Every square matrix satisfies its own characteristic equation: if \\(\\chi_A(t)=\\det(A-tI)\\), then \\(\\chi_A(A)=0\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#cay"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Cayley–Hamilton for \\(2\\times2\\)",
        "back": "\\(A^2-(\\operatorname{tr}A)A+(\\det A)I=0\\). If \\(\\det A\\neq0\\), \\(A^{-1}=\\frac{(\\operatorname{tr}A)I-A}{\\det A}\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#cay"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Quadratic forms",
        "back": "\\(F(x)=x^{\\mathsf T}Ax\\) with \\(A\\) symmetric. In principal axes (orthonormal eigenvectors) \\(F=\\sum\\lambda_iy_i^2\\): positive definite iff every \\(\\lambda_i>0\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#qf"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Jordan normal form (\\(2\\times2\\))",
        "back": "Every complex \\(2\\times2\\) matrix is similar to one of \\(\\begin{pmatrix}\\lambda_1&0\\\\0&\\lambda_2\\end{pmatrix}\\), \\(\\begin{pmatrix}\\lambda&0\\\\0&\\lambda\\end{pmatrix}\\) or \\(\\begin{pmatrix}\\lambda&1\\\\0&\\lambda\\end{pmatrix}\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#jordan"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Powers of a Jordan block",
        "back": "\\(\\begin{pmatrix}\\lambda&1\\\\0&\\lambda\\end{pmatrix}^n=\\begin{pmatrix}\\lambda^n&n\\lambda^{n-1}\\\\0&\\lambda^n\\end{pmatrix}\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#jordan"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Rotations of \\(\\mathbb R^3\\)",
        "back": "Every \\(R\\in SO(3)\\) has eigenvalue \\(1\\), so fixes an axis, and is a rotation about it (Euler). Orthogonal matrices preserve lengths and angles.",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#sym"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Classifying conics",
        "back": "Rotate \\(x^{\\mathsf T}Ax+b\\cdot x+c=0\\) to principal axes and complete the square. Eigenvalues of the same sign: ellipse; opposite signs: hyperbola; one zero: parabola (in non-degenerate cases).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#conic"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Lorentz transformations",
        "back": "\\(M(\\theta)=\\begin{pmatrix}\\cosh\\theta&\\sinh\\theta\\\\\\sinh\\theta&\\cosh\\theta\\end{pmatrix}\\) preserves \\(x_0^2-x_1^2\\), and \\(M(\\theta_1)M(\\theta_2)=M(\\theta_1+\\theta_2)\\): rapidities add, with \\(v=\\tanh\\theta\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#lor"
      },
      {
        "course": "Vectors and Matrices",
        "front": "Relativistic velocity addition",
        "back": "\\(v_3=\\dfrac{v_1+v_2}{1+v_1v_2}\\) (with \\(c=1\\)), since \\(\\tanh(\\theta_1+\\theta_2)=\\frac{\\tanh\\theta_1+\\tanh\\theta_2}{1+\\tanh\\theta_1\\tanh\\theta_2}\\). If \\(|v_1|,|v_2|<1\\) then \\(|v_3|<1\\).",
        "link": "notes/Vectors and Matrices_ mindmap with proofs.html?v=29#lor"
      },
      {
        "course": "Differential Equations",
        "front": "Taylor’s Theorem",
        "back": "\\(f(a+h)=\\sum_{k=0}^{n}\\frac{f^{(k)}(a)}{k!}h^k+\\frac{f^{(n+1)}(\\xi)}{(n+1)!}h^{n+1}\\) for some \\(\\xi\\) between \\(a\\) and \\(a+h\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#taylor"
      },
      {
        "course": "Differential Equations",
        "front": "L’Hôpital’s rule",
        "back": "If \\(f(a)=g(a)=0\\) and \\(g'(a)\\neq0\\), then \\(\\displaystyle\\lim_{x\\to a}\\frac{f(x)}{g(x)}=\\frac{f'(a)}{g'(a)}\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#taylor"
      },
      {
        "course": "Differential Equations",
        "front": "Leibniz’s rule",
        "back": "\\((fg)^{(n)}=\\sum_{k=0}^n\\binom nk f^{(k)}g^{(n-k)}\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#bigO"
      },
      {
        "course": "Differential Equations",
        "front": "Chain and product rules",
        "back": "\\((f\\circ g)'(x)=f'(g(x))\\,g'(x)\\) and \\((fg)'=f'g+fg'\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#bigO"
      },
      {
        "course": "Differential Equations",
        "front": "Fundamental Theorem of Calculus",
        "back": "If \\(f\\) is continuous and \\(F(x)=\\int_a^xf(t)\\,dt\\), then \\(F'(x)=f(x)\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#ftc"
      },
      {
        "course": "Differential Equations",
        "front": "Integration by parts",
        "back": "\\(\\int uv'\\,dx=uv-\\int u'v\\,dx\\): integrate the product rule. Substitution: \\(\\int f(u(x))\\,u'(x)\\,dx=\\int f(u)\\,du\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#parts"
      },
      {
        "course": "Differential Equations",
        "front": "Symmetry of mixed partials",
        "back": "If the second partial derivatives of \\(f\\) are continuous, then \\(\\frac{\\partial^2f}{\\partial x\\,\\partial y}=\\frac{\\partial^2f}{\\partial y\\,\\partial x}\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#partial"
      },
      {
        "course": "Differential Equations",
        "front": "Multivariate chain rule",
        "back": "\\(df=\\frac{\\partial f}{\\partial x}dx+\\frac{\\partial f}{\\partial y}dy\\), so along a path \\(\\frac{df}{dt}=\\frac{\\partial f}{\\partial x}\\dot x+\\frac{\\partial f}{\\partial y}\\dot y\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#mvchain"
      },
      {
        "course": "Differential Equations",
        "front": "Implicit differentiation",
        "back": "On the curve \\(F(x,y)=c\\), \\(\\frac{dy}{dx}=-\\frac{F_x}{F_y}\\). Also \\(\\left(\\frac{\\partial x}{\\partial y}\\right)_z=1\\Big/\\left(\\frac{\\partial y}{\\partial x}\\right)_z\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#mvchain"
      },
      {
        "course": "Differential Equations",
        "front": "Differentiation under the integral sign",
        "back": "\\(\\frac d{dc}\\int_{a(c)}^{b(c)}f(x,c)\\,dx=f(b,c)\\,b'(c)-f(a,c)\\,a'(c)+\\int_{a(c)}^{b(c)}\\frac{\\partial f}{\\partial c}\\,dx\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#dutis"
      },
      {
        "course": "Differential Equations",
        "front": "Constant coefficient first order",
        "back": "\\(e^{\\lambda x}\\) is an eigenfunction of \\(\\frac d{dx}\\). So \\(ay'+by=0\\) has general solution \\(y=Ae^{-bx/a}\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#expo"
      },
      {
        "course": "Differential Equations",
        "front": "Complementary function and particular integral",
        "back": "For a linear equation \\(Dy=f\\), the general solution is \\(y=y_c+y_p\\): \\(y_c\\) solves \\(Dy=0\\) and \\(y_p\\) is any one solution of \\(Dy=f\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#forced1"
      },
      {
        "course": "Differential Equations",
        "front": "Integrating factor",
        "back": "For \\(y'+p(x)y=f(x)\\), multiply by \\(\\mu=e^{\\int p\\,dx}\\): then \\((\\mu y)'=\\mu f\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#intfac"
      },
      {
        "course": "Differential Equations",
        "front": "Exact equations",
        "back": "\\(P\\,dx+Q\\,dy=0\\) is exact (\\(=df\\)) if \\(\\frac{\\partial P}{\\partial y}=\\frac{\\partial Q}{\\partial x}\\) on a simply connected domain; the solutions are \\(f=\\text{const}\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#sep"
      },
      {
        "course": "Differential Equations",
        "front": "Separable equations",
        "back": "\\(\\frac{dy}{dx}=f(x)g(y)\\) gives \\(\\int\\frac{dy}{g(y)}=\\int f(x)\\,dx\\). Check separately for constant solutions with \\(g(y)=0\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#sep"
      },
      {
        "course": "Differential Equations",
        "front": "Stability of fixed points",
        "back": "For \\(\\dot y=f(y)\\) with \\(f(c)=0\\): stable if \\(f'(c)<0\\), unstable if \\(f'(c)>0\\). For \\(x_{n+1}=f(x_n)\\) with \\(f(x_F)=x_F\\): stable if \\(|f'(x_F)|<1\\), unstable if \\(|f'(x_F)|>1\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#fixed"
      },
      {
        "course": "Differential Equations",
        "front": "Logistic equation",
        "back": "\\(\\dot y=\\lambda y(1-y/Y)\\) with \\(\\lambda>0\\) has fixed points \\(0\\) (unstable, \\(f'(0)=\\lambda\\)) and \\(Y\\) (stable, \\(f'(Y)=-\\lambda\\)).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#fixed"
      },
      {
        "course": "Differential Equations",
        "front": "Logistic map",
        "back": "\\(x_{n+1}=rx_n(1-x_n)\\) has fixed points \\(0\\) and \\(1-\\frac1r\\). \\(0\\) is stable for \\(r<1\\), and \\(1-\\frac1r\\) (where \\(f'=2-r\\)) is stable for \\(1<r<3\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#discrete"
      },
      {
        "course": "Differential Equations",
        "front": "Repeated roots",
        "back": "If \\(a\\lambda^2+b\\lambda+c=0\\) has a repeated root \\(\\lambda\\), then \\(ay''+by'+cy=0\\) has general solution \\((A+Bx)e^{\\lambda x}\\). For \\(ax^2y''+bxy'+cy=0\\) it is \\((A+B\\ln x)x^k\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#cc"
      },
      {
        "course": "Differential Equations",
        "front": "Characteristic equation",
        "back": "\\(ay''+by'+cy=0\\): try \\(e^{\\lambda x}\\), so \\(a\\lambda^2+b\\lambda+c=0\\). Distinct roots: \\(Ae^{\\lambda_1x}+Be^{\\lambda_2x}\\). Roots \\(p\\pm iq\\): \\(e^{px}(A\\cos qx+B\\sin qx)\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#cc"
      },
      {
        "course": "Differential Equations",
        "front": "Reduction of order",
        "back": "If \\(y_1\\) solves \\(y''+py'+qy=0\\), then \\(y_2=vy_1\\) with \\(v'=\\frac{1}{y_1^2}e^{-\\int p}\\) is a second solution.",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#reduction"
      },
      {
        "course": "Differential Equations",
        "front": "Abel’s Theorem",
        "back": "For \\(y''+p(x)y'+q(x)y=0\\), the Wronskian \\(W=y_1y_2'-y_2y_1'\\) satisfies \\(W(x)=W(x_0)\\exp\\big(-\\int_{x_0}^xp\\big)\\). So \\(W\\) is either never zero or identically zero.",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#wronsk"
      },
      {
        "course": "Differential Equations",
        "front": "Wronskian and independence",
        "back": "\\(W=\\begin{vmatrix}y_1&y_2\\\\y_1'&y_2'\\end{vmatrix}\\). If \\(W(x_0)\\neq0\\) at some point then \\(y_1,y_2\\) are linearly independent; dependent functions have \\(W\\equiv0\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#wronsk"
      },
      {
        "course": "Differential Equations",
        "front": "Equidimensional equations",
        "back": "\\(ax^2y''+bxy'+cy=0\\): try \\(y=x^k\\), so \\(ak(k-1)+bk+c=0\\). Distinct roots give \\(Ax^{k_1}+Bx^{k_2}\\); a repeated root gives \\((A+B\\ln x)x^k\\). Equivalently put \\(z=\\ln x\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#equi"
      },
      {
        "course": "Differential Equations",
        "front": "Resonance",
        "back": "If the forcing is a complementary function, multiply the trial particular integral by \\(x\\). E.g. \\(\\ddot y+\\omega^2y=\\sin\\omega t\\) has \\(y_p=-\\frac{t\\cos\\omega t}{2\\omega}\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#pi"
      },
      {
        "course": "Differential Equations",
        "front": "Trial particular integrals",
        "back": "For forcing \\(e^{mx}\\) try \\(Ae^{mx}\\); for \\(\\sin kx\\) or \\(\\cos kx\\) try \\(A\\sin kx+B\\cos kx\\); for a polynomial of degree \\(n\\) try a polynomial of degree \\(n\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#pi"
      },
      {
        "course": "Differential Equations",
        "front": "Variation of parameters",
        "back": "For \\(y''+py'+qy=f\\): \\(y_p=-y_1\\int\\frac{y_2f}{W}\\,dx+y_2\\int\\frac{y_1f}{W}\\,dx\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#varpar"
      },
      {
        "course": "Differential Equations",
        "front": "Damping regimes",
        "back": "\\(\\ddot y+2\\kappa\\dot y+y=0\\) has \\(\\lambda=-\\kappa\\pm\\sqrt{\\kappa^2-1}\\): light damping (\\(\\kappa<1\\), decaying oscillation), critical (\\(\\kappa=1\\), \\((A+Bt)e^{-t}\\)), heavy (\\(\\kappa>1\\), two decaying exponentials).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#damp"
      },
      {
        "course": "Differential Equations",
        "front": "Transient and steady state",
        "back": "With damping, the complementary function decays, so a forced oscillator tends to the particular integral. For \\(\\ddot y+\\mu\\dot y+\\omega_0^2y=F\\sin\\omega t\\) with \\(\\mu>0\\) the amplitude stays finite even at \\(\\omega=\\omega_0\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#damp"
      },
      {
        "course": "Differential Equations",
        "front": "Jump conditions",
        "back": "For \\(y''+py'+qy=\\delta(x-a)\\): \\(y\\) is continuous at \\(a\\) and \\(y'\\) jumps by \\(1\\). For Heaviside forcing, \\(y\\) and \\(y'\\) are continuous.",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#delta"
      },
      {
        "course": "Differential Equations",
        "front": "Dirac delta",
        "back": "\\(\\int\\delta(x)\\,dx=1\\) and \\(\\int f(x)\\,\\delta(x-a)\\,dx=f(a)\\) (sampling). \\(\\delta\\) is the derivative of the Heaviside function \\(H\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#delta"
      },
      {
        "course": "Differential Equations",
        "front": "Second order recurrences",
        "back": "\\(ay_{n+2}+by_{n+1}+cy_n=0\\): try \\(k^n\\), so \\(ak^2+bk+c=0\\). Distinct roots give \\(Ak_1^n+Bk_2^n\\); a repeated root gives \\((A+Bn)k^n\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#discrete2"
      },
      {
        "course": "Differential Equations",
        "front": "Fibonacci closed form",
        "back": "With \\(y_0=y_1=1\\), \\(y_n=\\dfrac{\\varphi_1^{n+1}-\\varphi_2^{n+1}}{\\sqrt5}\\) where \\(\\varphi_{1,2}=\\frac{1\\pm\\sqrt5}2\\), so \\(y_{n+1}/y_n\\to\\varphi_1\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#discrete2"
      },
      {
        "course": "Differential Equations",
        "front": "Fuchs’ Theorem",
        "back": "At an ordinary point there are two linearly independent Taylor series solutions. At a regular singular point there is at least one solution \\((x-x_0)^\\sigma\\sum a_n(x-x_0)^n\\) with \\(a_0\\neq0\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#frob"
      },
      {
        "course": "Differential Equations",
        "front": "Ordinary and regular singular points",
        "back": "For \\(py''+qy'+ry=0\\): \\(x_0\\) is ordinary if \\(q/p\\) and \\(r/p\\) are analytic there, and a regular singular point if \\((x-x_0)q/p\\) and \\((x-x_0)^2r/p\\) are.",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#frob"
      },
      {
        "course": "Differential Equations",
        "front": "Gradient",
        "back": "The rate of change of \\(f\\) in the unit direction \\(\\hat s\\) is \\(\\hat s\\cdot\\nabla f\\). So \\(\\nabla f\\) points in the direction of steepest increase, has size equal to that rate, and is perpendicular to contours.",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#grad"
      },
      {
        "course": "Differential Equations",
        "front": "Classifying stationary points",
        "back": "At \\(\\nabla f=0\\): Hessian positive definite \\(\\Rightarrow\\) minimum; negative definite \\(\\Rightarrow\\) maximum; eigenvalues of both signs \\(\\Rightarrow\\) saddle. Positive definite iff all leading minors are positive.",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#stat"
      },
      {
        "course": "Differential Equations",
        "front": "Multivariate Taylor",
        "back": "\\(f(x_0+\\delta x)=f(x_0)+\\delta x\\cdot\\nabla f+\\frac12\\delta x^{\\mathsf T}H\\delta x+\\cdots\\), where \\(H=\\nabla\\nabla f\\) is the symmetric Hessian.",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#stat"
      },
      {
        "course": "Differential Equations",
        "front": "Two-variable test",
        "back": "At a stationary point, with \\(D=f_{xx}f_{yy}-f_{xy}^2\\): \\(D>0,f_{xx}>0\\) minimum; \\(D>0,f_{xx}<0\\) maximum; \\(D<0\\) saddle; \\(D=0\\) inconclusive.",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#stat"
      },
      {
        "course": "Differential Equations",
        "front": "Linear systems of ODEs",
        "back": "For \\(\\dot{\\mathbf Y}=M\\mathbf Y\\), \\(\\mathbf Y=\\mathbf ve^{\\lambda t}\\) is a solution iff \\(M\\mathbf v=\\lambda\\mathbf v\\). With \\(n\\) independent eigenvectors, \\(\\mathbf Y=\\sum c_i\\mathbf v_ie^{\\lambda_it}\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#linsys"
      },
      {
        "course": "Differential Equations",
        "front": "2D linear phase portraits",
        "back": "For \\(\\dot{\\mathbf Y}=M\\mathbf Y\\): real eigenvalues of opposite sign give a saddle, same sign a node, complex eigenvalues a spiral (stable iff \\(\\operatorname{Re}\\lambda<0\\)), and purely imaginary ones a centre.",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#portraits"
      },
      {
        "course": "Differential Equations",
        "front": "Linearisation",
        "back": "Near a fixed point of \\(\\dot x=f(x,y)\\), \\(\\dot y=g(x,y)\\), perturbations obey \\(\\dot{\\boldsymbol\\xi}=J\\boldsymbol\\xi\\) with Jacobian \\(J=\\begin{pmatrix}f_x&f_y\\\\g_x&g_y\\end{pmatrix}\\); its eigenvalues classify the point.",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#nonlin"
      },
      {
        "course": "Differential Equations",
        "front": "Wave equation",
        "back": "\\(\\psi_{tt}=c^2\\psi_{xx}\\) has general solution \\(\\psi=f(x+ct)+g(x-ct)\\). The first-order equation \\(\\psi_t-c\\psi_x=0\\) has \\(\\psi=f(x+ct)\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#wave"
      },
      {
        "course": "Differential Equations",
        "front": "Method of characteristics",
        "back": "For \\(\\psi_t+c\\psi_x=0\\): along \\(\\dot x=c\\), \\(\\frac{d\\psi}{dt}=\\psi_t+c\\psi_x=0\\), so \\(\\psi\\) is constant on \\(x-ct=\\) const and \\(\\psi=f(x-ct)\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#wave"
      },
      {
        "course": "Differential Equations",
        "front": "Diffusion similarity solution",
        "back": "\\(T_t=\\kappa T_{xx}\\) with \\(\\eta=\\frac x{2\\sqrt{\\kappa t}}\\) gives \\(\\Theta''+2\\eta\\Theta'=0\\), so \\(T=A\\operatorname{erf}(\\eta)+B\\).",
        "link": "notes/Differential Equations_ mindmap with proofs.html?v=29#diffus"
      }
    ]
  },
  "questions": {
    "show": true,
    "title": "Questions",
    "text": "**Practice questions are on the way.**\n\nI am writing Tripos-style questions with full solutions for each Part IA course. Until then, try the flashcards above and the proofs in the mindmaps."
  },
  "puzzles": {
    "show": true,
    "title": "Puzzle corner",
    "intro": "A few favourite probability puzzles. Have a go before you reveal the answers.",
    "items": [
      {
        "question": "You roll a die whose faces are **2, 2, 4, 4, 6, 6** until you roll a 6. What is the expected number of rolls?",
        "answer": "**3.**\n\nEvery roll shows 2, 4 or 6, each with probability 1/3, so each roll is a 6 with probability 1/3, independently of the others. The number of rolls is geometric with p = 1/3, so its mean is 1/p = 3.\n\nCompare this with an ordinary die where you are only told afterwards that every roll was even: there the answer is 3/2, because that condition rules out long runs far more often than short ones."
      },
      {
        "question": "You flip a fair coin until you get **two heads in a row**. What is the expected number of flips?",
        "answer": "**6.**\n\nLet E be the expected number of flips from the start, and F the expected number still needed just after a head. From the start: E = 1 + ½F + ½E. After a head: F = 1 + ½·0 + ½E. Solving gives E = 6."
      },
      {
        "question": "You roll two fair dice. Given that **at least one of them shows a 6**, what is the probability that they add up to 7?",
        "answer": "**2/11.**\n\nOf the 36 outcomes, 11 contain at least one 6. Only (1, 6) and (6, 1) among them sum to 7."
      },
      {
        "question": "A stick is broken at two points chosen uniformly at random. What is the probability that the three pieces **form a triangle**?",
        "answer": "**1/4.**\n\nThe pieces form a triangle exactly when every piece is shorter than half the stick. Plotting the two break points in the unit square, the region where this holds is two small triangles with total area 1/4."
      },
      {
        "question": "On average, how many times must you roll a fair die until you have seen **all six faces**?",
        "answer": "**14.7.**\n\nAfter seeing k different faces, a new one appears with probability (6 − k)/6, so it takes 6/(6 − k) rolls on average. Summing: 6 × (1 + 1/2 + 1/3 + 1/4 + 1/5 + 1/6) = 14.7."
      }
    ]
  },
  "contact": {
    "show": true,
    "title": "Contact",
    "text": "The best way to reach me is by email — I'm always happy to talk about maths, trading or poker."
  }
};
