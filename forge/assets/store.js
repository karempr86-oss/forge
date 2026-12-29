import { app, SDK } from "./firebase.js";
import { h, icon, safeUrl, appIcon, byOrder } from "./common.js";
const { getFirestore, collection, query, where, onSnapshot, doc } = await import(SDK + "firebase-firestore.js");

const T = {
  ar: { home:"الرئيسية", apps:"البرامج", search:"ابحث باسم البرنامج", all:"الكل", available:"متاح الآن", dev:"قيد التطوير", featured:"البرنامج المميز", details:"التفاصيل", download:"تحميل", soon:"التحميل مش متاح لسه", features:"المميزات", about:"عن البرنامج", back:"رجوع", loading:"جاري التحميل...", none:"مفيش برامج مطابقة", error:"تعذر تحميل البرامج. اتأكد من الإنترنت وحدّث الصفحة.", missing:"البرنامج ده مش موجود", why:"ليه Forge؟", why1:"برامج خفيفة", why2:"مجانية", why3:"بتحترم خصوصيتك", win:"البرنامج ده بيشتغل على ويندوز. انسخ اللينك وافتحه من الكمبيوتر.", copy:"نسخ رابط الصفحة", share:"مشاركة", copied:"تم نسخ الرابط", tiktok:"تيك توك", other:"EN", close:"إغلاق", shot:"صورة من البرنامج" },
  en: { home:"Home", apps:"Apps", search:"Search apps by name", all:"All", available:"Available now", dev:"In development", featured:"Featured", details:"Details", download:"Download", soon:"Download not available yet", features:"Features", about:"About", back:"Back", loading:"Loading...", none:"No matching apps", error:"Could not load apps. Check your connection and refresh.", missing:"This app was not found", why:"Why Forge?", why1:"Lightweight apps", why2:"Free", why3:"Respects your privacy", win:"This app runs on Windows. Copy the link and open it on your computer.", copy:"Copy page link", share:"Share", copied:"Link copied", tiktok:"TikTok", other:"عربي", close:"Close", shot:"App screenshot" }
};
const read = k => { try { return localStorage.getItem(k); } catch { return null; } };
let lang = read("forge-lang") === "en" ? "en" : "ar";
let apps = null, failed = false, featuredId = "", q = "", filter = "all";
const $ = id => document.getElementById(id);
const t = k => T[lang][k];
const loc = (a, f) => (lang === "en" ? a[f + "En"] || a[f + "Ar"] : a[f + "Ar"] || a[f + "En"]) || "";
const list = (a, f) => { const v = loc(a, f); return Array.isArray(v) ? v : []; };
const norm = s => String(s || "").toLowerCase().replace(/[\u064B-\u0652]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
const href = a => "#/app/" + encodeURIComponent(a.id);

const chip = a => h("span", { class: "chip " + (a.status === "available" ? "available" : "dev") }, t(a.status === "available" ? "available" : "dev"));
const meta = a => h("div", { class: "meta" },
  chip(a),
  a.size && h("span", {}, icon("storage", "sm"), h("bdi", {}, a.size)),
  a.version && h("span", {}, icon("new_releases", "sm"), h("bdi", {}, a.version)),
  loc(a, "category") && h("span", {}, loc(a, "category")));
const dlButton = a => a.status === "available" && safeUrl(a.downloadUrl)
  ? h("a", { class: "btn primary big", href: a.downloadUrl, rel: "noopener" }, icon("download"), t("download"))
  : h("button", { class: "btn big", disabled: true }, icon("construction"), t("soon"));

function card(a) {
  return h("a", { class: "card", href: href(a) },
    h("div", { class: "top" }, appIcon(a), h("div", {}, h("h3", {}, loc(a, "name")), h("p", {}, loc(a, "short")))),
    meta(a));
}
function results() {
  const box = $("results"); if (!box) return;
  if (failed) return box.replaceChildren(h("p", { class: "empty" }, t("error")));
  if (!apps) return box.replaceChildren(h("p", { class: "empty" }, t("loading")));
  const found = apps.filter(a => (filter === "all" || a.status === filter) && norm(a.nameAr + " " + a.nameEn).includes(norm(q.trim())));
  box.replaceChildren(found.length ? h("div", { class: "grid" }, found.map(card)) : h("p", { class: "empty" }, t("none")));
}
function hero() {
  const a = apps && (apps.find(x => x.id === featuredId) || apps.find(x => x.status === "available"));
  if (!a || q) return null;
  const shot = (a.images || []).find(safeUrl);
  return h("section", { class: "hero" + (shot ? "" : " noshot") },
    h("div", {},
      h("div", { class: "tag" }, icon("star", "sm fill active"), t("featured")),
      h("div", { class: "row" }, appIcon(a, "lg"), h("h1", {}, loc(a, "name"))),
      h("p", {}, loc(a, "short")),
      h("div", { class: "row" }, dlButton(a), h("a", { class: "btn", href: href(a) }, icon("info"), t("details")))),
    shot && h("img", { class: "shot", src: shot, alt: t("shot") }));
}
function home() {
  const tabs = h("div", { class: "tabs", id: "apps" }, ["all", "available", "dev"].map(k =>
    h("button", { type: "button", class: k === filter ? "active" : "", "aria-pressed": String(k === filter), onclick: e => {
      filter = k;
      for (const b of tabs.children) { b.classList.toggle("active", b === e.currentTarget); b.setAttribute("aria-pressed", String(b === e.currentTarget)); }
      results();
    } }, t(k))));
  $("view").replaceChildren(
    h("div", { id: "hero" }, hero()), tabs, h("div", { id: "results" }),
    h("section", { class: "why" }, h("h2", {}, t("why")), h("ul", {},
      [["bolt", "why1"], ["money_off", "why2"], ["shield", "why3"]].map(([i, k]) => h("li", {}, icon(i), t(k))))));
  results();
}
async function share(a) {
  const url = location.href;
  if (navigator.share) { try { await navigator.share({ title: loc(a, "name"), url }); return; } catch (e) { if (e.name === "AbortError") return; } }
  try { await navigator.clipboard.writeText(url); toast(t("copied")); } catch { prompt(t("copy"), url); }
}
function toast(m) { $("toast").textContent = m; $("toast").hidden = false; setTimeout(() => $("toast").hidden = true, 2500); }
function zoom(src) {
  const d = $("zoom");
  d.replaceChildren(h("button", { class: "ib", "aria-label": t("close"), onclick: () => d.close() }, icon("close")), h("img", { src, alt: t("shot") }));
  d.showModal();
}
function detail(id) {
  const view = $("view");
  const back = h("a", { class: "btn", href: "#/" }, icon("arrow_back", "flip"), t("back"));
  if (failed || !apps) return view.replaceChildren(h("p", { class: "empty" }, t(failed ? "error" : "loading")));
  const a = apps.find(x => x.id === id);
  if (!a) return view.replaceChildren(h("div", { class: "empty" }, h("p", {}, t("missing")), back));
  const shots = (a.images || []).filter(safeUrl), features = list(a, "features");
  const windowsOnly = /\.(exe|msi)($|\?)/i.test(a.downloadUrl || "") && !/Windows/i.test(navigator.userAgent);
  view.replaceChildren(h("article", { class: "detail" },
    h("div", {}, back),
    h("div", { class: "head" }, appIcon(a, "lg"), h("div", {}, h("h1", {}, loc(a, "name")), meta(a))),
    dlButton(a),
    windowsOnly && h("div", { class: "note" }, icon("info"), h("span", {}, t("win"))),
    h("div", { class: "row" }, h("button", { class: "btn", onclick: () => share(a) }, icon("share"), t("share"))),
    shots.length > 0 && h("div", { class: "gallery" }, shots.map(s => h("button", { type: "button", onclick: () => zoom(s) }, h("img", { src: s, alt: t("shot"), loading: "lazy" })))),
    h("section", {}, h("h2", {}, t("about")), h("p", { class: "pre" }, loc(a, "desc") || loc(a, "short"))),
    features.length > 0 && h("section", {}, h("h2", {}, t("features")), h("ul", { class: "features" }, features.map(f => h("li", {}, icon("check_circle"), h("span", {}, f)))))));
}
let last = "";
function render() {
  const m = location.hash.match(/^#\/app\/(.+)$/);
  m ? detail(decodeURIComponent(m[1])) : home();
  $("navHome").classList.toggle("active", !m && location.hash !== "#apps");
  $("navApps").classList.toggle("active", location.hash === "#apps");
  document.title = m && apps?.find(a => a.id === decodeURIComponent(m[1])) ? loc(apps.find(a => a.id === decodeURIComponent(m[1])), "name") + " — Forge" : "Forge";
  if (location.hash !== last) { last = location.hash; location.hash === "#apps" ? $("apps")?.scrollIntoView() : scrollTo(0, 0); }
}
function chrome() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = t(e.dataset.t));
  $("q").placeholder = t("search"); $("q").setAttribute("aria-label", t("search"));
  $("langTxt").textContent = t("other");
  const ext = (url, ic, label) => safeUrl(url) && h("a", { href: url, target: "_blank", rel: "noopener" }, icon(ic), label);
  $("links").replaceChildren(...[ext(window.GITHUB_URL, "code", "GitHub"), ext(window.TIKTOK_URL, "play_circle", t("tiktok"))].filter(Boolean));
}
$("lang").onclick = () => { lang = lang === "ar" ? "en" : "ar"; try { localStorage.setItem("forge-lang", lang); } catch {} chrome(); render(); };
$("q").oninput = e => {
  q = e.target.value;
  if (location.hash.startsWith("#/app/")) location.hash = "#/";
  else { $("hero")?.replaceChildren(...[hero()].filter(Boolean)); results(); }
};
addEventListener("hashchange", render);
chrome(); render();

const db = getFirestore(app);
// الاستعلام بيطلب البرامج الظاهرة بس، وقواعد الحماية بتمنع قراءة المخفي
onSnapshot(query(collection(db, "apps"), where("hidden", "==", false)),
  s => { failed = false; apps = s.docs.map(d => ({ id: d.id, ...d.data() })).sort(byOrder); render(); },
  e => { console.error(e); failed = true; render(); });
onSnapshot(doc(db, "settings", "store"), s => { featuredId = s.data()?.featuredId || ""; if (apps) render(); }, e => console.error(e));
