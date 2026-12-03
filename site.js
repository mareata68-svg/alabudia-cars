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
