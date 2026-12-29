// أدوات مشتركة. كل النصوص بتتحط كنص (textContent) مش HTML، عشان الأمان
export function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if (k === "class") el.className = v;
    else if (k === "value" || k === "checked") el[k] = v;
    else el.setAttribute(k, v === true ? "" : v);
  }
  el.append(...kids.flat().filter(k => k != null && k !== false && k !== ""));
  return el;
}
export const icon = (name, cls = "") => h("span", { class: "ms " + cls, "aria-hidden": "true" }, name);
export const safeUrl = u => (typeof u === "string" && /^https:\/\/[^\s"'<>]+$/i.test(u) ? u : "");
export const appIcon = (a, cls = "") => safeUrl(a.icon)
  ? h("img", { class: "icon " + cls, src: a.icon, alt: "", loading: "lazy", decoding: "async" })
  : h("span", { class: "icon " + cls }, icon("apps"));
export const byOrder = (a, b) => (a.order ?? 0) - (b.order ?? 0);

// التحقق من صاحب المتجر (لإظهار أزرار الإدارة في الواجهة فقط؛ الحماية الحقيقية في firestore.rules)
export function isOwner(u) {
  if (!u) return false;
  const email = (window.ADMIN_EMAIL || "").trim().toLowerCase();
  if (email && u.email && u.email.toLowerCase() === email && u.emailVerified) return true;
  return !!window.ADMIN_PHONE && u.phoneNumber === window.ADMIN_PHONE;
}

// صورة مستخدم دائرية مع بديل تلقائي لو مفيش صورة أو فشلت في التحميل
export function avatar(url, name = "", cls = "") {
  const clean = safeUrl(url);
  const initial = (name || "").trim().charAt(0).toUpperCase();
  const makeFallback = () => h("span", { class: "avatar fallback " + cls, "aria-hidden": "true" },
    initial || icon("person", cls.includes("lg") ? "" : "sm"));
  if (!clean) return makeFallback();
  const img = h("img", {
    class: "avatar " + cls,
    src: clean,
    alt: name || "",
    loading: "lazy",
    decoding: "async",
    referrerpolicy: "no-referrer"
  });
  img.addEventListener("error", () => img.replaceWith(makeFallback()), { once: true });
  return img;
}

// تصغير الصورة قبل رفعها على ImgBB (مشتركة بين المتجر ولوحة التحكم)
export async function shrink(file, max) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image(); img.src = url; await img.decode();
    const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(img.naturalWidth * k));
    c.height = Math.max(1, Math.round(img.naturalHeight * k));
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL("image/webp", 0.82);
  } finally { URL.revokeObjectURL(url); }
}

// رفع صورة على ImgBB
export async function uploadToImgbb(dataUrl, key) {
  if (!key) throw new Error("NO_IMGBB_KEY");
  const body = new FormData();
  body.append("image", dataUrl.split(",")[1]);
  let res, json;
  try {
    res = await fetch("https://api.imgbb.com/1/upload?key=" + encodeURIComponent(key), {
      method: "POST", body, signal: AbortSignal.timeout(60000)
    });
    json = await res.json();
  } catch { throw new Error("NETWORK_ERROR"); }
  if (!res.ok || !json.success) throw new Error("IMGBB_REJECTED:" + (json.error?.message || res.status));
  return json.data.url;
}

// عرض متوسط التقييم بشكل ثابت زي 4.5 ★ (23)
export function ratingStats(a) {
  const count = Number(a?.ratingCount) || 0;
  const avg = count > 0 ? Math.min(5, Math.max(0, Number(a?.ratingAvg) || 0)) : 0;
  return { avg, count, text: avg.toFixed(1) };
}

export function ratingBadge(a, cls = "") {
  const { text, count } = ratingStats(a);
  return h("span", { class: "rating-badge " + (count > 0 ? "has" : "none") + " " + cls, dir: "ltr" },
    h("span", { class: "rb-num" }, text),
    icon("star", "sm" + (count > 0 ? " fill star-on" : "")),
    h("span", { class: "rb-cnt" }, "(" + count + ")"));
}

// تنسيق وقت التعليق بشكل مقروء بالعربي والإنجليزي
export function timeAgo(ts, lang = "ar") {
  if (!ts) return lang === "en" ? "Just now" : "الآن";
  const d = typeof ts.toDate === "function" ? ts.toDate() : new Date(ts);
  if (Number.isNaN(d.getTime())) return lang === "en" ? "Just now" : "الآن";
  const diffSec = Math.max(0, Math.floor((Date.now() - d.getTime()) / 1000));
  if (diffSec < 60) return lang === "en" ? "Just now" : "الآن";
  const min = Math.floor(diffSec / 60);
  if (min < 60) return lang === "en" ? min + "m ago" : "منذ " + min + (min === 1 ? " دقيقة" : min === 2 ? " دقيقتين" : min <= 10 ? " دقائق" : " دقيقة");
  const hr = Math.floor(min / 60);
  if (hr < 24) return lang === "en" ? hr + "h ago" : "منذ " + hr + (hr === 1 ? " ساعة" : hr === 2 ? " ساعتين" : hr <= 10 ? " ساعات" : " ساعة");
  const day = Math.floor(hr / 24);
  if (day < 30) return lang === "en" ? day + "d ago" : "منذ " + day + (day === 1 ? " يوم" : day === 2 ? " يومين" : day <= 10 ? " أيام" : " يوم");
  try {
    return d.toLocaleDateString(lang === "en" ? "en-US" : "ar-EG", { year: "numeric", month: "short", day: "numeric" });
  } catch { return d.toISOString().slice(0, 10); }
}
