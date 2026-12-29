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
