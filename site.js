/* ===== אלעבודיה עסקי רכב – פרטי קשר ורשתות חברתיות =====
   כדי לעדכן: מדביקים כאן את כתובת הדף. כתובת ריקה ("") = הכפתור לא מוצג. */
const SITE = {
  phone: "0535600042",
  whatsapp: "972535600042",
  email: "adel.reate@gmail.com",
  facebook: "https://www.facebook.com/share/1D5w1RWan6/",
  instagram: "",   // למשל "https://www.instagram.com/שם_המשתמש"
  tiktok: "https://www.tiktok.com/@aadel._.reata",
};

const SOCIAL_ICONS = {
  whatsapp: ["וואטסאפ", "#25d366", '<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2s-1 .3-3.4-.7-3.9-3.4-4-3.6-1-1.3-1-2.4.6-1.7.8-2 .5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6s.7 1.2 1.6 2a7 7 0 0 0 2.2 1.3c.3.2.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3s.1.7-.1 1.3z"/>'],
  facebook: ["פייסבוק", "#1877f2", '<path d="M14 8.5V6.8c0-.8.5-1 .9-1H17V2.1L14 2c-3.3 0-4 2.4-4 4v2.5H8V12h2v10h4V12h2.7l.4-3.5z"/>'],
  instagram: ["אינסטגרם", "linear-gradient(45deg,#f9a825,#e91e63 50%,#7b1fa2)", '<path d="M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm6-7.9a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0zM21.9 8c-.1-1.5-.4-2.8-1.5-3.9S17.9 2.7 16.4 2.6C14.9 2.5 9.1 2.5 7.6 2.6 6.1 2.7 4.8 3 3.7 4.1S2.2 6.5 2.1 8C2 9.6 2 14.4 2.1 16c.1 1.5.4 2.8 1.6 3.9s2.4 1.4 3.9 1.5c1.5.1 7.3.1 8.8 0 1.5-.1 2.8-.4 3.9-1.5s1.4-2.4 1.5-3.9c.1-1.6.1-6.4 0-8zm-2 10.3a3 3 0 0 1-1.7 1.7c-1.2.5-4 .4-5.2.4s-4.1.1-5.2-.4a3 3 0 0 1-1.7-1.7c-.5-1.2-.4-4-.4-5.3s-.1-4.1.4-5.2A3 3 0 0 1 5.8 4.1C7 3.6 9.8 3.7 11 3.7s4.1-.1 5.2.4a3 3 0 0 1 1.7 1.7c.5 1.2.4 4 .4 5.2s.1 4.1-.4 5.3z"/>'],
  tiktok: ["טיקטוק", "#111", '<path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.8 5.8 0 1 0 4.9 5.7V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6z"/>'],
};

function siteLink(key) {
  if (key === "whatsapp") return SITE.whatsapp ? "https://wa.me/" + SITE.whatsapp : "";
  return SITE[key] || "";
}
/* קישור וואטסאפ עם הודעה מוכנה – לשליחת פרטי טופס */
function waLink(text) { return "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(text); }

function renderSocial() {
  const keys = ["whatsapp", "facebook", "instagram", "tiktok"].filter(siteLink);
  document.querySelectorAll("[data-social]").forEach(box => {
    box.innerHTML = keys.map(k => {
      const [name, bg, path] = SOCIAL_ICONS[k];
      return `<a class="soc" href="${siteLink(k)}" target="_blank" rel="noopener" title="${name}" aria-label="${name}" style="background:${bg}"><svg viewBox="0 0 24 24" width="20" height="20" fill="#fff">${path}</svg>${box.dataset.social === "labels" ? `<span>${name}</span>` : ""}</a>`;
    }).join("");
  });
}

(function () {
  const st = document.createElement("style");
  st.textContent = `[data-social]{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.soc{height:42px;min-width:42px;border-radius:12px;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:0 11px;color:#fff;font-weight:700;font-size:14px;transition:transform .2s,box-shadow .2s;box-shadow:0 6px 16px -8px rgba(0,0,0,.5)}
.soc:hover{transform:translateY(-3px)}
[data-social=labels] .soc{padding:0 16px}
.wa-send{display:inline-flex;align-items:center;gap:8px;background:#25d366;color:#fff!important;font-weight:800;padding:12px 18px;border-radius:12px;margin-top:12px;text-decoration:none!important}`;
  document.head.appendChild(st);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", renderSocial); else renderSocial();
})();

/* ===== ניהול האתר מטבלת Google Sheets =====
   SITE_SHEET = הקישור לטבלה (שיתוף: "כל מי שיש לו הקישור – צופה").
   ריק = האתר משתמש ברכבים שכתובים בקוד. */
const SITE_SHEET = "";

function parseCSV(t) {
  const rows = []; let row = [], f = "", q = false;
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (q) { if (ch === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += ch; }
    else if (ch === '"') q = true;
    else if (ch === ",") { row.push(f); f = ""; }
    else if (ch === "\n" || ch === "\r") { if (ch === "\r" && t[i + 1] === "\n") i++; row.push(f); rows.push(row); row = []; f = ""; }
    else f += ch;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows;
}
/* קישור לתמונה: נתיב מקומי, קישור ישיר, או קישור שיתוף מ-Google Drive */
function imgUrl(s) {
  const m = s.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]{20,})/);
  return m ? `https://lh3.googleusercontent.com/d/${m[1]}=w1400` : s;
}
const splitList = s => (s || "").split(/,(?!\d)|\n|;/).map(x => x.trim()).filter(Boolean);
const toNum = s => +String(s || "").replace(/[^\d.]/g, "") || 0;
function testDate(s) {
  s = (s || "").trim(); const m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!m) return s;
  const mo = m[1] === "1" || m[1] === "01" ? m[2] : m[1];
  return mo.padStart(2, "0") + "/" + m[3];
}
function tiktokInfo(s) {
  s = (s || "").trim(); if (!s) return { id: "", link: "" };
  const m = s.match(/\/(?:video|photo)\/(\d{10,})/) || s.match(/^(\d{10,})$/);
  return { id: m ? m[1] : "", link: /^https?:/.test(s) ? s : (m ? `https://www.tiktok.com/@aadel._.reata/video/${m[1]}` : "") };
}

/* מחזיר {cars, sold, msgs} מהטבלה, או null אם אין טבלה / אין חיבור */
/* data.json – נשמר מדף הניהול (admin.html) */
function normalizeData(d) {
  const L = x => Array.isArray(x) ? x : splitList(x);
  const cars = (d.cars || []).filter(c => !c.hidden).map((c, i) => ({ trim: "", owner: "", gear: "", fuel: "", engine: "", color: "", test: "", ...c,
    id: i + 1, year: +c.year || "", km: +c.km || 0, price: +c.price || 0, hand: +c.hand || 0, hp: +c.hp || 0, hot: !!c.hot,
    tags: L(c.tags), feats: L(c.feats), imgs: (c.imgs || []).map(imgUrl), ...tiktokFields(c.tiktok) }));
  const sold = (d.sold || []).map(c => ({ ...c, chips: L(c.chips), src: c.src ? imgUrl(c.src) : "", ...tiktokFields(c.tiktok) }));
  return { cars, sold, msgs: (d.msgs || []).filter(Boolean), reviews: (d.reviews || []).filter(r => r && r.text && r.name) };
}
function tiktokFields(t) { const x = tiktokInfo(String(t || "")); return { tiktok: x.id, tiktokLink: x.link }; }
async function loadSiteData() {
  try {
    const r = await fetch("data.json?t=" + Date.now(), { cache: "no-store" });
    if (r.ok) return normalizeData(await r.json());
  } catch (e) {}
  if (!SITE_SHEET) return null;
  const id = (SITE_SHEET.match(/\/d\/([\w-]{20,})/) || [])[1];
  const url = id ? `https://docs.google.com/spreadsheets/d/${id}/gviz/tq?tqx=out:csv&headers=1&t=${Date.now()}` : SITE_SHEET;
  try {
    const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 4000);
    const res = await fetch(url, { signal: ctl.signal, cache: "no-store" }); clearTimeout(tm);
    if (!res.ok) return null;
    const rows = parseCSV(await res.text()).filter(r => r.some(x => x.trim()));
    const head = rows.shift().map(h => h.trim());
    const col = name => head.findIndex(h => h.startsWith(name));
    const C = { type: col("סוג"), make: col("יצרן"), model: col("דגם"), year: col("שנה"), km: col("קילומטר"), hand: col("יד"), price: col("מחיר"),
      test: col("טסט"), imgs: col("תמונות"), tiktok: col("טיקטוק"), desc: col("תיאור"), tags: col("תגיות"), trim: col("גרסה"), gear: col("גיר"),
      fuel: col("דלק"), engine: col("מנוע"), hp: col("כוח"), color: col("צבע"), owner: col("בעלות"), hot: col("מבוקש") };
    const v = (r, k) => (C[k] >= 0 ? (r[C[k]] || "") : "").trim();
    const out = { cars: [], sold: [], msgs: [] };
    rows.forEach(r => {
      const type = v(r, "type");
      if (type.startsWith("הודע")) { const t = v(r, "desc") || v(r, "make"); if (t) out.msgs.push(t); return; }
      if (!v(r, "make") && !v(r, "model")) return;
      const imgs = v(r, "imgs").split(/[\s,]+/).filter(Boolean).map(imgUrl), tt = tiktokInfo(v(r, "tiktok"));
      if (type.startsWith("נמכר")) {
        out.sold.push({ make: v(r, "make"), model: v(r, "model"), year: toNum(v(r, "year")) || "", src: imgs[0] || "", good: v(r, "desc"),
          chips: splitList(v(r, "tags")), tiktok: tt.id, tiktokLink: tt.link });
      } else if (type.startsWith("למכיר") || !type) {
        out.cars.push({ id: out.cars.length + 1, make: v(r, "make"), model: v(r, "model"), trim: v(r, "trim"), year: toNum(v(r, "year")) || "",
          km: toNum(v(r, "km")), price: toNum(v(r, "price")), hand: toNum(v(r, "hand")), owner: v(r, "owner"), gear: v(r, "gear"), fuel: v(r, "fuel"),
          engine: v(r, "engine"), hp: toNum(v(r, "hp")), test: testDate(v(r, "test")), color: v(r, "color"), hot: /^(כן|v|✓|x)$/i.test(v(r, "hot")),
          tags: splitList(v(r, "tags")), feats: splitList(v(r, "desc")), imgs, tiktok: tt.id, tiktokLink: tt.link });
      }
    });
    return out;
  } catch (e) { return null; }
}

/* פס הודעות בראש העמוד */
function showMessages(msgs) {
  if (!msgs || !msgs.length) return;
  const st = document.createElement("style");
  st.textContent = `.ann{background:linear-gradient(90deg,#ff6b2c,#ff9a3c);color:#fff;font-weight:700;font-size:15px;text-align:center;padding:9px 44px;position:relative;z-index:60;line-height:1.4}
.ann span{display:inline-block;transition:opacity .4s}.ann button{position:absolute;left:10px;top:50%;transform:translateY(-50%);background:rgba(0,0,0,.15);border:0;color:#fff;width:28px;height:28px;border-radius:8px;cursor:pointer;font-size:15px}`;
  document.head.appendChild(st);
  const bar = document.createElement("div"); bar.className = "ann"; bar.setAttribute("role", "status");
  bar.innerHTML = `<span></span><button aria-label="סגירה">✕</button>`;
  const sp = bar.querySelector("span"); let i = 0; sp.textContent = msgs[0];
  bar.querySelector("button").onclick = () => bar.remove();
  document.body.prepend(bar);
  if (msgs.length > 1) setInterval(() => { sp.style.opacity = 0; setTimeout(() => { i = (i + 1) % msgs.length; sp.textContent = msgs[i]; sp.style.opacity = 1; }, 400); }, 5000);
}
const NO_PHOTO = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#1d2d44"/><text x="200" y="160" fill="#fff" font-family="Arial" font-size="26" text-anchor="middle">תמונות בקרוב</text></svg>');

/* אפליקציה בטלפון (הוספה למסך הבית) */
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});

/* מצב בעלים: אם בטלפון הזה מחוברים לדף הניהול – מציגים פס בעלים וכפתורי עריכה. לקוחות לא רואים */
const IS_OWNER = (() => { try { return !!localStorage.getItem("alb_token"); } catch (e) { return false; } })();
function ownerBar() {
  if (!IS_OWNER) {
    /* קישור קטן בתחתית – כדי שבעל האתר יוכל להתחבר גם מתוך האפליקציה במסך הבית */
    const f = document.querySelector("footer");
    if (f) { const l = document.createElement("div"); l.style.cssText = "text-align:center;margin-top:14px;font-size:13px;opacity:.55";
      l.innerHTML = '<a href="admin.html" style="color:inherit;text-decoration:underline">🔑 כניסה לניהול</a>'; f.appendChild(l); }
    return;
  }
  const st = document.createElement("style");
  st.textContent = `.own-bar{position:sticky;top:0;z-index:80;background:#0d1321;color:#fff;display:flex;align-items:center;gap:8px;padding:8px 12px;font-size:14px;font-weight:700;flex-wrap:wrap}
.own-bar span{flex:1;min-width:140px}.own-bar a{background:#ff6b2c;color:#fff;padding:7px 12px;border-radius:9px;text-decoration:none;font-weight:800;white-space:nowrap}
.own-bar a.g{background:rgba(255,255,255,.14)}
.own-edit{display:block;text-align:center;margin-top:8px;padding:9px;border-radius:10px;border:2px dashed #ff6b2c;color:#ff6b2c;font-weight:800;text-decoration:none;background:#fff7f2}`;
  document.head.appendChild(st);
  const b = document.createElement("div"); b.className = "own-bar";
  b.innerHTML = `<span>👤 מחובר כבעל האתר</span><a href="admin.html#new">+ הוספת רכב</a><a class="g" href="admin.html">ניהול</a>`;
  document.body.prepend(b);
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ownerBar); else ownerBar();

/* ===== כל הסרטונים מהטיקטוק (רכבים מהמגרש) – [מספר סרטון, כותרת] =====
   סרטון חדש? מוסיפים שורה למעלה: ["מספר הסרטון","שם הרכב"] */
const TIKTOK_VIDEOS = [
  ["7709237137421438229","רכב מהמגרש"],["7709229969649454357","סקודה סופרב L&K 4X4"],["7708346611994397973","רכב מהמגרש"],
  ["7708345016539811092","סקודה סופרב"],["7706628768269552917","רכב מהמגרש"],["7706625100501552436","אינפיניטי Q50"],
  ["7706194164907625749","רכב מהמגרש"],["7703223177618476289","רכב מהמגרש"],["7702112093591489812","רכב מהמגרש"],
  ["7700573481674476820","סקודה אוקטביה"],["7700570263250832660","סקודה"],["7699887279535312135","רכב מהמגרש"],
  ["7699882437693754632","רכב מהמגרש"],["7699111360898075912","סקודה"],["7698362394531220743","סקודה"],
  ["7698359285616594194","סקודה סופרב"],["7696085346555071751","רכב מהמגרש"],["7695388943201602824","טויוטה היילקס"],
  ["7684011280201551124","רכב מהמגרש"],["7684007238775852309","רכב מהמגרש"],["7683098193927736597","אינפיניטי Q50"],
  ["7681216376933109012","סקודה סופרב 4X4"],["7680970576382496020","רכב מהמגרש"],["7680122584242851092","רכב מהמגרש"],
  ["7677526512047770901","רכב מהמגרש"],["7676791667004804373","רכב מהמגרש"],["7676789319499140372","טויוטה קורולה"],
  ["7675401998589627668","טויוטה קורולה"],["7675401063012289813","טויוטה"],["7672815777283886357","מאזדה 3"],
  ["7672813250085408020","מאזדה 3"],["7670424931531771156","רכב מהמגרש"],["7669772732220902677","טויוטה קורולה"],
  ["7666861979948092692","סקודה"],["7666796265535032596","רכב מהמגרש"],["7665782863899659541","רכב מהמגרש"],
  ["7665776028651965717","מרצדס CLS 350"],["7664986335786077460","סקודה סופרב 4X4"],["7660261806161546516","רכב מהמגרש"],
  ["7660250688403852565","מאזדה 3"],["7660162307657420053","מאזדה"],["7659513441719258389","סקודה"],
  ["7658396351830478100","רכב מהמגרש"],["7657252284866268436","סקודה אוקטביה"],["7655278495156800789","סקודה סופרב Sportline 4X4"],
  ["7654538885191601428","סיטרואן ברלינגו"],["7650117117064301844","רכב מהמגרש"],["7649011523146304788","סקודה"],
  ["7648689676940774677","טויוטה"],["7648344460937432341","סקודה"],["7648343678855040277","סקודה"],
  ["7647486335271439637","סקודה"],["7646727003781090581","סקודה סופרב 4X4"],["7646719817101184277","סקודה"],
  ["7646096949510425877","רכב מהמגרש"],["7645984433597680917","סקודה"],["7642826550336933141","רכב מהמגרש"],
  ["7642814426374016276","סקודה"],["7642767347182521621","קיה פיקנטו"],["7641914068797754645","סקודה"],
  ["7640078630479006996","סקודה"],["7639434134162558229","סקודה"],["7639310338638335252","רכב מהמגרש"],
  ["7637990207404461332","טויוטה קורולה"],["7637988166439292180","טויוטה קורולה"],
];
/* גלריית סרטונים: box = אלמנט, data = הנתונים (כדי לסמן למכירה / נמכר), first = כמה להציג בהתחלה */
function renderTikTokGallery(box, data, first) {
  if (!box) return;
  const pic = {}, stat = {};
  ((data && data.cars) || []).forEach(c => { if (c.tiktok) { pic[c.tiktok] = (c.imgs || [])[0]; stat[c.tiktok] = "sale"; } });
  ((data && data.sold) || []).forEach(c => { if (c.tiktok) { pic[c.tiktok] = pic[c.tiktok] || c.src; stat[c.tiktok] = stat[c.tiktok] || "sold"; } });
  let shown = 0;
  const tile = ([id, label]) => {
    const st = stat[id] === "sale" ? '<span class="tt-st bg-brand-orange text-white">למכירה</span>' : stat[id] === "sold" ? '<span class="tt-st bg-emerald-500 text-slate-950">נמכר ✓</span>' : "";
    const bg = pic[id] ? `<img src="${pic[id]}" alt="${label}" loading="lazy" class="absolute inset-0 w-full h-full object-cover">` : `<div class="tt-name">${label}</div>`;
    return `<a href="https://www.tiktok.com/@aadel._.reata/video/${id}" target="_blank" rel="noopener" class="tt-tile glass-panel rounded-3xl overflow-hidden block group">
      <div class="tt-frame">${bg}<div class="tt-shade"></div><span class="tt-play"><i class="fa-solid fa-play"></i></span>${st}<span class="tt-logo"><i class="fa-brands fa-tiktok"></i></span></div>
      <div class="px-4 py-3 flex items-center justify-between gap-2"><b class="text-white text-sm">${label}</b><span class="text-xs text-slate-400 group-hover:text-brand-orange whitespace-nowrap">לצפייה ←</span></div></a>`;
  };
  const grid = box.querySelector("[data-tt-grid]"), more = box.querySelector("[data-tt-more]");
  const add = n => { grid.insertAdjacentHTML("beforeend", TIKTOK_VIDEOS.slice(shown, shown + n).map(tile).join("")); shown = Math.min(TIKTOK_VIDEOS.length, shown + n); if (more) more.style.display = shown < TIKTOK_VIDEOS.length ? "" : "none"; };
  add(first || 6);
  if (more) more.onclick = () => add(9);
  const st = document.createElement("style");
  st.textContent = `.tt-frame{position:relative;aspect-ratio:3/4;overflow:hidden;background:radial-gradient(circle at 50% 30%,rgba(255,107,0,.32),transparent 60%),linear-gradient(160deg,#1a2438,#070A10);display:grid;place-items:center}
.tt-frame img{transition:transform .5s}.tt-tile:hover .tt-frame img{transform:scale(1.06)}
.tt-shade{position:absolute;inset:0;background:linear-gradient(to top,rgba(7,10,16,.75),transparent 55%)}
.tt-name{position:absolute;inset:auto 12px 18px 12px;text-align:center;font-weight:900;font-size:clamp(18px,4.5vw,26px);line-height:1.15;background:linear-gradient(180deg,#fff 20%,#FFE4D1 60%,#FF8A33);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;z-index:1}
.tt-play{position:relative;z-index:1;width:58px;height:58px;border-radius:50%;display:grid;place-items:center;font-size:20px;color:#fff;background:linear-gradient(135deg,#FF9238,#FF6B00);box-shadow:0 0 30px rgba(255,107,0,.6);transition:transform .2s}
.tt-tile:hover .tt-play{transform:scale(1.1)}
.tt-logo{position:absolute;top:12px;left:12px;z-index:2;width:30px;height:30px;border-radius:10px;display:grid;place-items:center;background:rgba(0,0,0,.6);color:#fff;font-size:14px}
.tt-st{position:absolute;top:12px;right:12px;z-index:2;padding:4px 10px;border-radius:12px;font-size:12px;font-weight:900}`;
  document.head.appendChild(st);
}

/* ===== ממליצים – מוצגים רק המלצות שאושרו (data.json → reviews) ===== */
function renderReviews(box, data) {
  const list = (data && data.reviews) || [];
  if (!box) return;
  if (!list.length) { box.remove(); return; }
  const e = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  box.querySelector("[data-rv-grid]").innerHTML = list.map(r => `<figure class="glass-panel rounded-3xl p-6 flex flex-col gap-4 hover:border-brand-orange/50 transition-all">
    <div class="flex items-center justify-between"><div class="text-amber-400 text-sm tracking-widest">★★★★★</div><i class="fa-solid fa-quote-left text-3xl text-brand-orange/40"></i></div>
    <blockquote class="text-slate-200 leading-relaxed font-body text-[15px] flex-1">${e(r.text)}</blockquote>
    <figcaption class="flex items-center gap-3 pt-3 border-t border-white/5">
      <span class="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-orangeLight to-brand-orangeDark grid place-items-center font-black text-white text-lg">${e((r.name || "?").trim()[0])}</span>
      <div><div class="font-extrabold text-white">${e(r.name)}</div>${r.car ? `<div class="text-xs text-slate-400">${e(r.car)}</div>` : ""}</div>
    </figcaption></figure>`).join("");
}
