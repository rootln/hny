(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const root = document.documentElement; root.classList.add("js");
if (navigator.userAgentData?.brands?.some(b => /Chromium/.test(b.brand))) root.classList.add("lg");
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
const HEART = "M12 21S3 14.5 3 8.6A4.9 4.9 0 0 1 12 6a4.9 4.9 0 0 1 9 2.6C21 14.5 12 21 12 21z";

/* ---------- Sky colours, taken from each month's own photos ---------- */
const SKY = {
  news: ["#17123f", "#47226e", "#0b0920"], cool: ["#152436", "#2c4a63", "#090f18"], inv: ["#10264d", "#5a3fb0", "#080d22"],
  vow: ["#3d1147", "#a12a6b", "#170722"], roll: ["#2b0f45", "#b93a6c", "#10061f"],
  jan: ["#5a1220", "#b22a34", "#260810"], feb: ["#232b33", "#4a5a63", "#101418"], mar: ["#4a2416", "#a85c32", "#1e0d07"],
  apr: ["#2a1f5c", "#6b42c9", "#110b2b"], bday: ["#3a0d24", "#8e2450", "#17040e"], may: ["#1f3d1c", "#5c8a2c", "#0b190a"],
  jun: ["#1d3350", "#b9683a", "#0c1626"], jul: ["#1f3a3a", "#4f7a71", "#0c1818"], aug: ["#571650", "#b84f9d", "#22081f"],
  ggv: ["#101218", "#232838", "#07080b"], sep: ["#26301c", "#66743a", "#0e130a"], oct: ["#1b2430", "#41566e", "#0a0e14"],
  nov: ["#4a1d08", "#c96a1c", "#1a0802"], dec: ["#33190f", "#7d4a2c", "#120806"], dawn: ["#f7b69a", "#ffdf9e", "#c98aa8"]
};
const tint = k => SKY[k] && SKY[k].forEach((c, i) => root.style.setProperty("--c" + (i + 1), c));

/* ---------- Stardust ---------- */
const cv = $("#dust"), cx = cv.getContext("2d"); let W, H, D, parts = [], stars = [];
const COL = ["#ffd27a", "#fff6e9", "#ff9dbb", "#ffe9b8"];
const sprite = COL.map(c => { const s = document.createElement("canvas"); s.width = s.height = 48; const g = s.getContext("2d");
  const r = g.createRadialGradient(24, 24, 0, 24, 24, 24); r.addColorStop(0, c); r.addColorStop(.18, c + "88"); r.addColorStop(1, c + "00");
  g.fillStyle = r; g.fillRect(0, 0, 48, 48); g.fillStyle = "#fff"; g.beginPath();
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, q = i % 2 ? 2.4 : 17; g.lineTo(24 + Math.cos(a) * q, 24 + Math.sin(a) * q); } g.fill(); return s; });
function size() { D = Math.min(devicePixelRatio || 1, 1.75); W = innerWidth; H = innerHeight; cv.width = W * D; cv.height = H * D;
  stars = Array.from({ length: Math.min(55, W / 13) }, () => ({ x: Math.random() * W, y: Math.random() * H, s: 3 + Math.random() * 8, p: Math.random() * 6.3, v: .4 + Math.random() })); }
size(); addEventListener("resize", size);
const puff = (x, y, n, pow, o = {}) => { if (calm) return; for (let i = 0; i < n && parts.length < 420; i++) { const a = Math.random() * 6.283, v = pow * (.25 + Math.random());
  parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (o.up || 0), l: 1, d: o.d || .012 + Math.random() * .016, s: (o.s || 8) + Math.random() * 13, c: Math.random() * 4 | 0, r: Math.random() * 6 }); } };
let last = 0;
function draw(t) { requestAnimationFrame(draw); if (document.hidden) return; const k = Math.min((t - last) / 16.7, 3); last = t;
  cx.setTransform(D, 0, 0, D, 0, 0); cx.clearRect(0, 0, W, H); cx.globalCompositeOperation = "lighter";
  for (const s of stars) { cx.globalAlpha = .14 + .3 * (1 + Math.sin(t / 1000 * s.v + s.p)) / 2; cx.drawImage(sprite[1], s.x, s.y, s.s, s.s); }
  parts = parts.filter(p => (p.l -= p.d * k) > 0);
  for (const p of parts) { p.x += p.vx * k; p.y += p.vy * k; p.vy += .045 * k; p.vx *= .985; p.vy *= .985; const z = p.s * (.4 + p.l * .7);
    cx.globalAlpha = Math.min(1, p.l * 1.5) * (.7 + .3 * Math.sin(t / 60 + p.r)); cx.drawImage(sprite[p.c], p.x - z / 2, p.y - z / 2, z, z); } }
if (!calm) requestAnimationFrame(draw);
let lx = 0, ly = 0;
const trail = (x, y) => { if (Math.hypot(x - lx, y - ly) > 9) { puff(x, y, 2, .8); lx = x; ly = y; } };
addEventListener("pointermove", e => trail(e.clientX, e.clientY), { passive: true });
addEventListener("touchmove", e => trail(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
addEventListener("pointerdown", e => puff(e.clientX, e.clientY, 21, 3.4), { passive: true });

/* ---------- 1. News typewriter ---------- */
const typed = $("#typed"), mood = $("#mood"), detail = $("#detail"), box = $(".news-box"); let step = -1, timer;
function news(i) { if (i === step) return; const first = step < 0; step = i; const n = NEWS[i]; clearTimeout(timer);
  detail.classList.remove("on"); $("#hint").style.opacity = i ? 0 : 1; tint(n.bad ? "cool" : "news");
  gsap.to(box, { opacity: 0, y: "-=13", duration: first ? 0 : .28, overwrite: true, onComplete() {
    gsap.set(box, { y: innerHeight * -.06 }); box.classList.toggle("is-bad", !!n.bad); mood.textContent = n.mood || ""; typed.textContent = ""; detail.textContent = n.detail;
    gsap.to(box, { opacity: 1, duration: .5 }); let c = 0; const ch = [...n.text];
    const go = () => { if (calm) c = ch.length; typed.textContent = ch.slice(0, ++c).join(""); if (c < ch.length) timer = setTimeout(go, /[.,]/.test(ch[c - 1]) ? 210 : 24 + Math.random() * 26); else detail.classList.add("on"); };
    timer = setTimeout(go, 160); } }); }
news(0);
ScrollTrigger.create({ trigger: "#news", start: "top top", end: "bottom bottom", onUpdate: s => news(Math.min(NEWS.length - 1, s.progress * NEWS.length | 0)) });

/* ---------- 2. Inventions fly towards you ---------- */
$("#cards").innerHTML = INVENTIONS.map(v => `<div class="inv glass"><b>${v.big}</b><p>${v.text}</p></div>`).join("");
const scrub = (sel, extra) => gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: sel, start: "top top", end: "bottom bottom", scrub: 1, ...extra } });
const tz = scrub("#inv", { start: "top 45%" });
tz.fromTo(".depth-title", { scale: .55, opacity: 0 }, { scale: 1, opacity: 1, duration: 1, ease: "power2.out" }).to(".depth-title", { scale: 3.4, opacity: 0, duration: 1, ease: "power2.in" }, "+=.5");
$$(".inv").forEach((c, i) => { const dir = i % 2 ? 1 : -1;
  tz.fromTo(c, { scale: .24, opacity: 0, xPercent: dir * 34, rotationY: dir * 26 }, { scale: 1, opacity: 1, xPercent: 0, rotationY: 0, duration: 1, ease: "power2.out" }, 2 + i * 1.75)
    .to(c, { scale: 2.6, opacity: 0, xPercent: dir * -21, duration: .9, ease: "power2.in" }, 2 + i * 1.75 + 1.65); });

/* ---------- 3. The vow ---------- */
$$(".words").forEach(p => p.innerHTML = p.textContent.split(" ").map(w => `<span${/^(love|you|more\.)$/.test(w) && p.matches(".vow-3") ? ' class="hot"' : ""}>${w}</span>`).join(" "));
const tv = scrub("#vow", { start: "top 40%" }), inn = { opacity: 0, y: 34, rotation: 5 }, on = { opacity: 1, y: 0, rotation: 0, stagger: .12, duration: .5, ease: "power2.out" };
tv.fromTo(".vow-1 span", inn, on).to(".vow-1 span", { opacity: 0, scale: .6, y: -55, stagger: .05, duration: .5 }, "+=.7")
  .fromTo(".vow-2 span", inn, on).to(".vow-2", { opacity: 0, scale: 1.5, duration: .6 }, "+=.8")
  .fromTo(".vow-3 span", inn, { ...on, stagger: .1 }).fromTo(".count", { opacity: 0, y: 55 }, { opacity: 1, y: 0, duration: .6 }, "-=.3").to({}, { duration: .9 });
const t0 = +new Date(TOGETHER_SINCE), secs = $("#secs"), nf = new Intl.NumberFormat("en-IN");
const tick = () => secs.textContent = nf.format(Math.floor((Date.now() - t0) / 1000)); tick(); setInterval(tick, 1000);

/* ---------- 4. 2026 to 2027 ---------- */
let burst = false;
const boom = () => { if (burst) return; burst = true; [[.5, .4], [.2, .3], [.8, .28], [.35, .62], [.66, .6]].forEach(([x, y], i) => setTimeout(() => puff(W * x, H * y, 68, 7.5, { d: .008 }), i * 230)); };
const ty = scrub("#roll", { start: "top 40%" });
ty.fromTo(".first", { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: .8 }).to(".first", { opacity: 0, y: -55, duration: .6 }, "+=.6")
  .fromTo(".year", { opacity: 0, scale: .7 }, { opacity: 1, scale: 1, duration: 1, ease: "power2.out" })
  .to(".six", { opacity: .3, yPercent: -21, duration: 1.3 }, "+=.4").to(".six", { opacity: 0, yPercent: -100, duration: .9 })
  .fromTo(".seven", { yPercent: 105, opacity: .2 }, { yPercent: 0, opacity: 1, duration: 1.4, ease: "back.out(1.25)" }, "-=.9")
  .add(() => boom()).fromTo(".hny", { opacity: 0, y: 55, scale: .9 }, { opacity: 1, y: 0, scale: 1, duration: .8, ease: "power2.out" }, "-=.2").to({}, { duration: 1.1 });
ScrollTrigger.create({ trigger: "#roll", start: "top bottom", onLeaveBack: () => burst = false });

/* ---------- 5. Build memory lane ---------- */
const story = $("#story"); let lane = null, n = 0;
const tilt = [-3.4, 2.6, -1.8, 4.1, -2.6, 3.2, -4];
STORY.forEach(c => {
  if (c.scene) { lane = null; const s = document.createElement("section"); s.dataset.tint = c.tint; if (c.id) { s.id = c.id; s.dataset.m = c.m; }
    if (c.scene === "zoom") { s.className = "scene zoom"; s.innerHTML = `<div class="stick"><div class="card"></div><div class="full"><img src="${P + c.src}" alt="${c.text}"></div><h2>${c.text}</h2></div>`; }
    if (c.scene === "infinity") { s.className = "scene inf"; s.innerHTML = `<div class="stick"><svg viewBox="0 0 1000 420" aria-hidden="true"><path pathLength="1" d="M500 210C610 60 700 20 790 20C900 20 980 100 980 210S900 400 790 400C700 400 610 360 500 210S300 20 210 20C100 20 20 100 20 210S100 400 210 400C300 400 390 360 500 210"/></svg><div><p>Milestone month</p><h2>Happy 2 years<br>to us</h2><p>24 June 2026</p><p class="to">To Infinity…</p></div></div>`; }
    if (c.scene === "apart") { s.className = "scene apart"; const h = `<svg viewBox="0 0 24 24"><path d="${HEART}"/></svg>`; s.innerHTML = `<div class="stick"><h2>${c.text}</h2><div class="gap" aria-hidden="true">${"<i></i>".repeat(13)}${h}${h}</div></div>`; }
    story.append(s); return; }
  if (!lane) { lane = document.createElement("div"); lane.className = "lane"; lane.innerHTML = `<svg class="dots" aria-hidden="true"></svg><svg class="walker" viewBox="0 0 24 24" aria-hidden="true"><path d="${HEART}"/></svg>`; story.append(lane); }
  const s = document.createElement("section"); s.className = "ch" + (n++ % 2 ? " flip" : "") + (c.quiet ? " quiet" : ""); s.dataset.tint = c.tint; if (c.id) { s.id = c.id; if (c.m) s.dataset.m = c.m; }
  let k = 0; const pics = c.items.map(i => { if (i.sub) { k = 0; return `<h3 class="sub">${i.sub}</h3>`; }
    const alt = i.cap || `${c.title} 2026`, st = i.pos ? ` style="object-position:${i.pos}"` : "", r = k++ % 2;
    const media = i.video ? `<video src="${P + i.src}" poster="${P + i.src.replace(".mp4", "-poster.jpg")}" muted loop playsinline preload="metadata"></video>` : `<img src="${P + i.src}" alt="${alt}" loading="lazy" decoding="async"${st}>`;
    return `<figure class="pol${r ? " r" : ""}${i.small ? " small" : ""}"${i.spark ? ` data-spark="${i.spark}"` : ""} style="--r:${tilt[(n + k * 2) % 7]}deg"><button aria-label="Open photo: ${alt}"><span class="ph" style="aspect-ratio:${i.ar || "3/4"}">${media}</span><span class="cp">${i.cap || ""}</span></button></figure>`; }).join("");
  s.innerHTML = `<header class="head"><i class="node"></i><h2>${c.title}</h2><p>${c.line}</p></header>` + (c.chat ? `<div class="chat">${c.chat.map(x => `<span class="glass">${x}</span>`).join("")}</div>` : `<div class="pics">${pics}</div>`);
  lane.append(s);
});

/* Dotted path: threads every month marker and photo with vertical-tangent curves */
const lanes = $$(".lane").map(el => ({ el, svg: $(".dots", el), w: $(".walker", el), dots: [], shown: 0 }));
function thread(L) { const b = L.el.getBoundingClientRect(), pts = [];
  const nodes = $$(".node,.pol,.chat span", L.el).map(e => { let x = 0, y = 0, q = e; if (e.matches(".node")) { const h = e.closest(".ch"), hb = h.getBoundingClientRect(), r = e.getBoundingClientRect(); return [r.left - b.left + 6, hb.top - b.top + parseFloat(getComputedStyle(h).paddingTop) + 6]; }
    while (q && q !== L.el) { x += q.offsetLeft; y += q.offsetTop; q = q.offsetParent; } return [x + e.offsetWidth / 2, y + e.offsetHeight / 2]; });
  nodes.forEach(p => { const l = pts[pts.length - 1]; if (!l || p[1] > l[1] + 34) pts.push(p); });
  const e = pts[pts.length - 1]; pts.push([b.width / 2, Math.max(b.height, e[1] + 55)]); pts.unshift([b.width / 2, 0]);
  L.dots = []; let acc = 0;
  for (let i = 1; i < pts.length; i++) { const [x1, y1] = pts[i - 1], [x2, y2] = pts[i], m = (y2 - y1) * .5; let px = x1, py = y1; const N = Math.ceil((y2 - y1 + Math.abs(x2 - x1)) / 3);
    for (let j = 1; j <= N; j++) { const t = j / N, u = 1 - t, x = u*u*u*x1 + 3*u*u*t*x1 + 3*u*t*t*x2 + t*t*t*x2, y = u*u*u*y1 + 3*u*u*t*(y1 + m) + 3*u*t*t*(y2 - m) + t*t*t*y2; acc += Math.hypot(x - px, y - py); px = x; py = y; if (acc >= 17) { acc = 0; L.dots.push([x, y]); } } }
  const no = $$(".head h2,.head p", L.el).map(e => { const r = document.createRange(); r.selectNodeContents(e); const q = r.getBoundingClientRect(), h = e.closest(".head"), ch = e.closest(".ch"), dy = h.getBoundingClientRect().top - ch.getBoundingClientRect().top - parseFloat(getComputedStyle(ch).paddingTop); return [q.left - b.left - 13, q.top - b.top - dy - 8, q.right - b.left + 13, q.bottom - b.top - dy + 8]; });
  L.dots = L.dots.filter(([x, y]) => !no.some(r => x > r[0] && x < r[2] && y > r[1] && y < r[3]));
  L.svg.innerHTML = L.dots.map(([x, y], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i % 8 ? 2.4 : 4}"/>`).join(""); L.c = [...L.svg.children]; L.shown = 0; }
function walk(L) { const top = L.el.getBoundingClientRect().top, y = innerHeight * .618 - top; let lo = 0, hi = L.dots.length; while (lo < hi) { const m = lo + hi >> 1; L.dots[m][1] <= y ? lo = m + 1 : hi = m; }
  while (L.shown < lo) L.c[L.shown++].classList.add("on"); while (L.shown > lo) L.c[--L.shown].classList.remove("on");
  const vis = lo > 0 && lo < L.dots.length; L.w.style.opacity = vis ? 1 : 0; if (vis) { const [x, yy] = L.dots[lo]; L.qx(x); L.qy(yy); } }
lanes.forEach(L => { L.qx = gsap.quickTo(L.w, "x", { duration: .5, ease: "power3" }); L.qy = gsap.quickTo(L.w, "y", { duration: .5, ease: "power3" }); thread(L);
  ScrollTrigger.create({ trigger: L.el, start: "top bottom", end: "bottom top", onUpdate: () => walk(L), onRefresh: () => walk(L) }); });
let lw = innerWidth; const redo = () => { lanes.forEach(L => { thread(L); walk(L); }); ScrollTrigger.refresh(); };
addEventListener("resize", () => { if (innerWidth !== lw) { lw = innerWidth; clearTimeout(redo.t); redo.t = setTimeout(redo, 200); } });
addEventListener("load", redo); document.fonts?.ready.then(redo);

/* Polaroids drop in, then develop */
$$(".pol").forEach((p, i) => { const b = $("button", p), v = $("video", p), dir = p.matches(".r") ? 1 : -1;
  gsap.from(p, { x: calm ? 0 : dir * 55, y: calm ? 0 : 89, rotation: calm ? 0 : dir * 13, scale: calm ? 1 : .86, opacity: 0, duration: 1.2, ease: "back.out(1.3)", scrollTrigger: { trigger: p, start: "top 86%", once: true, onEnter: () => p.classList.add("dev") } });
  if (v) ScrollTrigger.create({ trigger: p, start: "top bottom", end: "bottom top", onToggle: s => s.isActive ? v.play().catch(() => {}) : v.pause() });
  if (p.dataset.spark) { const [sx, sy] = p.dataset.spark.split(",").map(Number); let on = false; ScrollTrigger.create({ trigger: p, start: "top 60%", end: "bottom 10%", onToggle: s => on = s.isActive });
    setInterval(() => { if (on && !document.hidden && !$("#box").open) { const r = $(".ph", p).getBoundingClientRect(); puff(r.left + r.width * sx, r.top + r.height * sy, 5, 3.2, { d: .03, s: 5 }); } }, 70); }
  b.onclick = () => { const m = (v || $("img", p)).cloneNode(); m.removeAttribute("style"); m.removeAttribute("loading"); if (v) m.autoplay = true; $("#big").replaceChildren(m); $("#cap").textContent = $(".cp", p).textContent; $("#box").showModal();
    const r = b.getBoundingClientRect(); if (!calm) gsap.fromTo("#big", { x: r.left + r.width / 2 - W / 2, y: r.top + r.height / 2 - H / 2, scale: .4, rotation: parseFloat(getComputedStyle(p).getPropertyValue("--r")) || 0, opacity: 0 }, { x: 0, y: 0, scale: 1, rotation: 0, opacity: 1, duration: .6, ease: "power3.out" }); }; });
$("#box").onclick = e => { if (!e.target.closest("#big")) $("#box").close(); };

$$(".head").forEach(h => gsap.from(h.children, { y: 55, opacity: 0, duration: 1, stagger: .13, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 80%", once: true } }));
$$(".sub").forEach(h => gsap.from(h, { scale: .7, opacity: 0, ease: "none", scrollTrigger: { trigger: h, start: "top 92%", end: "top 55%", scrub: 1 } }));
$$(".chat").forEach(c => gsap.from(c.children, { y: -89, opacity: 0, rotation: -8, duration: .9, stagger: .42, ease: "bounce.out", scrollTrigger: { trigger: c, start: "top 70%", once: true } }));

/* Be Mine Forever: a polaroid that opens into the whole sky */
$$(".zoom").forEach(z => { const f = $(".full", z), c = $(".card", z), tl = scrub(z, { invalidateOnRefresh: true });
  const st = $(".stick", z), pad = () => c.offsetWidth * .045;
  tl.fromTo(f, { width: () => c.offsetWidth - 2 * pad(), height: () => c.offsetHeight - c.offsetWidth * .2, left: () => (st.offsetWidth - c.offsetWidth) / 2 + pad(), top: () => (st.offsetHeight - c.offsetHeight) / 2 + pad() },
    { width: () => st.offsetWidth, height: () => st.offsetHeight, left: 0, top: 0, duration: 1.4, ease: "power2.inOut" }, .25).to(c, { scale: 1.7, opacity: 0, duration: 1.1, ease: "power2.in" }, .25)
    .to(f, { "--s": 1, duration: .5 }, 1.4).fromTo($("img", z), { scale: 1.16 }, { scale: 1, duration: 2 }, .25).fromTo($("h2", z), { opacity: 0, y: 55 }, { opacity: 1, y: 0, duration: .6 }, 1.5).to({}, { duration: .6 }); });
$$(".inf").forEach(z => { const tl = scrub(z, { start: "top 55%" }); tl.to($("path", z), { strokeDashoffset: 0, duration: 2 }, 0).from($$(".stick>div>*", z), { opacity: 0, y: 34, scale: .9, stagger: .35, duration: .6, ease: "power2.out" }, .4).to({}, { duration: .5 }).to($(".stick>div", z), { scale: 1.3, opacity: 0, duration: .5 }).to($("svg", z), { scale: 2.6, opacity: 0, duration: .5 }, "<"); });
$$(".apart").forEach(z => { const tl = scrub(z, { start: "top 40%", invalidateOnRefresh: true }), far = () => Math.min(innerWidth * .36, 560), d = $$("i", z), h = $$("svg", z);
  tl.from($("h2", z), { opacity: 0, y: 0, duration: .5 }, 0); d.forEach((e, i) => { const q = (i + 1) / 14 * 2 - 1; tl.fromTo(e, { x: () => q * 21, opacity: 0 }, { x: () => q * far(), opacity: .85, duration: 1.8, ease: "power1.inOut" }, .5); });
  h.forEach((e, i) => tl.fromTo(e, { x: i ? 19 : -19 }, { x: () => (i ? 1 : -1) * far(), duration: 1.8, ease: "power1.inOut" }, .5)); tl.to({}, { duration: .4 }); });

/* ---------- 6. Letter ---------- */
gsap.from(".paper", { rotationX: calm ? 0 : -62, y: 89, scale: .86, opacity: .2, ease: "none", scrollTrigger: { trigger: ".paper", start: "top 95%", end: "top 35%", scrub: 1 } });
$$(".paper>*:not(.seal)").forEach(e => gsap.from(e, { opacity: 0, y: 21, duration: 1.1, ease: "power2.out", scrollTrigger: { trigger: e, start: "top 88%", once: true } }));
$("#seal").onclick = e => { const r = e.currentTarget.getBoundingClientRect(); for (let i = 0; i < 5; i++) setTimeout(() => puff(i ? W * Math.random() : r.left + 38, i ? H * Math.random() * .7 : r.top + 38, 55, 6.5, { d: .009 }), i * 190); };

/* ---------- Month dock and sky ---------- */
const dock = $("#dock"), ms = $$("[data-m]");
ms.forEach(s => { const b = document.createElement("button"); b.textContent = innerWidth < 700 ? s.dataset.m[0] : s.dataset.m; b.setAttribute("aria-label", "Go to " + s.dataset.m); b.dataset.go = s.id; b.onclick = () => scrollTo({ top: s.getBoundingClientRect().top + scrollY + 2, behavior: calm ? "auto" : "smooth" }); dock.append(b); });
const lens = $(".lens"); function month(id) { $$("button", dock).forEach(b => { const o = b.dataset.go === id; b.classList.toggle("on", o); if (o) { lens.style.width = b.offsetWidth + "px"; lens.style.transform = `translateX(${b.offsetLeft}px)`; } }); }
month("jan");
ms.forEach((s, i) => ScrollTrigger.create({ trigger: s, start: "top 55%", endTrigger: ms[i + 1] || "#letter", end: "top 55%", onToggle: t => t.isActive && month(s.id) }));
ScrollTrigger.create({ trigger: "#story", start: "top 60%", end: "bottom 75%", onToggle: t => dock.classList.toggle("on", t.isActive) });
$$("[data-tint]").forEach(s => ScrollTrigger.create({ trigger: s, start: "top 55%", end: "bottom 55%", onToggle: t => { if (t.isActive) tint(s.id === "news" && NEWS[step].bad ? "cool" : s.dataset.tint); } }));
})();
