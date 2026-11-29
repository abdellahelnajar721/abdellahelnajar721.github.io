/* Mobile language button: shows a visible EN / عربي switch in the top bar on phones. */
(function () {
  var d = document;
  function add() {
    var src = d.querySelector(".nav nav a.lang"), host = d.querySelector(".nav-in"), mode = d.getElementById("mode");
    if (!src || !host || d.querySelector("a.lang-m")) return;
    var ar = (d.documentElement.getAttribute("lang") || "").toLowerCase().indexOf("ar") === 0;
    var a = d.createElement("a");
    a.className = "lang-m"; a.href = src.getAttribute("href"); a.setAttribute("hreflang", ar ? "en" : "ar");
    a.lang = ar ? "en" : "ar"; a.textContent = ar ? "EN" : "عربي";
    a.setAttribute("aria-label", ar ? "Switch to English" : "التبديل إلى العربية");
    a.addEventListener("click", function () { try { if (window.umami) umami.track("lang_button_mobile", { to: ar ? "en" : "ar" }); } catch (e) {} });
    host.insertBefore(a, mode || null);
    var s = d.createElement("style");
    s.textContent = ".lang-m{display:none}@media (max-width:640px){.lang-m{display:inline-flex;align-items:center;justify-content:center;flex:none;height:40px;min-width:48px;padding:0 12px;margin-inline-end:0;border-radius:20px;border:1px solid rgba(var(--ar),.45);color:var(--a);background:transparent;font:600 14px/1 var(--serif,inherit);text-decoration:none}.lang-m:hover,.lang-m:focus-visible{background:rgba(var(--ar),.12)}.nav nav a.lang{display:none}.nav-in{gap:8px}}";
    d.head.appendChild(s);
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", add); else add();
})();
/* Site guide v2: a free-roaming cartoon host built from the site logo. Scripted, no network, no keys, no cookies. */
(function () {
  "use strict";
  if (window.__siteGuide) return;
  window.__siteGuide = 1;
  var d = document, de = d.documentElement;
  var AR = (de.getAttribute("lang") || "").toLowerCase().indexOf("ar") === 0;
  var P = location.pathname;
  var S = { get: function (k, s) { try { return (s ? sessionStorage : localStorage).getItem(k); } catch (e) { return null; } },
            set: function (k, v, s) { try { (s ? sessionStorage : localStorage).setItem(k, v); } catch (e) {} } };
  if (S.get("guide_hidden") === "1") return;
  var RM = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);

  function track(name, data) {
    try { if (window.umami && typeof window.umami.track === "function") window.umami.track(name, data || {}); } catch (e) {}
  }

  var L = AR ? {
    name: "مرشد الموقع", open: "افتح المرشد", close: "قفل المرشد", hide: "ما تظهرش تاني",
    next: "التالي", openIt: "افتح", skip: "كفاية جولة", again: "رجّعني للقايمة",
    hello: "أهلاً بيك! أنا مرشد الموقع. عايز جولة سريعة ولا بتدوّر على حاجة معينة؟",
    nudgeHi: "أهلاً! تحب أعرّفك على الموقع؟",
    chips: { tour: "ابدأ الجولة", lang: "اللغة", skills: "المهارات", research: "الأبحاث", articles: "المقالات", contact: "التواصل" },
    lang: "الموقع ده بالعربي وفيه نسخة إنجليزي كمان. زرار اللغة في القايمة فوق، وأنا نورتهولك.",
    langBtn: "افتح النسخة الإنجليزية",
    skills: "المهارات متقسمة بشكل واضح، من البرمجة للتسويق. اتفضل.",
    research: "الأبحاث دي اتجاهات بحثية لسه قيد التطوير، فيها أفكار مرتبة من غير ادعاءات كبيرة. اختار واحد.",
    articles: "المقالات عبارة عن عناوين وروابط للمنشورات الأصلية. اختار اللي يلفت نظرك وكمّل منه.",
    contact: "عايز تتواصل؟ الطريقة في آخر الصفحة. هوديك هناك.",
    marketing: "هنا التسويق والاستراتيجية، بشكل مختصر ومنظم.",
    theme: "ذوقك حلو، الوضعين شغالين تمام.",
    done: "كده شوفت الموقع كله تقريباً. لو عجبك، التواصل في الآخر، ولو لسه محتار اسألني.",
    tourOn: "كمّلنا الجولة؟ الخطوة الجاية:",
    steps: [
      ["about", "نبدأ بالصفحة الرئيسية: نبذة سريعة وبعدها الخبرات والمشاريع. انزل براحتك."],
      ["skills", "الخطوة التانية: المهارات."],
      ["marketing", "التسويق والاستراتيجية."],
      ["research", "الأبحاث: اتجاهات قيد التطوير."],
      ["articles", "المقالات: عناوين وروابط."],
      ["contact", "وآخر محطة: التواصل."]
    ],
    stepName: { about: "الرئيسية", skills: "المهارات", marketing: "التسويق", research: "الأبحاث", articles: "المقالات", contact: "التواصل" },
    sec: {
      projects: "المشاريع دي اتنفذت واتسلمت، ولسه بتتطور بنفسها 🚀",
      explore: "ده قسم الاستكشاف. من هنا توصل لباقي الصفحات بسهولة.",
      contact: "وصلت للآخر! لو عجبك الموقع، ده مكان التواصل."
    },
    links: { about: "/ar/", skills: "/ar/skills/", marketing: "/ar/marketing/", research: "/ar/research/prometheus/", research2: "/ar/research/sovereign-ai/", articles: "/ar/articles/", contact: "/ar/#contact", lang: "/" },
    rn: ["PROMETHEUS", "الذكاء الاصطناعي السيادي"],
    pageHi: { "/ar/": "", "/ar/skills/": "ده قسم المهارات. تحب تكمل لإيه بعده؟", "/ar/marketing/": "ده قسم التسويق. تحب تكمل لإيه بعده؟", "/ar/articles/": "ده قسم المقالات. اضغط على أي عنوان يعجبك.", "/ar/research/": "" }
  } : {
    name: "Site guide", open: "Open the guide", close: "Close the guide", hide: "Don't show again",
    next: "Next", openIt: "Open", skip: "End tour", again: "Back to the menu",
    hello: "Hi there! I'm the site guide. Want a quick tour, or looking for something specific?",
    nudgeHi: "Hi! Want a quick tour of the site?",
    chips: { tour: "Start the tour", lang: "Language", skills: "Skills", research: "Research", articles: "Articles", contact: "Contact" },
    lang: "This site comes in English and Arabic. The language switch sits in the top menu, and I just lit it up for you.",
    langBtn: "Open the Arabic version",
    skills: "Skills are laid out clearly, from engineering to marketing. Here you go.",
    research: "The research pages are directions still in development: ordered ideas, no big claims. Pick one.",
    articles: "Articles are titles with links to the original posts. Pick one that catches your eye.",
    contact: "Want to get in touch? It's at the bottom of the home page. I'll take you there.",
    marketing: "Marketing and strategy, short and organized.",
    theme: "Nice taste. Both modes work fine.",
    done: "That's pretty much the whole site. If you liked it, contact is at the end. Still unsure? Just ask me.",
    tourOn: "Shall we continue the tour? Next stop:",
    steps: [
      ["about", "Let's start with the home page: a quick intro, then experience and projects. Scroll at your pace."],
      ["skills", "Next stop: skills."],
      ["marketing", "Marketing and strategy."],
      ["research", "Research: directions in development."],
      ["articles", "Articles: titles and links."],
      ["contact", "Last stop: contact."]
    ],
    stepName: { about: "Home", skills: "Skills", marketing: "Marketing", research: "Research", articles: "Articles", contact: "Contact" },
    sec: {
      projects: "These projects were built and delivered, and they keep evolving on their own 🚀",
      explore: "This is the explore section. It links to the rest of the pages.",
      contact: "You made it to the end! If you liked the site, this is where to reach out."
    },
    links: { about: "/", skills: "/skills/", marketing: "/marketing/", research: "/research/", research2: "", articles: "/articles/", contact: "/#contact", lang: "/ar/" },
    rn: ["PROMETHEUS", "Sovereign AI"],
    pageHi: { "/": "", "/skills/": "This is the skills section. Where to next?", "/marketing/": "This is the marketing section. Where to next?", "/articles/": "This is the articles section. Tap any title that interests you." }
  };


  var PT = AR ? {
    lang: "ده زرار اللغة. اضغط عليه والموقع يتحول للإنجليزي.",
    about: "ده التعريف السريع. انزل براحتك وهتلاقي الخبرات والمشاريع.",
    contact: "وصلنا! هنا طريقة التواصل.",
    ok: "تمام", back: "رجّعني"
  } : {
    lang: "This is the language switch. Tap it to flip to Arabic.",
    about: "This is the quick intro. Scroll on for experience and projects.",
    contact: "Here we are! This is how to get in touch.",
    ok: "Got it", back: "Back"
  };

  /* ---------- styles ---------- */
  var css = [
    ".sg,.sg *{box-sizing:border-box}",
    ".sg{position:fixed;inset:0;z-index:55;pointer-events:none;color:var(--text,#c5ccd3);font:14px/1.5 " + (AR ? "'Reem',system-ui,'Segoe UI',Tahoma,sans-serif" : "system-ui,'Segoe UI',Arial,sans-serif") + "}",
    ".sgc{position:fixed;left:0;top:0;pointer-events:none;will-change:transform}",
    ".sgc svg{display:block;width:100%;height:100%;overflow:visible;pointer-events:none}",
    ".sg-hit{position:absolute;left:33%;top:5%;width:34%;height:60%;min-width:48px;min-height:56px;border:0;background:transparent;border-radius:14px;cursor:pointer;pointer-events:auto;padding:0;-webkit-tap-highlight-color:transparent}",
    ".sg-hit:focus-visible{outline:2px solid var(--a,#d9c7a0);outline-offset:3px}",
    ".sgc .hh{fill:var(--bg,#0a0c0e);stroke:var(--bg,#0a0c0e);stroke-width:5;stroke-linejoin:round}",
    ".sgc .hf{fill:var(--head,#f4f0e8)}",
    ".sgc .lh{fill:none;stroke:var(--bg,#0a0c0e);stroke-width:13;stroke-linecap:round}",
    ".sgc .lf{fill:none;stroke:var(--head,#f4f0e8);stroke-width:8.5;stroke-linecap:round;vector-effect:non-scaling-stroke}",
    ".sgc .lh,.sgc .lf{vector-effect:non-scaling-stroke}",
    ".sgc .a,.sgc .hand{transition:transform .38s cubic-bezier(.3,1.4,.5,1)}",
    ".sgc .lg{transform-origin:0 0}",
    ".sgc .aw{transform-origin:0 0}",
    ".sgc .ey{fill:var(--head,#f4f0e8);stroke:var(--bg,#0a0c0e);stroke-width:5;paint-order:stroke;transform-box:fill-box;transform-origin:center;animation:sgblink 4.6s infinite}",
    ".sgc .pu{fill:var(--bg,#0a0c0e)}",
    ".sgc .mh{fill:none;stroke:var(--bg,#0a0c0e);stroke-width:11;stroke-linecap:round}",
    ".sgc .mo{fill:none;stroke:var(--head,#f4f0e8);stroke-width:4;stroke-linecap:round;transition:transform .2s;transform-box:fill-box;transform-origin:center}",
    ".sgc.happy .mo{transform:scale(1.4)}",
    ".sgc .in{transform-box:view-box;transform-origin:100px 150px;animation:sgbob 3.2s ease-in-out infinite}",
    ".sgc.walk .in,.sgc.run .in{animation:sgstep .4s ease-in-out infinite}",
    ".sgc.run .in{animation-duration:.24s}",
    ".sgc.hop .in{animation:sghop .55s ease-out 1}",
    ".sgc.walk .lL{animation:sgleg .4s ease-in-out infinite alternate}",
    ".sgc.walk .lR{animation:sgleg .4s ease-in-out infinite alternate-reverse}",
    ".sgc.run .lL{animation:sglegr .24s ease-in-out infinite alternate}",
    ".sgc.run .lR{animation:sglegr .24s ease-in-out infinite alternate-reverse}",
    ".sgc.hop .lg{animation:sgtuck .55s ease-out 1}",
    ".sgc.wave .aR .aw{animation:sgwv .5s ease-in-out 5 alternate}",
    ".sgc .hp{display:none}",
    ".sgc .pt .hp{display:inline}.sgc .pt .ho{display:none}",
    "@keyframes sgbob{50%{transform:translateY(-2px)}}",
    "@keyframes sgstep{50%{transform:translateY(-4px)}}",
    "@keyframes sghop{0%,100%{transform:translateY(0)}40%{transform:translateY(-34px)}}",
    "@keyframes sgtuck{0%,100%{transform:rotate(0)}40%{transform:rotate(0) scaleY(.7)}}",
    "@keyframes sgleg{from{transform:rotate(-26deg)}to{transform:rotate(26deg)}}",
    "@keyframes sglegr{from{transform:rotate(-42deg)}to{transform:rotate(42deg)}}",
    "@keyframes sgwv{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}",
    "@keyframes sgblink{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}",
    ".sg-panel{position:fixed;inset-inline-end:12px;bottom:calc(var(--sgh,110px) + 22px);width:min(92vw,350px);max-height:min(58vh,480px);display:flex;flex-direction:column;border:1px solid var(--line,#2a323a);border-radius:16px;background:var(--bg,#0a0c0e);box-shadow:0 14px 48px var(--shadow,rgba(0,0,0,.5));overflow:hidden;pointer-events:auto}",
    ".sg-panel[hidden],.sg-bub[hidden]{display:none}",
    ".sg-head{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--line,#2a323a);color:var(--head,#f4f0e8);font-weight:700}",
    ".sg-head span{flex:1}",
    ".sg-x{width:44px;height:44px;margin:-6px;border:0;background:none;color:var(--muted,#8a949e);font-size:22px;cursor:pointer;border-radius:10px}",
    ".sg-x:hover{color:var(--head,#f4f0e8)}",
    ".sg-log{flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:8px;overscroll-behavior:contain}",
    ".sg-m{max-width:88%;padding:9px 12px;border-radius:14px;background:var(--panel2,rgba(255,255,255,.06));color:var(--text,#c5ccd3);animation:sgi .25s ease-out}",
    "@keyframes sgi{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}",
    ".sg-m.me{align-self:flex-end;background:var(--a,#d9c7a0);color:var(--btn-ink,#0a0a08)}",
    ".sg-acts{display:flex;flex-wrap:wrap;gap:8px;padding:10px 12px 12px;border-top:1px solid var(--line,#2a323a)}",
    ".sg-b{min-height:44px;padding:0 14px;border-radius:999px;border:1px solid var(--line,#2a323a);background:transparent;color:var(--head,#f4f0e8);font:inherit;cursor:pointer;display:inline-flex;align-items:center;text-decoration:none}",
    ".sg-b:hover,.sg-b:focus-visible{border-color:var(--a,#d9c7a0)}",
    ".sg-b.pri{background:var(--a,#d9c7a0);color:var(--btn-ink,#0a0a08);border-color:transparent;font-weight:700}",
    ".sg-foot{padding:0 12px 10px;text-align:center}",
    ".sg-foot button{border:0;background:none;color:var(--muted,#8a949e);font:inherit;font-size:12px;cursor:pointer;text-decoration:underline;min-height:32px}",
    ".sg-bub{position:fixed;width:max-content;max-width:min(78vw,270px);display:flex;align-items:flex-start;gap:6px;padding:10px 12px;border:1px solid var(--line,#2a323a);border-radius:14px;background:var(--bg,#0a0c0e);color:var(--text,#c5ccd3);box-shadow:0 8px 28px var(--shadow,rgba(0,0,0,.5));pointer-events:auto;animation:sgi .3s ease-out;z-index:56}",
    ".sg-bub .t{border:0;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer;padding:0;min-height:24px}",
    ".sg-bub .c{border:0;background:none;color:var(--muted,#8a949e);font-size:18px;line-height:1;cursor:pointer;min-width:32px;min-height:32px;margin:-6px}",
    ".sg-bub .ok{border:1px solid var(--line,#2a323a);background:none;color:var(--head,#f4f0e8);font:inherit;border-radius:999px;padding:0 12px;min-height:32px;cursor:pointer;margin-inline-start:4px}",
    ".sg-bub button:focus-visible,.sg-foot button:focus-visible{outline:2px solid var(--a,#d9c7a0);outline-offset:2px}",
    ".sg-lit{outline:3px solid var(--a,#d9c7a0)!important;outline-offset:4px;border-radius:8px;animation:sgl 1s ease-in-out 3}",
    "@keyframes sgl{50%{outline-color:transparent}}",
    "@media (prefers-reduced-motion:reduce){.sgc *,.sg-lit,.sg-bub,.sg-m{animation:none!important}.sgc .a,.sgc .hand{transition:none!important}}",
    "@media print{.sg,.sg-bub{display:none}}"
  ].join("\n");
  var st = d.createElement("style"); st.textContent = css; d.head.appendChild(st);

  /* ---------- helpers ---------- */
  function el(tag, cls, txt) { var e = d.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function lit(node) {
    if (!node) return;
    node.classList.add("sg-lit"); setTimeout(function () { node.classList.remove("sg-lit"); }, 3500);
  }
  function langLink() { var m = d.querySelector("a.lang-m"); return (m && m.offsetParent) ? m : d.querySelector("a.lang"); }
  function onHome() { return P === "/" || P === "/ar/" || P === "/index.html" || P === "/ar/index.html"; }
  function vw() { return de.clientWidth || window.innerWidth; }
  function vh() { return window.innerHeight; }

  /* ---------- character (SVG built from the site logo) ---------- */
  var logoUrl = "";
  try { var m0 = /url\(\s*["']?([^"')]+)["']?\s*\)/.exec(getComputedStyle(de).getPropertyValue("--logo")); if (m0) logoUrl = m0[1]; } catch (e) {}
  var VBX = -45, VBY = -12, VBW = 290, VBH = 170, FOOT_Y = 150;
  function hand(c) {
    var o = '<g class="ho"><circle cx="8" cy="0" r="9"/><circle cx="17" cy="-6" r="4"/><circle cx="19" cy="0" r="4"/><circle cx="17" cy="6" r="4"/><circle cx="6" cy="-11" r="4.5"/></g>';
    var p = '<g class="hp"><circle cx="8" cy="0" r="9"/><rect x="12" y="-3.6" width="25" height="7.2" rx="3.6"/><circle cx="12" cy="7" r="4"/><circle cx="7" cy="9" r="4"/><circle cx="4" cy="-9" r="4.5"/></g>';
    return o + p;
  }
  function arm(side) {
    return '<g class="a a' + side + '"><g class="aw">' +
      '<g class="lm"><path class="lh" d="M0 0Q50 9 100 0"/></g><g class="hand hh">' + hand() + '</g>' +
      '<g class="lm"><path class="lf" d="M0 0Q50 9 100 0"/></g><g class="hand hf">' + hand() + '</g>' +
      '</g></g>';
  }
  function leg(side, hx) {
    var sx = side === "L" ? -1 : 1;
    return '<g transform="translate(' + hx + ' 104)"><g class="lg l' + side + '">' +
      '<path class="lh" d="M0 0Q' + (3 * sx) + ' 18 0 38"/><ellipse class="hh" cx="' + (6 * sx) + '" cy="42" rx="13" ry="7"/>' +
      '<path class="lf" d="M0 0Q' + (3 * sx) + ' 18 0 38"/><ellipse class="hf" cx="' + (6 * sx) + '" cy="42" rx="13" ry="7"/>' +
      '</g></g>';
  }
  var svg = '<svg viewBox="' + VBX + ' ' + VBY + ' ' + VBW + ' ' + VBH + '" focusable="false" aria-hidden="true"><g class="in">' +
    leg("L", 88) + leg("R", 112) +
    '<g transform="translate(60 70)">' + arm("L") + '</g><g transform="translate(140 70)">' + arm("R") + '</g>' +
    '<defs><mask id="sgm" maskUnits="userSpaceOnUse" x="50" y="0" width="100" height="126"><image href="' + logoUrl + '" x="50" y="0" width="100" height="125.3"/></mask></defs>' +
    '<rect x="50" y="0" width="100" height="125.3" fill="var(--head,#f4f0e8)" mask="url(#sgm)"/>' +
    '<ellipse class="ey" cx="92" cy="56.5" rx="4.4" ry="5"/><ellipse class="ey" cx="108" cy="56.5" rx="4.4" ry="5"/>' +
    '<circle class="pu pL" cx="92.4" cy="57" r="2.1"/><circle class="pu pR" cx="108.4" cy="57" r="2.1"/>' +
    '<path class="mh" d="M93 69q7 6.5 14 0"/><path class="mo" d="M93 69q7 6.5 14 0"/>' +
    '<circle class="shL" cx="60" cy="70" r="1" fill="none"/><circle class="shR" cx="140" cy="70" r="1" fill="none"/>' +
    '</g></svg>';

  var root = el("div", "sg"); root.setAttribute("dir", AR ? "rtl" : "ltr");
  var wrap = el("div", "sgc"); wrap.innerHTML = svg;
  var hit = el("button", "sg-hit"); hit.type = "button"; hit.setAttribute("aria-expanded", "false"); hit.setAttribute("aria-controls", "sg-panel"); hit.setAttribute("aria-label", L.name);
  wrap.appendChild(hit);
  var panel = el("div", "sg-panel"); panel.id = "sg-panel"; panel.hidden = true; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", L.name);
  var head = el("div", "sg-head"); head.appendChild(el("span", "", L.name));
  var xb = el("button", "sg-x", "×"); xb.type = "button"; xb.setAttribute("aria-label", L.close); head.appendChild(xb);
  var log = el("div", "sg-log"); log.setAttribute("role", "log"); log.setAttribute("aria-live", "polite");
  var acts = el("div", "sg-acts");
  var foot = el("div", "sg-foot"); var hb = el("button", "", L.hide); hb.type = "button"; foot.appendChild(hb);
  panel.appendChild(head); panel.appendChild(log); panel.appendChild(acts); panel.appendChild(foot);
  var bub = el("div", "sg-bub"); bub.hidden = true; bub.setAttribute("role", "status");
  root.appendChild(wrap); root.appendChild(bub);
  d.body.appendChild(root);

  var $ = function (s) { return wrap.querySelector(s); };
  var armEl = { L: $(".aL"), R: $(".aR") }, pu = [$(".pL"), $(".pR")];
  var W = 190, H = 111, SC = W / VBW;
  function size() {
    W = vw() < 600 ? 190 : 230; SC = W / VBW; H = W * VBH / VBW;
    wrap.style.width = W + "px"; wrap.style.height = H + "px"; root.style.setProperty("--sgh", H + "px");
  }
  size();
  var halfBody = function () { return 50 * SC; };

  /* arm pose: angle (deg, clockwise from +x), length (svg units), pointing finger or open hand */
  var armState = { L: [115, 34, 0], R: [65, 34, 0] };
  function setArm(side, ang, len, point) {
    armState[side] = [ang, len, point ? 1 : 0];
    var a = armEl[side], sh = side === "L" ? "60px 70px" : "140px 70px";
    a.style.transform = "rotate(" + ang + "deg)";
    var flip = Math.cos(ang * Math.PI / 180) < 0 ? -1 : 1;
    a.querySelectorAll(".lm").forEach(function (g) { g.style.transform = "scaleX(" + (len / 100) + ")"; g.style.transformOrigin = "0 0"; });
    a.querySelectorAll(".hand").forEach(function (g) { g.style.transform = "translate(" + len + "px,0) scaleY(" + flip + ")"; });
    a.classList.toggle("pt", !!point);
  }
  function restArms() { setArm("L", 115, 34, 0); setArm("R", 65, 34, 0); }
  restArms();

  /* movement */
  var pos = { x: 0, y: 0 }, moveTok = 0, moveT;
  function clampPos(x, y) {
    var hb = halfBody() + 4;
    return [Math.max(hb, Math.min(vw() - hb, x)), Math.max(H * ((FOOT_Y - VBY) / VBH) + 6, Math.min(vh() - 6, y))];
  }
  function place(x, y, ms) {
    var fx = W * (100 - VBX) / VBW, fy = H * (FOOT_Y + 3 - VBY) / VBH;
    wrap.style.transition = (RM || !ms) ? "none" : "transform " + ms + "ms cubic-bezier(.4,.1,.5,1)";
    wrap.style.transform = "translate(" + Math.round(x - fx) + "px," + Math.round(y - fy) + "px)";
    pos = { x: x, y: y };
  }
  function homePos() { var hb = halfBody() + 30 * SC; return AR ? [12 + hb, vh() - 8] : [vw() - 12 - hb, vh() - 8]; }
  function gait(c) { wrap.classList.remove("walk", "run"); if (c) wrap.classList.add(c); }
  function walkTo(x, y, cb) {
    var p = clampPos(x, y), dx = p[0] - pos.x, dy = p[1] - pos.y, dist = Math.sqrt(dx * dx + dy * dy), tok = ++moveTok;
    clearTimeout(moveT);
    if (RM || dist < 4) { place(p[0], p[1], 0); if (cb) cb(); return; }
    var fast = dist > 380, ms = Math.max(380, dist / (fast ? 560 : 260) * 1000);
    gait(fast ? "run" : "walk"); place(p[0], p[1], ms);
    moveT = setTimeout(function () { if (tok !== moveTok) return; gait(""); react("hop", 600); if (cb) cb(); }, ms + 40);
  }
  var rT = {};
  function react(c, ms) {
    if (RM && c !== "happy") return;
    wrap.classList.remove(c); void wrap.offsetWidth; wrap.classList.add(c);
    clearTimeout(rT[c]); rT[c] = setTimeout(function () { wrap.classList.remove(c); }, ms || 2000);
  }
  function wave() {
    setArm("R", -52, 40, 0); react("wave", 2700);
    setTimeout(function () { if (!pointing) restArms(); }, 2800);
  }

  /* eyes follow the pointer */
  var lookQ = null;
  function look(x, y) {
    if (lookQ) return; lookQ = requestAnimationFrame(function () {
      lookQ = null; var r = wrap.getBoundingClientRect(), cx = r.left + (100 - VBX) * SC, cy = r.top + (57 - VBY) * (H / VBH);
      var dx = x - cx, dy = y - cy, n = Math.sqrt(dx * dx + dy * dy) || 1, k = Math.min(2.2, n / 60 * 2.2);
      var tx = (dx / n * k).toFixed(2), ty = (dy / n * k).toFixed(2);
      pu.forEach(function (p) { p.style.transform = "translate(" + tx + "px," + ty + "px)"; });
    });
  }
  d.addEventListener("pointermove", function (e) { look(e.clientX, e.clientY); }, { passive: true });

  /* ---------- panel and bubble ---------- */
  var pointing = false, wasOpen = false, nudges = 0, shown = {}, lastBub = 0, opened = false, bubT, retT;
  function isOpen() { return !panel.hidden; }
  function say(txt, me) { var m = el("div", "sg-m" + (me ? " me" : ""), txt); log.appendChild(m); log.scrollTop = log.scrollHeight; }
  function btn(txt, fn, pri, href) {
    var b = href ? el("a", "sg-b" + (pri ? " pri" : ""), txt) : el("button", "sg-b" + (pri ? " pri" : ""), txt);
    if (href) { b.href = href; b.addEventListener("click", function () { track("guide_link", { to: href, lang: AR ? "ar" : "en" }); }); }
    else { b.type = "button"; b.addEventListener("click", fn); }
    return b;
  }
  function setActs(list) { acts.textContent = ""; list.forEach(function (b) { acts.appendChild(b); }); }
  function hideBub() { bub.hidden = true; bub.textContent = ""; clearTimeout(bubT); }
  function placeBub() {
    var r = wrap.getBoundingClientRect(), headY = r.top + (0 - VBY) * (H / VBH), cx = r.left + (100 - VBX) * SC, bw = bub.offsetWidth, bh = bub.offsetHeight;
    var x = Math.max(8, Math.min(vw() - bw - 8, cx - bw / 2));
    var y = headY < vh() * 0.4 ? r.top + H * 0.97 + 8 : headY - bh - 10;
    y = Math.max(8, Math.min(vh() - bh - 8, y));
    bub.style.left = Math.round(x) + "px"; bub.style.top = Math.round(y) + "px";
  }
  function showBub(txt, opts) {
    opts = opts || {}; bub.textContent = ""; clearTimeout(bubT);
    var t = el("button", "t", txt); t.type = "button";
    t.addEventListener("click", function () { hideBub(); });
    bub.appendChild(t);
    if (opts.ok) { var ok = el("button", "ok", opts.ok); ok.type = "button"; ok.addEventListener("click", opts.onOk); bub.appendChild(ok); }
    else { var c = el("button", "c", "×"); c.type = "button"; c.setAttribute("aria-label", L.close); c.addEventListener("click", function () { hideBub(); S.set("guide_min", "1"); track("guide_nudge_dismiss", { key: opts.key || "x" }); }); bub.appendChild(c); var hh = el("button", "ok", L.hide); hh.type = "button"; hh.addEventListener("click", function () { S.set("guide_hidden", "1"); track("guide_hide", { lang: AR ? "ar" : "en" }); root.remove(); bub.remove(); }); bub.appendChild(hh); }
    bub.hidden = false; placeBub();
    if (opts.ms) bubT = setTimeout(function () { if (opts.onEnd) opts.onEnd(); else hideBub(); }, opts.ms);
  }
  function nudge(txt, key, pointAtNode) {
    if (isOpen() || pointing) { if (isOpen()) say(txt); return; }
    if (S.get("guide_min") === "1" || nudges >= 3 || Date.now() - lastBub < 8000) return;
    nudges++; lastBub = Date.now(); track("guide_nudge_shown", { key: key || "x" });
    if (pointAtNode) { showAt(pointAtNode, txt, { ms: 6000, key: key }); return; }
    react("hop", 600); showBub(txt, { key: key, ms: 9000 });
  }
  function openPanel(src) {
    hideBub(); if (pointing) release(true);
    panel.hidden = false; hit.setAttribute("aria-expanded", "true"); hit.setAttribute("aria-label", L.close);
    if (!opened) { opened = true; if (!log.childNodes.length) say(L.pageHi[P] || L.hello); menu(); }
    wave(); track("guide_open", { lang: AR ? "ar" : "en", source: src || "button", page: P });
    S.set("guide_seen", "1");
  }
  function closePanelQuiet() { panel.hidden = true; hit.setAttribute("aria-expanded", "false"); hit.setAttribute("aria-label", L.open); }
  function closePanel() { closePanelQuiet(); track("guide_close", { lang: AR ? "ar" : "en" }); S.set("guide_min", "1"); restArms(); hit.focus(); }

  /* point at a real element: walk there, aim an arm at it, speak, then go home */
  function showAt(node, text, o) {
    o = o || {}; if (!node) return;
    clearTimeout(retT); wasOpen = isOpen() || wasOpen; closePanelQuiet(); hideBub(); pointing = true;
    try { node.scrollIntoView({ block: "center", inline: "center", behavior: RM ? "auto" : "smooth" }); } catch (e) {}
    setTimeout(function () {
      var r = node.getBoundingClientRect(), tx = r.left + r.width / 2, ty = r.top + r.height / 2, x, y;
      var top = r.top < vh() * 0.5;
      x = tx; y = top ? r.bottom + 16 + H * 0.95 : r.top - 14;
      var p = clampPos(x, y);
      walkTo(p[0], p[1], function () {
        var c = wrap.getBoundingClientRect(), k = H / VBH, side = tx < c.left + (100 - VBX) * SC ? "L" : "R";
        var sx = c.left + ((side === "L" ? 60 : 140) - VBX) * SC, sy = c.top + (70 - VBY) * k;
        var ex = Math.max(r.left, Math.min(tx, r.right)), ey = Math.max(r.top, Math.min(ty, r.bottom));
        var dx = ex - sx, dy = ey - sy, dist = Math.sqrt(dx * dx + dy * dy);
        var ang = Math.atan2(dy, dx) * 180 / Math.PI, len = Math.max(34, Math.min(300, (dist - 22) / SC));
        setArm(side === "L" ? "R" : "L", side === "L" ? 65 : 115, 34, 0);
        setArm(side, ang, len, 1); lit(node); react("hop", 600);
        showBub(text, { ok: PT.ok, onOk: function () { release(true); }, ms: o.ms || 7000, onEnd: function () { release(true); } });
        track("guide_point", { target: o.key || "el", lang: AR ? "ar" : "en" });
      });
    }, RM ? 30 : 650);
  }
  function release(reopen) {
    if (!pointing) return; pointing = false; hideBub(); restArms();
    var h = homePos(); walkTo(h[0], h[1], function () {
      if (reopen && wasOpen) { wasOpen = false; panel.hidden = false; hit.setAttribute("aria-expanded", "true"); hit.setAttribute("aria-label", L.close); }
      wasOpen = false;
    });
  }

  /* ---------- scripted flow ---------- */
  function menu() {
    var c = L.chips;
    setActs([
      btn(c.tour, function () { choose("tour"); }, true),
      btn(c.lang, function () { choose("lang"); }),
      btn(c.skills, function () { choose("skills"); }),
      btn(c.research, function () { choose("research"); }),
      btn(c.articles, function () { choose("articles"); }),
      btn(c.contact, function () { choose("contact"); })
    ]);
  }
  function back() { return btn(L.again, menu); }
  function choose(k) {
    track("guide_choice", { topic: k, lang: AR ? "ar" : "en", page: P });
    react("hop", 600); say(L.chips[k], true);
    if (k === "tour") { S.set("guide_tour", "0", 1); return tour(0); }
    if (k === "lang") {
      var ll = langLink(); say(L.lang);
      setActs([btn(L.langBtn, null, true, (ll && ll.getAttribute("href")) || L.links.lang), back()]);
      if (ll) showAt(ll, PT.lang, { key: "lang" }); return;
    }
    if (k === "skills") { say(L.skills); return setActs([btn(L.chips.skills, null, true, L.links.skills), back()]); }
    if (k === "articles") { say(L.articles); return setActs([btn(L.chips.articles, null, true, L.links.articles), back()]); }
    if (k === "research") {
      say(L.research); var l = [btn(L.rn[0], null, true, L.links.research)];
      l.push(btn(L.rn[1], null, true, L.links.research2 || "/research/sovereign-ai/"));
      l.push(back()); return setActs(l);
    }
    if (k === "contact") {
      say(L.contact); var home = onHome() && d.getElementById("contact");
      if (home) { setActs([back()]); showAt(d.querySelector("#contact h2") || home, PT.contact, { key: "contact" }); return; }
      return setActs([btn(L.chips.contact, null, true, L.links.contact), back()]);
    }
  }
  function tour(i) {
    var s = L.steps[i]; if (!s) { say(L.done); react("happy", 4000); wave(); S.set("guide_tour", "", 1); return setActs([back()]); }
    say(s[1]); gait("walk"); setTimeout(function () { gait(""); }, 1500); S.set("guide_tour", String(i), 1);
    var key = s[0], href = L.links[key], list = [];
    if (key === "about" && onHome()) {
      list.push(btn(L.next, function () { track("guide_tour_next", { step: key }); tour(i + 1); }, true));
      var ab = d.querySelector("#about h2") || d.getElementById("about"); if (ab) showAt(ab, PT.about, { key: "about", ms: 6000 });
    } else {
      list.push(btn(L.openIt + " · " + L.stepName[key], null, true, href));
      list.push(btn(L.next, function () { track("guide_tour_next", { step: key }); tour(i + 1); }));
    }
    list.push(btn(L.skip, function () { S.set("guide_tour", "", 1); say(L.done); setActs([back()]); }));
    setActs(list); track("guide_tour_step", { step: key });
  }
  function resumeTour() {
    var t = S.get("guide_tour", 1); if (t === null || t === "") return false;
    var n = parseInt(t, 10) + 1; if (isNaN(n) || !L.steps[n]) { S.set("guide_tour", "", 1); return false; }
    opened = true; panel.hidden = false; hit.setAttribute("aria-expanded", "true");
    say(L.tourOn + " " + L.stepName[L.steps[n][0]]); tour(n); return true;
  }

  /* ---------- events ---------- */
  hit.addEventListener("click", function () { if (pointing) return release(true); react("hop", 600); wave(); track("guide_poke", { lang: AR ? "ar" : "en" }); });
      d.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (pointing) release(true); else if (isOpen() && root.contains(d.activeElement)) closePanel();
  });
  d.addEventListener("click", function (e) {
    var t = e.target; if (!t || !t.closest || root.contains(t) || bub.contains(t)) return;
    if (t.closest("a,button,summary")) { react("hop", 600); look(e.clientX, e.clientY); }
  }, true);

  var mode = d.getElementById("mode");
  if (mode) mode.addEventListener("click", function () { track("guide_theme_toggle"); });
  var ll0 = langLink();
  if (ll0) ll0.addEventListener("click", function () { track("guide_lang_switch", { from: AR ? "ar" : "en" }); });

  if ("IntersectionObserver" in window && onHome()) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var id = e.target.id; if (!e.isIntersecting || shown[id]) return; shown[id] = 1;
        if (L.sec[id]) nudge(L.sec[id], "sec_" + id, null);
        io.unobserve(e.target);
      });
    }, { threshold: 0.45 });
    ["projects", "explore", "contact"].forEach(function (id) { var n = d.getElementById(id); if (n) io.observe(n); });
  }

  var rz;
  window.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(function () { size(); if (!pointing) { var h = homePos(); place(h[0], h[1], 0); } }, 150); });

  /* gentle roaming near home when idle */
  if (!RM) setInterval(function () {
    if (d.hidden || pointing || isOpen() || !bub.hidden) return;
    var h = homePos(), dir = AR ? 1 : -1, off = Math.random() < 0.35 ? 0 : (40 + Math.random() * 130) * dir;
    walkTo(h[0] + off, h[1]);
    if (Math.random() < 0.4) setTimeout(function () { if (!pointing && !isOpen()) wave(); }, 1800);
  }, 15000);

  /* ---------- tiny tour-guide lines: react to taps, no buttons, no menu ---------- */
  var TIPS = AR ? {
    home: "الرئيسية! رجعنا لأول الحكاية 🏠",
    about: "نبذة سريعة، تعارف على الماشي 👋",
    experience: "الخبرات، رحلة الشغل خطوة خطوة ✨",
    projects: "المشاريع! اتنفذت واتسلمت ولسه بتتطور 🚀",
    contact: "التواصل، قول أهلاً وماتتكسفش 👋",
    skills: "المهارات، شنطة العدة كلها 🧰",
    marketing: "التسويق والاستراتيجية، فكرة وخطة وتنفيذ 📈",
    research: "الأبحاث، أفكار على نار هادية 🔬",
    prometheus: "بروميثيوس، اتجاه بحثي لسه في التطوير 🔥",
    sovereign: "الذكاء الاصطناعي السيادي، اتجاه بحثي لسه بيتطور 🧠",
    articles: "المقالات، عنوان ولينك وتوصل للأصل 📰",
    press: "ملف الصحافة، كل المعلومات في مكان واحد 🗂️",
    lang: "غيّر اللغة براحتك، عربي وإنجليزي 🌍",
    theme: "فاتح ولا داكن؟ الاتنين حلوين 🌗",
    mail: "إيميل التواصل! هيفتحلك تطبيق البريد ✉️",
    wa: "واتساب، أسرع طريق للكلام 💬",
    tg: "تيليجرام، رسالة على طول 📨",
    linkedin: "لينكدإن، الجانب المهني، في تاب جديد 💼",
    instagram: "إنستجرام، لمحة أخف 📸",
    facebook: "فيسبوك، صفحته الشخصية 👍",
    upwork: "أب وورك، بروفايل العمل الحر 💻",
    freelancer: "فريلانسر، بروفايل تاني للعمل الحر 💻",
    guru: "جورو، بروفايل على منصة العمل الحر 💻",
    khamsat: "خمسات، الخدمات بالعربي 🇪🇬",
    wuzzuf: "وظّف، البروفايل الوظيفي 💼",
    ext: "لينك خارجي، رحلة قصيرة وراجع 🚀",
    btn: "ضغطة حلوة 👌",
    card: "كارت حلو، كمّل قراية 😄",
    postlink: "بيفتحلك البوست الأصلي في تاب جديد 📰",
    nav: "يلا بينا! 🧭"
  } : {
    home: "Home! Back to where it all starts 🏠",
    about: "A quick intro, just a friendly hello 👋",
    experience: "Experience, the work journey step by step ✨",
    projects: "Projects! Built, delivered and still evolving 🚀",
    contact: "Contact. Say hi, don't be shy 👋",
    skills: "Skills, the whole toolbox 🧰",
    marketing: "Marketing and strategy: idea, plan, action 📈",
    research: "Research, ideas on a slow simmer 🔬",
    prometheus: "PROMETHEUS, a research direction still in development 🔥",
    sovereign: "Sovereign AI, a research direction still taking shape 🧠",
    articles: "Articles, a title and a link to the original 📰",
    press: "Press kit, all the info in one place 🗂️",
    lang: "Switch language anytime, English or Arabic 🌍",
    theme: "Light or dark? Both look good 🌗",
    mail: "Contact email! Opens your mail app ✉️",
    wa: "WhatsApp, the quickest way to chat 💬",
    tg: "Telegram, a message straight away 📨",
    linkedin: "LinkedIn, the professional side, in a new tab 💼",
    instagram: "Instagram, a lighter peek 📸",
    facebook: "Facebook, his personal page 👍",
    upwork: "Upwork, the freelance profile 💻",
    freelancer: "Freelancer, another freelance profile 💻",
    guru: "Guru, a freelance platform profile 💻",
    khamsat: "Khamsat, services in Arabic 🇪🇬",
    wuzzuf: "Wuzzuf, the job profile 💼",
    ext: "An outside link, a quick trip and back 🚀",
    btn: "Nice tap 👌",
    card: "Nice card, keep reading 😄",
    postlink: "Opens the original post in a new tab 📰",
    nav: "Off we go! 🧭"
  };
  var tipEl = el("div", "sg-tip"); tipEl.setAttribute("role", "status"); tipEl.setAttribute("aria-live", "polite"); tipEl.hidden = true;
  d.body.appendChild(tipEl);
  var tipT, tipLast = "", tipAt = 0;
  (function () {
    var s = d.createElement("style");
    s.textContent = ".sg-tip{position:fixed;z-index:2147482000;max-width:min(62vw,210px);padding:5px 10px;border:1px solid var(--line,#2a323a);border-radius:12px;background:var(--bg,#0a0c0e);color:var(--head,#f4f0e8);font:12px/1.35 var(--sans,system-ui,sans-serif);pointer-events:none;opacity:0;transition:opacity .25s;box-shadow:0 6px 18px rgba(0,0,0,.28)}.sg-tip[hidden]{display:none}.sg-tip.on{opacity:.96}@media print{.sg-tip{display:none}}";
    d.head.appendChild(s);
  })();
  function placeTip() {
    var k = H / VBH, top0 = pos.y - H * (FOOT_Y + 3 - VBY) / VBH, headY = top0 + (0 - VBY) * k, cx = pos.x, bw = tipEl.offsetWidth, bh = tipEl.offsetHeight;
    var x = AR ? Math.max(8, Math.min(vw() - bw - 8, cx - 20)) : Math.max(8, Math.min(vw() - bw - 8, cx - bw + 20));
    var y = headY - bh - 6; if (y < 8) y = top0 + H * 0.97 + 6;
    tipEl.style.left = Math.round(x) + "px"; tipEl.style.top = Math.round(Math.max(8, Math.min(vh() - bh - 8, y))) + "px";
  }
  function tip(key, how, raw) {
    var txt = raw || TIPS[key]; if (!txt || pointing || !bub.hidden) return;
    if (key + (raw || "") === tipLast && Date.now() - tipAt < 700) return;
    tipLast = key + (raw || ""); tipAt = Date.now(); clearTimeout(tipT);
    tipEl.textContent = txt; tipEl.hidden = false; tipEl.classList.remove("on"); placeTip();
    requestAnimationFrame(function () { tipEl.classList.add("on"); });
    react("hop", 600);
    tipT = setTimeout(function () { tipEl.classList.remove("on"); setTimeout(function () { tipEl.hidden = true; }, 300); }, Math.min(5200, 1800 + txt.length * 40));
    track("guide_tip", { key: raw ? "dyn" : key, how: how || "click", lang: AR ? "ar" : "en" });
  }
  var LEAD = AR ? ["جوّه الكارت: ", "بصّة سريعة: ", "ملخصها: "] : ["Peek inside: ", "Quick look: ", "In here: "];
  var leadI = 0;
  function clean(t) { return (t || "").replace(/\s+/g, " ").trim(); }
  function trunc(t, n) { t = clean(t); if (t.length <= n) return t; var c = t.slice(0, n), i = c.lastIndexOf(" "); return (i > n * 0.6 ? c.slice(0, i) : c).replace(/[\s,.:;\u060C-]+$/, "") + "…"; }
  function firstSentence(t) { t = clean(t); var m = /^(.+?[.!?\u061F])(\s|$)/.exec(t); return m ? m[1] : t; }
  function cardLine(card) {
    var h = card.querySelector("h1,h2,h3,h4"), title = h ? clean(h.textContent) : "";
    var ps = card.querySelectorAll("p"), body = "";
    for (var i = 0; i < ps.length; i++) {
      var c = ps[i].className || "";
      if (/stack|status|note/.test(c) || ps[i].querySelector("a")) continue;
      body = clean(ps[i].textContent); if (body) break;
    }
    var lead = LEAD[leadI++ % LEAD.length];
    if (!title && !body) return "";
    if (card.parentNode && card.closest("main") && !body) return (AR ? "بوست مكتوب: " : "A post: ") + "\u00AB" + trunc(title, 70) + "\u00BB 📰";
    var t = title ? trunc(title, 40) : "", b = body ? trunc(firstSentence(body), title ? 65 : 90) : "";
    return lead + (t && b ? t + " — " + b : t || b);
  }
  function labelOf(n) { return trunc(n.getAttribute("aria-label") || n.textContent, 40); }
  var dynLine = "";
  function norm(p) { p = p.replace(/^\/ar(?=\/|$)/, ""); return p === "" ? "/" : p; }
  function keyFor(n) {
    if (n.id === "mode" || (n.closest && n.closest("#mode"))) return "theme";
    var a = n.closest ? n.closest("a[href]") : null;
    if (a) {
      if (a.classList.contains("lang") || a.classList.contains("lang-m")) return "lang";
      var h = a.getAttribute("href") || "";
      if (/^mailto:/i.test(h)) return "mail";
      var u; try { u = new URL(a.href, location.href); } catch (e) { return "btn"; }
      if (u.origin !== location.origin) {
        if (a.closest(".card")) return "postlink";
        var H2 = u.hostname.replace(/^www\./, "");
        if (H2 === "wa.me") return "wa"; if (H2 === "t.me") return "tg";
        var m = /(linkedin|instagram|facebook|upwork|freelancer|guru|khamsat|wuzzuf)\./.exec(H2 + ".");
        if (m) return m[1]; var lb = labelOf(a); if (lb) { dynLine = AR ? "\u00AB" + lb + "\u00BB، رحلة قصيرة وراجع 🚀" : "\u201C" + lb + "\u201D, a quick trip out and back 🚀"; return "dyn"; } return "ext";
      }
      var path = norm(u.pathname), hash = u.hash.replace("#", "");
      if (hash && (path === norm(location.pathname) || path === "/")) { if (TIPS[hash]) return hash; }
      if (path === "/") return "home";
      if (path.indexOf("/skills") === 0) return "skills";
      if (path.indexOf("/marketing") === 0) return "marketing";
      if (path.indexOf("/research/prometheus") === 0) return "prometheus";
      if (path.indexOf("/research/sovereign") === 0) return "sovereign";
      if (path.indexOf("/research") === 0) return "research";
      if (path.indexOf("/articles") === 0) return "articles";
      if (path.indexOf("/press") === 0) return "press";
      var lb2 = labelOf(a); if (lb2) { dynLine = AR ? "\u00AB" + lb2 + "\u00BB، يلا بينا! 🧭" : "\u201C" + lb2 + "\u201D, off we go! 🧭"; return "dyn"; }
      return "nav";
    }
    if (n.closest && n.closest("button,summary,[role=button]")) {
      var bt = n.closest("button,summary,[role=button]"), bl = labelOf(bt);
      if (bl && bl.length > 1) { dynLine = AR ? "\u00AB" + bl + "\u00BB، اختيار حلو 👌" : "\u201C" + bl + "\u201D, good pick 👌"; return "dyn"; }
      return "btn";
    }
    var chip = n.closest && n.closest(".chips li");
    if (chip) { dynLine = AR ? "\u00AB" + trunc(chip.textContent, 40) + "\u00BB، من شنطة العدة 🧰" : "\u201C" + trunc(chip.textContent, 40) + "\u201D, from the toolbox 🧰"; return "dyn"; }
    var cd = n.closest && n.closest(".card");
    if (cd) { var cl = cardLine(cd); if (cl) { dynLine = cl; return "dyn"; } return "card"; }
    return "";
  }
  d.addEventListener("click", function (e) {
    var t = e.target; if (!t || !t.closest || root.contains(t) || bub.contains(t) || tipEl.contains(t)) return;
    var k = keyFor(t); if (!k) return;
    if (pointing) release(false);
    var a = t.closest("a[href]"), leaves = false;
    if (a && !a.target && !/^(mailto|tel):/i.test(a.getAttribute("href") || "")) {
      try { var u2 = new URL(a.href, location.href); leaves = u2.origin === location.origin && (u2.pathname !== location.pathname) ; } catch (x) {}
    }
    var raw = k === "dyn" ? dynLine : "";
    if (leaves) { try { sessionStorage.setItem("guide_arrive", raw ? "~" + raw : k); } catch (x) {} }
    tip(k, "click", raw);
  }, true);
  try {
    var arr = sessionStorage.getItem("guide_arrive");
    if (arr) { sessionStorage.removeItem("guide_arrive"); setTimeout(function () { if (arr.charAt(0) === "~") tip("dyn", "arrive", arr.slice(1)); else tip(arr, "arrive"); }, 1900); }
  } catch (x) {}

  /* one self-started recommendation per visit: show where the language switch is */
  function suggestLang() {
    if (S.get("guide_min") === "1" || S.get("guide_langtip", 1) === "1") return;
    setTimeout(function () {
      if (pointing || S.get("guide_min") === "1") return;
      var ll = langLink(); if (!ll || !ll.offsetParent) return;
      S.set("guide_langtip", "1", 1); lastBub = Date.now();
      track("guide_nudge_shown", { key: "lang" });
      showAt(ll, PT.lang, { key: "lang", ms: 7000 });
    }, 3200);
  }
  /* ---------- start: walk in from the edge, wave, offer a tour ---------- */
  var h0 = homePos();
  place(AR ? -W : vw() + W * 0.4, h0[1], 0);
  setTimeout(function () {
    walkTo(h0[0], h0[1], function () {
      S.set("guide_tour", "", 1);
      wave();
      suggestLang();
    });
  }, 700);
})();
