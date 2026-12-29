import { app, SDK } from "./firebase.js";
import { h, icon, safeUrl, appIcon, byOrder, isOwner, avatar, shrink, uploadToImgbb, ratingStats, ratingBadge, timeAgo } from "./common.js";
const A = await import(SDK + "firebase-auth.js");
const F = await import(SDK + "firebase-firestore.js");

const MAX_COMMENT = 500;
const T = {
  ar: {
    home: "الرئيسية", apps: "البرامج", search: "ابحث باسم البرنامج", all: "الكل",
    available: "متاح الآن", dev: "قيد التطوير", featured: "البرنامج المميز",
    details: "التفاصيل", download: "تحميل", soon: "التحميل مش متاح لسه",
    features: "المميزات", about: "عن البرنامج", back: "رجوع",
    loading: "جاري التحميل...", none: "مفيش برامج مطابقة",
    error: "تعذر تحميل البرامج. اتأكد من الإنترنت وحدّث الصفحة.",
    missing: "البرنامج ده مش موجود", why: "ليه Forge؟",
    why1: "برامج خفيفة", why2: "مجانية", why3: "بتحترم خصوصيتك",
    win: "البرنامج ده بيشتغل على ويندوز. انسخ اللينك وافتحه من الكمبيوتر.",
    copy: "نسخ رابط الصفحة", share: "مشاركة", copied: "تم نسخ الرابط",
    tiktok: "تيك توك", other: "EN", close: "إغلاق", shot: "صورة من البرنامج",
    // auth & profile
    login: "دخول", logout: "تسجيل الخروج", profile: "البروفايل", admin: "لوحة التحكم",
    signinTitle: "تسجيل الدخول", signupTitle: "إنشاء حساب جديد",
    signinTab: "دخول", signupTab: "حساب جديد",
    googleBtn: "المتابعة بحساب جوجل", orEmail: "أو بالإيميل وكلمة السر",
    nameLbl: "الاسم", emailLbl: "الإيميل", passLbl: "كلمة السر",
    forgot: "نسيت كلمة السر", resetSent: "لو الإيميل مسجل هتوصلك رسالة لاستعادة كلمة السر",
    signedIn: "أهلاً بيك يا ", signedOut: "تم تسجيل الخروج",
    needAuthProfile: "سجّل دخول عشان تعدّل البروفايل بتاعك",
    profileTitle: "البروفايل الشخصي", changePhoto: "تغيير الصورة",
    uploading: "جاري رفع الصورة...", photoUploaded: "اترفعت الصورة — متنساش تدوس حفظ",
    photoUrlLbl: "أو رابط صورة جاهز (https://)", useLink: "استخدام",
    resetGoogle: "استعادة صورة جوجل", removePhoto: "إزالة الصورة",
    save: "حفظ التغييرات", saving: "جاري الحفظ...", saved: "اتحفظت بيانات البروفايل",
    nameReq: "الاسم مطلوب (من 1 لـ 40 حرف)", urlHttps: "الرابط لازم يبدأ بـ https://",
    noImgbb: "رفع الصور مش متفعّل لسه من لوحة التحكم. تقدر تحط رابط صورة https:// مباشر.",
    imgbbFail: "فشل رفع الصورة: ", notImage: "الملف ده مش صورة مدعومة",
    joined: "عضو في Forge", accountNote: "الاسم والصورة دي هيظهروا جنب تعليقاتك وردودك لكل المستخدمين.",
    // ratings
    ratingsTitle: "التقييمات", ratingsWord: "تقييم", noRatings: "لسه مفيش تقييمات",
    ratePrompt: "اضغط على النجوم لتقييم البرنامج",
    yourRating: "تقييمك:", rateSaved: "شكراً! تم حفظ تقييمك",
    rateUpdated: "تم تحديث تقييمك", rateLogin: "سجّل دخول عشان تقيّم البرنامج",
    starOf: "نجمة من 5",
    // comments
    commentsTitle: "التعليقات", writeComment: "اكتب تعليقك...",
    writeReply: "اكتب ردك...", send: "إرسال", reply: "رد",
    delete: "حذف", cancel: "إلغاء", confirmDelete: "تأكيد الحذف",
    deleteCmtAsk: "متأكد إنك عايز تحذف التعليق ده؟",
    deleteWithRepliesAsk: "متأكد؟ هيتحذف التعليق ومعاه كل الردود اللي تحته.",
    cmtAdded: "تم نشر تعليقك", replyAdded: "تم نشر ردك", cmtDeleted: "تم حذف التعليق",
    cmtEmpty: "اكتب تعليق الأول", cmtTooLong: "التعليق أطول من المسموح",
    noComments: "لسه مفيش تعليقات. كن أول من يعلّق!",
    loginToComment: "سجّل دخول عشان تكتب تعليق أو ترد على غيرك.",
    loginToReply: "سجّل دخول عشان ترد على التعليق",
    deletedParent: "تم حذف التعليق الأصلي",
    prev: "السابق", next: "التالي", userFallback: "مستخدم",
    // errors
    errGeneric: "حصلت مشكلة: ",
    errBadCred: "الإيميل أو كلمة السر غلط",
    errBadEmail: "الإيميل مكتوب غلط",
    errEmailUsed: "الإيميل ده مسجل قبل كده",
    errWeakPass: "كلمة السر قصيرة (لازم 6 حروف أو أكتر)",
    errTooMany: "محاولات كتير، استنى شوية وجرب تاني",
    errUnauthDomain: "الدومين ده مش مضاف في Authorized domains في Firebase",
    errNotAllowed: "طريقة الدخول دي مش مفعلة في Firebase Console",
    errPopupClosed: "قفلت نافذة جوجل قبل ما تكمل",
    errPopupBlocked: "المتصفح منع نافذة جوجل، اسمح بالنوافذ المنبثقة",
    errPerm: "Firestore رفض العملية — اتأكد إنك حدّثت قواعد الحماية",
    errNet: "مفيش اتصال بالإنترنت"
  },
  en: {
    home: "Home", apps: "Apps", search: "Search apps by name", all: "All",
    available: "Available now", dev: "In development", featured: "Featured",
    details: "Details", download: "Download", soon: "Download not available yet",
    features: "Features", about: "About", back: "Back",
    loading: "Loading...", none: "No matching apps",
    error: "Could not load apps. Check your connection and refresh.",
    missing: "This app was not found", why: "Why Forge?",
    why1: "Lightweight apps", why2: "Free", why3: "Respects your privacy",
    win: "This app runs on Windows. Copy the link and open it on your computer.",
    copy: "Copy page link", share: "Share", copied: "Link copied",
    tiktok: "TikTok", other: "عربي", close: "Close", shot: "App screenshot",
    // auth & profile
    login: "Sign in", logout: "Sign out", profile: "Profile", admin: "Admin panel",
    signinTitle: "Sign in", signupTitle: "Create account",
    signinTab: "Sign in", signupTab: "Sign up",
    googleBtn: "Continue with Google", orEmail: "Or with email and password",
    nameLbl: "Display name", emailLbl: "Email", passLbl: "Password",
    forgot: "Forgot password", resetSent: "If this email is registered, a reset link has been sent",
    signedIn: "Welcome, ", signedOut: "Signed out",
    needAuthProfile: "Sign in to edit your profile",
    profileTitle: "Your Profile", changePhoto: "Change photo",
    uploading: "Uploading photo...", photoUploaded: "Photo uploaded — don't forget to save",
    photoUrlLbl: "Or paste a direct image URL (https://)", useLink: "Use",
    resetGoogle: "Reset Google photo", removePhoto: "Remove photo",
    save: "Save changes", saving: "Saving...", saved: "Profile saved",
    nameReq: "Name is required (1–40 chars)", urlHttps: "URL must start with https://",
    noImgbb: "Image upload isn't enabled in Admin settings yet. You can paste an https:// image URL instead.",
    imgbbFail: "Upload failed: ", notImage: "Unsupported image file",
    joined: "Forge member", accountNote: "Your name and photo appear next to your comments and replies for everyone.",
    // ratings
    ratingsTitle: "Ratings", ratingsWord: "ratings", noRatings: "No ratings yet",
    ratePrompt: "Tap a star to rate this app",
    yourRating: "Your rating:", rateSaved: "Thanks! Rating saved",
    rateUpdated: "Rating updated", rateLogin: "Sign in to rate this app",
    starOf: "stars out of 5",
    // comments
    commentsTitle: "Comments", writeComment: "Write a comment...",
    writeReply: "Write a reply...", send: "Post", reply: "Reply",
    delete: "Delete", cancel: "Cancel", confirmDelete: "Confirm delete",
    deleteCmtAsk: "Are you sure you want to delete this comment?",
    deleteWithRepliesAsk: "Delete this comment and all replies under it?",
    cmtAdded: "Comment posted", replyAdded: "Reply posted", cmtDeleted: "Comment deleted",
    cmtEmpty: "Write something first", cmtTooLong: "Comment is too long",
    noComments: "No comments yet. Be the first to comment!",
    loginToComment: "Sign in to post a comment or reply.",
    loginToReply: "Sign in to reply to this comment",
    deletedParent: "Original comment deleted",
    prev: "Previous", next: "Next", userFallback: "User",
    // errors
    errGeneric: "Error: ",
    errBadCred: "Wrong email or password",
    errBadEmail: "Invalid email address",
    errEmailUsed: "This email is already registered",
    errWeakPass: "Password is too short (min 6 characters)",
    errTooMany: "Too many attempts, please wait and try again",
    errUnauthDomain: "This domain is not in Firebase Authorized domains",
    errNotAllowed: "This sign-in method is not enabled in Firebase Console",
    errPopupClosed: "Google sign-in popup was closed",
    errPopupBlocked: "Popup was blocked by browser — allow popups and retry",
    errPerm: "Firestore denied the request — check your security rules",
    errNet: "Network error"
  }
};

const read = k => { try { return localStorage.getItem(k); } catch { return null; } };
let lang = read("forge-lang") === "en" ? "en" : "ar";
let apps = null, failed = false, featuredId = "", q = "", filter = "all";
let currentUser = null, myProfile = null, sharedImgbbKey = "", authReady = false;
let menuOpen = false;
let activeAppId = null, activeViewKey = "";
let activeComments = [], activeMyRating = 0;
let replyOpenFor = null; // commentId currently showing inline reply box
let detailUnsubs = [], myProfileUnsub = null, uploadKeyUnsub = null;
const userProfiles = new Map(), userUnsubs = new Map();

const $ = id => document.getElementById(id);
const t = k => T[lang][k];
const loc = (a, f) => (lang === "en" ? a[f + "En"] || a[f + "Ar"] : a[f + "Ar"] || a[f + "En"]) || "";
const list = (a, f) => { const v = loc(a, f); return Array.isArray(v) ? v : []; };
const norm = s => String(s || "").toLowerCase().replace(/[\u064B-\u0652]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
const href = a => "#/app/" + encodeURIComponent(a.id);

const auth = A.getAuth(app);
const db = F.getFirestore(app);

function authErr(e) {
  const map = {
    "auth/invalid-credential": "errBadCred",
    "auth/invalid-email": "errBadEmail",
    "auth/email-already-in-use": "errEmailUsed",
    "auth/weak-password": "errWeakPass",
    "auth/too-many-requests": "errTooMany",
    "auth/unauthorized-domain": "errUnauthDomain",
    "auth/operation-not-allowed": "errNotAllowed",
    "auth/popup-closed-by-user": "errPopupClosed",
    "auth/popup-blocked": "errPopupBlocked",
    "auth/network-request-failed": "errNet",
    "permission-denied": "errPerm"
  };
  return map[e?.code] ? t(map[e.code]) : t("errGeneric") + (e?.code || e?.message || "");
}
function toast(m) {
  const el = $("toast");
  el.textContent = m; el.hidden = false;
  clearTimeout(el._h); el._h = setTimeout(() => el.hidden = true, 2800);
}
const getImgbbKey = () => (sharedImgbbKey || read("forge-imgbb-key") || (window.IMGBB_KEY || "")).trim();
const getMyName = () => (myProfile?.displayName || currentUser?.displayName || (currentUser?.email || "").split("@")[0] || t("userFallback")).slice(0, 40);
const getMyPhoto = () => safeUrl(myProfile?.photoURL ?? currentUser?.photoURL ?? "");

// ==================== User Profiles & Auth ====================
async function ensureUserProfile(u) {
  if (!u) return;
  const ref = F.doc(db, "users", u.uid);
  try {
    const snap = await F.getDoc(ref);
    if (!snap.exists()) {
      const displayName = (u.displayName || (u.email || "").split("@")[0] || t("userFallback")).trim().slice(0, 40);
      const photoURL = safeUrl(u.photoURL || "");
      await F.setDoc(ref, {
        displayName,
        photoURL,
        createdAt: F.serverTimestamp(),
        updatedAt: F.serverTimestamp()
      });
    }
  } catch (e) { console.error("ensureUserProfile", e); }
}

function subscribeUserProfile(uid) {
  if (!uid || userUnsubs.has(uid)) return;
  const unsub = F.onSnapshot(F.doc(db, "users", uid), s => {
    if (s.exists()) {
      userProfiles.set(uid, s.data());
      if (activeAppId) refreshCommentsList();
    }
  }, () => {});
  userUnsubs.set(uid, unsub);
}

function authorInfo(c) {
  const live = c.uid ? userProfiles.get(c.uid) : null;
  return {
    name: live?.displayName || c.authorName || t("userFallback"),
    photo: live ? safeUrl(live.photoURL || "") : safeUrl(c.authorPhoto || "")
  };
}

function renderAuthArea() {
  const box = $("authArea"); if (!box) return;
  if (!currentUser) {
    menuOpen = false;
    box.replaceChildren(h("button", {
      type: "button",
      class: "auth-btn",
      onclick: () => openAuthModal()
    }, icon("login", "sm"), h("span", {}, t("login"))));
    return;
  }
  const name = getMyName();
  const photo = getMyPhoto();
  const pill = h("button", {
    type: "button",
    class: "user-pill",
    "aria-expanded": String(menuOpen),
    "aria-haspopup": "menu",
    onclick: e => { e.stopPropagation(); menuOpen = !menuOpen; renderAuthArea(); }
  }, avatar(photo, name, "xs"), h("span", { class: "user-name" }, name));
  const menu = menuOpen ? h("div", { class: "user-menu", role: "menu", onclick: e => e.stopPropagation() },
    h("div", { class: "um-head" }, avatar(photo, name, "sm"), h("div", { class: "um-meta" }, h("strong", {}, name), h("small", { dir: "ltr" }, currentUser.email || ""))),
    h("a", { href: "#/profile", role: "menuitem", onclick: () => { menuOpen = false; renderAuthArea(); } }, icon("person", "sm"), t("profile")),
    isOwner(currentUser) && h("a", { href: "admin.html", role: "menuitem" }, icon("settings", "sm"), t("admin")),
    h("button", { type: "button", role: "menuitem", class: "um-out", onclick: async () => {
      menuOpen = false;
      await A.signOut(auth);
      toast(t("signedOut"));
    } }, icon("logout", "sm"), t("logout"))) : null;
  box.replaceChildren(h("div", { class: "user-wrap" }, pill, menu));
}

document.addEventListener("click", () => { if (menuOpen) { menuOpen = false; renderAuthArea(); } });
document.addEventListener("keydown", e => { if (e.key === "Escape" && menuOpen) { menuOpen = false; renderAuthArea(); } });

function openAuthModal(reason = "", defaultMode = "signin") {
  const dlg = $("authDlg");
  let mode = defaultMode;
  const msg = h("p", { class: "msg" + (reason ? " info" : ""), role: "alert" }, reason);
  const nameIn = h("input", { class: "in", type: "text", autocomplete: "name", maxlength: "40", placeholder: t("nameLbl") });
  const emailIn = h("input", { class: "in", type: "email", autocomplete: "email", dir: "ltr", required: true });
  const passIn = h("input", { class: "in", type: "password", autocomplete: "current-password", dir: "ltr", required: true, minlength: "6" });
  const nameField = h("label", { class: "field" }, h("span", {}, t("nameLbl")), nameIn);
  const submitBtn = h("button", { type: "submit", class: "btn primary big-sm" }, icon("login"), t("signinTab"));
  const forgotBtn = h("button", { type: "button", class: "btn", onclick: async () => {
    const em = emailIn.value.trim();
    if (!em) { msg.className = "msg err"; msg.textContent = t("errBadEmail"); return; }
    try { await A.sendPasswordResetEmail(auth, em); msg.className = "msg ok"; msg.textContent = t("resetSent"); }
    catch (e) { msg.className = "msg err"; msg.textContent = authErr(e); }
  } }, icon("mail", "sm"), t("forgot"));
  const titleEl = h("h2", {}, icon("account_circle"), t("signinTitle"));
  const tabIn = h("button", { type: "button", class: "active" }, t("signinTab"));
  const tabUp = h("button", { type: "button" }, t("signupTab"));

  const setMode = m => {
    mode = m;
    tabIn.classList.toggle("active", m === "signin");
    tabUp.classList.toggle("active", m === "signup");
    titleEl.replaceChildren(icon("account_circle"), t(m === "signin" ? "signinTitle" : "signupTitle"));
    nameField.hidden = m === "signin";
    passIn.autocomplete = m === "signin" ? "current-password" : "new-password";
    submitBtn.replaceChildren(icon(m === "signin" ? "login" : "person"), t(m === "signin" ? "signinTab" : "signupTab"));
    forgotBtn.hidden = m === "signup";
    if (!reason) msg.textContent = "";
    reason = "";
  };
  tabIn.onclick = () => setMode("signin");
  tabUp.onclick = () => setMode("signup");

  const googleBtn = h("button", { type: "button", class: "btn primary big-sm google-btn", onclick: async () => {
    msg.textContent = ""; googleBtn.disabled = true;
    try {
      const cred = await A.signInWithPopup(auth, new A.GoogleAuthProvider());
      await ensureUserProfile(cred.user);
      dlg.close();
      toast(t("signedIn") + (cred.user.displayName || ""));
    } catch (e) { msg.className = "msg err"; msg.textContent = authErr(e); }
    finally { googleBtn.disabled = false; }
  } }, icon("account_circle"), t("googleBtn"));

  const form = h("form", { onsubmit: async e => {
    e.preventDefault();
    msg.textContent = ""; submitBtn.disabled = true;
    const em = emailIn.value.trim(), pw = passIn.value;
    try {
      if (mode === "signup") {
        const nm = nameIn.value.trim();
        if (!nm || nm.length > 40) { msg.className = "msg err"; msg.textContent = t("nameReq"); return; }
        const cred = await A.createUserWithEmailAndPassword(auth, em, pw);
        await A.updateProfile(cred.user, { displayName: nm }).catch(() => {});
        await F.setDoc(F.doc(db, "users", cred.user.uid), {
          displayName: nm,
          photoURL: "",
          createdAt: F.serverTimestamp(),
          updatedAt: F.serverTimestamp()
        });
        dlg.close();
        toast(t("signedIn") + nm);
      } else {
        const cred = await A.signInWithEmailAndPassword(auth, em, pw);
        await ensureUserProfile(cred.user);
        dlg.close();
        toast(t("signedIn") + (cred.user.displayName || em.split("@")[0]));
      }
    } catch (err) { msg.className = "msg err"; msg.textContent = authErr(err); }
    finally { submitBtn.disabled = false; }
  } },
    nameField,
    h("label", { class: "field" }, h("span", {}, t("emailLbl")), emailIn),
    h("label", { class: "field" }, h("span", {}, t("passLbl")), passIn),
    h("div", { class: "row" }, submitBtn, forgotBtn));

  dlg.replaceChildren(
    h("div", { class: "dlg-head" }, titleEl, h("button", { type: "button", class: "ib", "aria-label": t("close"), onclick: () => dlg.close() }, icon("close"))),
    msg,
    googleBtn,
    h("div", { class: "auth-sep" }, h("span", {}, t("orEmail"))),
    h("div", { class: "tabs compact" }, tabIn, tabUp),
    form);
  setMode(mode);
  if (!dlg.open) dlg.showModal();
}

function askConfirm(message, onYes) {
  const d = $("ask");
  d.replaceChildren(
    h("p", {}, message),
    h("div", { class: "row", style: "margin-top:16px" },
      h("button", { type: "button", class: "btn danger", onclick: () => { d.close(); onYes(); } }, icon("delete", "sm"), t("confirmDelete")),
      h("button", { type: "button", class: "btn", onclick: () => d.close() }, icon("close", "sm"), t("cancel"))));
  d.showModal();
}

// ==================== Store Views ====================
const chip = a => h("span", { class: "chip " + (a.status === "available" ? "available" : "dev") }, t(a.status === "available" ? "available" : "dev"));
const meta = a => h("div", { class: "meta" },
  chip(a),
  ratingBadge(a),
  a.size && h("span", {}, icon("storage", "sm"), h("bdi", {}, a.size)),
  a.version && h("span", {}, icon("new_releases", "sm"), h("bdi", {}, a.version)),
  loc(a, "category") && h("span", {}, loc(a, "category")));

const dlButton = a => a.status === "available" && safeUrl(a.downloadUrl)
  ? h("a", { class: "btn primary big", href: a.downloadUrl, rel: "noopener" }, icon("download"), t("download"))
  : h("button", { class: "btn big", disabled: true }, icon("construction"), t("soon"));

// كارت برنامج مضغوط للشريط الأفقي
function card(a) {
  return h("a", { class: "card", href: href(a), draggable: "false" },
    h("div", { class: "top" },
      appIcon(a, "sm-icon"),
      h("div", { class: "card-head" },
        h("h3", {}, loc(a, "name")),
        chip(a))),
    h("p", { class: "card-desc" }, loc(a, "short")),
    h("div", { class: "card-foot" },
      ratingBadge(a),
      a.size && h("span", { class: "card-size" }, h("bdi", {}, a.size))));
}

// شريط أفقي مع أسهم + سحب بالماوس + تمرير ناعم باللمس على الموبايل
function setupCarousel(strip, prevBtn, nextBtn) {
  const isRtl = () => document.documentElement.dir === "rtl";
  const updateArrows = () => {
    const overflow = strip.scrollWidth > strip.clientWidth + 4;
    prevBtn.hidden = !overflow;
    nextBtn.hidden = !overflow;
    if (!overflow) return;
    const pos = Math.abs(strip.scrollLeft);
    const max = strip.scrollWidth - strip.clientWidth - 2;
    prevBtn.disabled = pos <= 2;
    nextBtn.disabled = pos >= max;
  };
  const step = dir => {
    const amount = Math.max(220, Math.round(strip.clientWidth * 0.75));
    const sign = isRtl() ? -dir : dir;
    strip.scrollBy({ left: sign * amount, behavior: "smooth" });
  };
  prevBtn.onclick = () => step(-1);
  nextBtn.onclick = () => step(1);
  strip.addEventListener("scroll", updateArrows, { passive: true });
  new ResizeObserver(updateArrows).observe(strip);

  // سحب بالماوس للديسكتوب من غير ما يفتح الكارت بالغلط
  strip.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    let moved = false;
    const startX = e.clientX;
    const startScroll = strip.scrollLeft;
    strip.classList.add("grabbing");
    const onMove = ev => {
      const dx = ev.clientX - startX;
      if (Math.abs(dx) > 6) moved = true;
      if (moved) strip.scrollLeft = startScroll - dx;
    };
    const onStop = () => {
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerup", onStop);
      removeEventListener("pointercancel", onStop);
      strip.classList.remove("grabbing");
      if (moved) {
        const blockClick = ev => { ev.preventDefault(); ev.stopPropagation(); };
        strip.addEventListener("click", blockClick, { capture: true, once: true });
        setTimeout(() => strip.removeEventListener("click", blockClick, { capture: true }), 50);
      }
    };
    addEventListener("pointermove", onMove);
    addEventListener("pointerup", onStop);
    addEventListener("pointercancel", onStop);
  });
  requestAnimationFrame(updateArrows);
}

function results() {
  const box = $("results"); if (!box) return;
  if (failed) return box.replaceChildren(h("p", { class: "empty" }, t("error")));
  if (!apps) return box.replaceChildren(h("p", { class: "empty" }, t("loading")));
  const found = apps.filter(a => (filter === "all" || a.status === filter) && norm(a.nameAr + " " + a.nameEn).includes(norm(q.trim())));
  if (!found.length) return box.replaceChildren(h("p", { class: "empty" }, t("none")));

  const strip = h("div", { class: "strip", role: "region", "aria-label": t("apps") }, found.map(card));
  const prevBtn = h("button", { type: "button", class: "car-btn prev", "aria-label": t("prev") },
    icon(lang === "ar" ? "chevron_right" : "chevron_left"));
  const nextBtn = h("button", { type: "button", class: "car-btn next", "aria-label": t("next") },
    icon(lang === "ar" ? "chevron_left" : "chevron_right"));
  box.replaceChildren(h("div", { class: "carousel-wrap" }, prevBtn, strip, nextBtn));
  setupCarousel(strip, prevBtn, nextBtn);
}

function hero() {
  const a = apps && (apps.find(x => x.id === featuredId) || apps.find(x => x.status === "available"));
  if (!a || q) return null;
  const shot = (a.images || []).find(safeUrl);
  return h("section", { class: "hero" + (shot ? "" : " noshot") },
    h("div", {},
      h("div", { class: "tag" }, icon("star", "sm fill active"), t("featured"), ratingBadge(a, "hero-rb")),
      h("div", { class: "row" }, appIcon(a, "lg"), h("h1", {}, loc(a, "name"))),
      h("p", {}, loc(a, "short")),
      h("div", { class: "row" }, dlButton(a), h("a", { class: "btn", href: href(a) }, icon("info"), t("details")))),
    shot && h("img", { class: "shot", src: shot, alt: t("shot") }));
}

function home() {
  const tabs = h("div", { class: "tabs", id: "apps" }, ["all", "available", "dev"].map(k =>
    h("button", {
      type: "button",
      class: k === filter ? "active" : "",
      "aria-pressed": String(k === filter),
      onclick: e => {
        filter = k;
        for (const b of tabs.children) { b.classList.toggle("active", b === e.currentTarget); b.setAttribute("aria-pressed", String(b === e.currentTarget)); }
        results();
      }
    }, t(k))));
  $("view").replaceChildren(
    h("div", { id: "hero" }, hero()),
    tabs,
    h("div", { id: "results" }),
    h("section", { class: "why" }, h("h2", {}, t("why")), h("ul", {},
      [["bolt", "why1"], ["money_off", "why2"], ["shield", "why3"]].map(([i, k]) => h("li", {}, icon(i), t(k))))));
  results();
}

// ==================== Profile Page ====================
function profileView() {
  const view = $("view");
  const back = h("a", { class: "btn", href: "#/" }, icon("arrow_back", "flip"), t("back"));
  if (!authReady) return view.replaceChildren(h("p", { class: "empty" }, t("loading")));
  if (!currentUser) {
    return view.replaceChildren(h("section", { class: "panel profile-panel empty-auth" },
      icon("account_circle", "xl"),
      h("h1", {}, t("profileTitle")),
      h("p", { class: "msg" }, t("needAuthProfile")),
      h("div", { class: "row", style: "justify-content:center" },
        h("button", { type: "button", class: "btn primary", onclick: () => openAuthModal(t("needAuthProfile")) }, icon("login"), t("login")),
        back)));
  }

  let draftPhoto = getMyPhoto();
  let uploading = false;
  const googlePhoto = safeUrl(currentUser.providerData?.find(p => p.providerId === "google.com")?.photoURL || "");
  const nameIn = h("input", { class: "in", type: "text", maxlength: "40", value: getMyName(), required: true });
  const linkIn = h("input", { class: "in", type: "url", dir: "ltr", placeholder: "https://..." });
  const msg = h("p", { class: "msg", role: "alert" });
  const avatarSlot = h("div", { class: "profile-avatar-slot" });
  const saveBtn = h("button", { type: "submit", class: "btn primary" }, icon("check_circle"), t("save"));
  const resetGoogleBtn = h("button", { type: "button", class: "btn", onclick: () => { draftPhoto = googlePhoto; drawAvatar(); } }, icon("account_circle", "sm"), t("resetGoogle"));
  const removeBtn = h("button", { type: "button", class: "btn danger", onclick: () => { draftPhoto = ""; drawAvatar(); } }, icon("delete", "sm"), t("removePhoto"));

  const say = (m, cls = "") => { msg.textContent = m; msg.className = "msg " + cls; };
  const drawAvatar = () => {
    avatarSlot.replaceChildren(avatar(draftPhoto, nameIn.value.trim() || getMyName(), "lg"));
    resetGoogleBtn.hidden = !googlePhoto || draftPhoto === googlePhoto;
    removeBtn.hidden = !draftPhoto;
  };
  nameIn.addEventListener("input", drawAvatar);

  const fileIn = h("input", { type: "file", accept: "image/*", hidden: true, onchange: async e => {
    const file = e.target.files?.[0]; e.target.value = "";
    if (!file) return;
    const key = getImgbbKey();
    if (!key) return say(t("noImgbb"), "err");
    uploading = true; saveBtn.disabled = true; say(t("uploading"));
    try {
      const dataUrl = await shrink(file, 256);
      const url = await uploadToImgbb(dataUrl, key);
      draftPhoto = url;
      drawAvatar();
      say(t("photoUploaded"), "ok");
    } catch (err) {
      if (err.message === "NO_IMGBB_KEY") say(t("noImgbb"), "err");
      else if (err.name === "EncodingError") say(t("notImage"), "err");
      else say(t("imgbbFail") + err.message, "err");
    } finally { uploading = false; saveBtn.disabled = false; }
  } });

  const uploadBtn = h("button", { type: "button", class: "btn", onclick: () => fileIn.click() }, icon("upload", "sm"), t("changePhoto"));

  const form = h("form", { novalidate: true, onsubmit: async e => {
    e.preventDefault();
    if (uploading) return;
    const nm = nameIn.value.trim();
    if (!nm || nm.length > 40) return say(t("nameReq"), "err");
    if (draftPhoto && !safeUrl(draftPhoto)) return say(t("urlHttps"), "err");
    saveBtn.disabled = true;
    say(t("saving"));
    try {
      const ref = F.doc(db, "users", currentUser.uid);
      const snap = await F.getDoc(ref);
      const payload = { displayName: nm, photoURL: draftPhoto, updatedAt: F.serverTimestamp() };
      if (!snap.exists()) payload.createdAt = F.serverTimestamp();
      await F.setDoc(ref, payload, { merge: true });
      await A.updateProfile(currentUser, { displayName: nm, photoURL: draftPhoto || "" }).catch(() => {});
      myProfile = { ...(myProfile || {}), displayName: nm, photoURL: draftPhoto };
      userProfiles.set(currentUser.uid, myProfile);
      renderAuthArea();
      say(t("saved"), "ok");
      toast(t("saved"));
    } catch (err) {
      console.error(err);
      say(authErr(err), "err");
    } finally { saveBtn.disabled = false; }
  } },
    h("div", { class: "profile-top" },
      avatarSlot,
      h("div", { class: "profile-actions" },
        h("div", { class: "row" }, uploadBtn, fileIn, resetGoogleBtn, removeBtn),
        !getImgbbKey() && h("p", { class: "msg small-note" }, t("noImgbb")))),
    h("label", { class: "field" }, h("span", {}, t("photoUrlLbl")),
      h("div", { class: "row" }, linkIn, h("button", { type: "button", class: "btn", onclick: () => {
        const u = linkIn.value.trim();
        if (!safeUrl(u)) return say(t("urlHttps"), "err");
        draftPhoto = u; linkIn.value = ""; say(""); drawAvatar();
      } }, icon("link", "sm"), t("useLink")))),
    h("label", { class: "field" }, h("span", {}, t("nameLbl")), nameIn),
    h("p", { class: "msg small-note" }, t("accountNote")),
    msg,
    h("div", { class: "row" }, saveBtn, back));

  view.replaceChildren(h("section", { class: "panel profile-panel" },
    h("div", { class: "profile-head" },
      h("h1", {}, icon("person"), t("profileTitle")),
      h("span", { class: "chip available" }, t("joined"))),
    currentUser.email && h("p", { class: "msg", dir: "ltr", style: "margin-top:0" }, currentUser.email),
    form));
  drawAvatar();
}

// ==================== Ratings & Comments ====================
function clearDetailSubs() {
  detailUnsubs.forEach(f => f());
  detailUnsubs = [];
  activeAppId = null;
  activeComments = [];
  activeMyRating = 0;
  replyOpenFor = null;
}

async function submitRating(appId, val) {
  if (!currentUser) return openAuthModal(t("rateLogin"));
  const wasRated = activeMyRating > 0;
  const appRef = F.doc(db, "apps", appId);
  const rateRef = F.doc(db, "apps", appId, "ratings", currentUser.uid);
  try {
    await F.runTransaction(db, async tx => {
      const appSnap = await tx.get(appRef);
      if (!appSnap.exists()) throw new Error("APP_MISSING");
      const rateSnap = await tx.get(rateRef);
      const data = appSnap.data();
      let count = Number(data.ratingCount) || 0;
      let sum = Number(data.ratingSum) || 0;
      if (rateSnap.exists()) {
        const oldVal = Number(rateSnap.data().value) || 0;
        sum = sum - oldVal + val;
      } else {
        count += 1;
        sum += val;
      }
      const avg = count > 0 ? Math.round((sum / count) * 10) / 10 : 0;
      tx.set(rateRef, { uid: currentUser.uid, value: val, updatedAt: F.serverTimestamp() });
      tx.update(appRef, { ratingCount: count, ratingSum: sum, ratingAvg: avg });
    });
    activeMyRating = val;
    toast(t(wasRated ? "rateUpdated" : "rateSaved"));
    refreshRatingBox();
  } catch (e) {
    console.error("rating failed", e);
    toast(authErr(e));
  }
}

function buildRatingContent(a) {
  const { text, count } = ratingStats(a);
  let hover = 0;
  const starBtns = [1, 2, 3, 4, 5].map(n => {
    const b = h("button", {
      type: "button",
      class: "star-btn",
      "aria-label": n + " " + t("starOf"),
      onpointerenter: () => { hover = n; paint(); },
      onpointerleave: () => { hover = 0; paint(); },
      onclick: () => submitRating(a.id, n)
    }, icon("star", "star-lg"));
    return b;
  });
  const paint = () => {
    const active = hover || activeMyRating;
    starBtns.forEach((b, i) => {
      const ic = b.firstChild;
      const on = i + 1 <= active;
      ic.classList.toggle("fill", on);
      ic.classList.toggle("star-on", on);
      b.setAttribute("aria-pressed", String(i + 1 === activeMyRating));
    });
  };
  paint();

  const summary = h("div", { class: "rate-summary" },
    h("span", { class: "rate-big", dir: "ltr" }, count > 0 ? text : "—"),
    h("div", {},
      h("div", { class: "rate-static-stars", dir: "ltr", "aria-hidden": "true" },
        [1, 2, 3, 4, 5].map(n => icon("star", "sm" + (n <= Math.round(Number(text)) && count > 0 ? " fill star-on" : "")))),
      h("div", { class: "rate-sub" }, count > 0 ? "(" + count + " " + t("ratingsWord") + ")" : t("noRatings"))));

  const hint = currentUser
    ? (activeMyRating > 0 ? t("yourRating") + " " + activeMyRating + " / 5" : t("ratePrompt"))
    : t("rateLogin");

  return [
    summary,
    h("div", { class: "rate-pick" },
      h("div", { class: "stars-row", dir: "ltr", role: "group", "aria-label": t("ratePrompt") }, starBtns),
      h("span", { class: "rate-hint" }, hint))
  ];
}

function refreshRatingBox() {
  if (!activeAppId) return;
  const a = apps?.find(x => x.id === activeAppId);
  if (!a) return;
  const box = $("ratingBox");
  if (box) box.replaceChildren(...buildRatingContent(a));
  const headBadge = $("detailRatingBadge");
  if (headBadge) headBadge.replaceWith(Object.assign(ratingBadge(a), { id: "detailRatingBadge" }));
}

async function postComment(appId, text, parentId = null) {
  if (!currentUser) { openAuthModal(t(parentId ? "loginToReply" : "loginToComment")); return false; }
  const clean = text.trim();
  if (!clean) { toast(t("cmtEmpty")); return false; }
  if (clean.length > MAX_COMMENT) { toast(t("cmtTooLong")); return false; }
  try {
    await F.addDoc(F.collection(db, "apps", appId, "comments"), {
      uid: currentUser.uid,
      text: clean,
      parentId: parentId || null,
      authorName: getMyName().slice(0, 60),
      authorPhoto: getMyPhoto(),
      createdAt: F.serverTimestamp()
    });
    toast(t(parentId ? "replyAdded" : "cmtAdded"));
    return true;
  } catch (e) {
    console.error("comment failed", e);
    toast(authErr(e));
    return false;
  }
}

async function deleteComment(appId, c, replies = []) {
  const admin = isOwner(currentUser);
  const msg = admin && !c.parentId && replies.length > 0 ? t("deleteWithRepliesAsk") : t("deleteCmtAsk");
  askConfirm(msg, async () => {
    try {
      if (admin && !c.parentId && replies.length > 0) {
        const batch = F.writeBatch(db);
        batch.delete(F.doc(db, "apps", appId, "comments", c.id));
        for (const r of replies) batch.delete(F.doc(db, "apps", appId, "comments", r.id));
        await batch.commit();
      } else {
        await F.deleteDoc(F.doc(db, "apps", appId, "comments", c.id));
      }
      toast(t("cmtDeleted"));
    } catch (e) {
      console.error("delete failed", e);
      toast(authErr(e));
    }
  });
}

function makeCommentNode(appId, c, isReply, childReplies = []) {
  const info = authorInfo(c);
  const canDel = currentUser && (currentUser.uid === c.uid || isOwner(currentUser));
  const acts = h("div", { class: "cmt-acts" },
    !isReply && h("button", { type: "button", class: "cmt-act", onclick: () => {
      if (!currentUser) return openAuthModal(t("loginToReply"));
      replyOpenFor = replyOpenFor === c.id ? null : c.id;
      refreshCommentsList();
    } }, icon("reply", "sm"), t("reply")),
    canDel && h("button", { type: "button", class: "cmt-act danger", onclick: () => deleteComment(appId, c, childReplies) }, icon("delete", "sm"), t("delete")));

  const node = h("div", { class: "cmt" + (isReply ? " reply" : "") },
    avatar(info.photo, info.name, isReply ? "xs" : "sm"),
    h("div", { class: "cmt-body" },
      h("div", { class: "cmt-head" },
        h("strong", { class: "cmt-author" }, info.name),
        h("span", { class: "cmt-time" }, timeAgo(c.createdAt, lang))),
      // النص بيتعرض كنص عادي (TextNode) عشان محدش يقدر يحقن HTML أو كود
      h("p", { class: "cmt-text" }, c.text),
      acts));

  if (!isReply && replyOpenFor === c.id && currentUser) {
    const ta = h("textarea", { class: "in cmt-ta", rows: "2", maxlength: String(MAX_COMMENT), placeholder: t("writeReply") });
    const cnt = h("span", { class: "char-cnt", dir: "ltr" }, "0 / " + MAX_COMMENT);
    ta.addEventListener("input", () => cnt.textContent = ta.value.length + " / " + MAX_COMMENT);
    const sendBtn = h("button", { type: "submit", class: "btn primary sm-btn" }, icon("send", "sm flip"), t("send"));
    const cancelBtn = h("button", { type: "button", class: "btn sm-btn", onclick: () => { replyOpenFor = null; refreshCommentsList(); } }, t("cancel"));
    const rForm = h("form", { class: "reply-form", onsubmit: async e => {
      e.preventDefault();
      sendBtn.disabled = true;
      const ok = await postComment(appId, ta.value, c.id);
      sendBtn.disabled = false;
      if (ok) { replyOpenFor = null; refreshCommentsList(); }
    } },
      ta,
      h("div", { class: "cmt-form-foot" }, cnt, h("div", { class: "row" }, cancelBtn, sendBtn)));
    node.querySelector(".cmt-body").append(rForm);
    requestAnimationFrame(() => ta.focus());
  }
  return node;
}

function refreshCommentsList() {
  const listEl = $("commentsList");
  const countEl = $("commentsCount");
  if (!listEl || !activeAppId) return;
  if (countEl) countEl.textContent = activeComments.length ? "(" + activeComments.length + ")" : "";

  if (!activeComments.length) {
    listEl.replaceChildren(h("p", { class: "empty cmt-empty" }, t("noComments")));
    return;
  }

  const tsVal = c => c.createdAt?.toMillis ? c.createdAt.toMillis() : Date.now();
  const topIds = new Set(activeComments.filter(c => !c.parentId).map(c => c.id));
  const topLevel = activeComments.filter(c => !c.parentId).sort((a, b) => tsVal(b) - tsVal(a));
  const repliesByParent = new Map();
  for (const c of activeComments) {
    if (c.parentId) {
      if (!repliesByParent.has(c.parentId)) repliesByParent.set(c.parentId, []);
      repliesByParent.get(c.parentId).push(c);
    }
  }
  for (const arr of repliesByParent.values()) arr.sort((a, b) => tsVal(a) - tsVal(b));

  const items = [];
  for (const c of topLevel) {
    const reps = repliesByParent.get(c.id) || [];
    items.push(h("div", { class: "cmt-thread" },
      makeCommentNode(activeAppId, c, false, reps),
      reps.length > 0 && h("div", { class: "cmt-replies" }, reps.map(r => makeCommentNode(activeAppId, r, true)))));
  }
  // لو صاحب تعليق مسح تعليقه الأصلي ولسه تحته ردود لناس تانية، نعرضها بشكل مرتب
  for (const [pid, reps] of repliesByParent.entries()) {
    if (!topIds.has(pid)) {
      items.push(h("div", { class: "cmt-thread" },
        h("div", { class: "cmt-deleted" }, icon("chat_bubble", "sm"), h("span", {}, t("deletedParent"))),
        h("div", { class: "cmt-replies" }, reps.map(r => makeCommentNode(activeAppId, r, true)))));
    }
  }
  listEl.replaceChildren(...items);
}

function renderCommentForm() {
  const box = $("commentFormBox");
  if (!box || !activeAppId) return;
  if (!currentUser) {
    box.replaceChildren(h("div", { class: "cmt-login-note" },
      icon("chat_bubble", "sm"),
      h("span", {}, t("loginToComment")),
      h("button", { type: "button", class: "btn primary sm-btn", onclick: () => openAuthModal(t("loginToComment")) }, icon("login", "sm"), t("login"))));
    return;
  }
  const ta = h("textarea", { class: "in cmt-ta", rows: "3", maxlength: String(MAX_COMMENT), placeholder: t("writeComment") });
  const cnt = h("span", { class: "char-cnt", dir: "ltr" }, "0 / " + MAX_COMMENT);
  ta.addEventListener("input", () => cnt.textContent = ta.value.length + " / " + MAX_COMMENT);
  const sendBtn = h("button", { type: "submit", class: "btn primary sm-btn" }, icon("send", "sm flip"), t("send"));
  const form = h("form", { class: "cmt-form", onsubmit: async e => {
    e.preventDefault();
    sendBtn.disabled = true;
    const ok = await postComment(activeAppId, ta.value, null);
    sendBtn.disabled = false;
    if (ok) { ta.value = ""; cnt.textContent = "0 / " + MAX_COMMENT; }
  } },
    h("div", { class: "cmt-form-row" }, avatar(getMyPhoto(), getMyName(), "sm"), ta),
    h("div", { class: "cmt-form-foot" }, cnt, sendBtn));
  box.replaceChildren(form);
}

function subscribeAppDetail(appId) {
  clearDetailSubs();
  activeAppId = appId;

  // التعليقات (مرئية للجميع حتى الزوار)
  detailUnsubs.push(F.onSnapshot(
    F.collection(db, "apps", appId, "comments"),
    snap => {
      activeComments = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      for (const c of activeComments) { if (c.uid) subscribeUserProfile(c.uid); }
      refreshCommentsList();
    },
    e => console.error("comments listener", e)));

  // تقييم المستخدم الحالي (لو مسجل)
  if (currentUser) {
    detailUnsubs.push(F.onSnapshot(
      F.doc(db, "apps", appId, "ratings", currentUser.uid),
      snap => { activeMyRating = snap.exists() ? (Number(snap.data().value) || 0) : 0; refreshRatingBox(); },
      () => {}));
  }
}

// ==================== Share / Zoom / Detail ====================
async function share(a) {
  const url = location.href;
  if (navigator.share) { try { await navigator.share({ title: loc(a, "name"), url }); return; } catch (e) { if (e.name === "AbortError") return; } }
  try { await navigator.clipboard.writeText(url); toast(t("copied")); } catch { prompt(t("copy"), url); }
}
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
  if (!a) { clearDetailSubs(); return view.replaceChildren(h("div", { class: "empty" }, h("p", {}, t("missing")), back)); }

  const key = "app:" + id + ":" + lang;
  if (activeViewKey === key && activeAppId === id && $("ratingBox")) {
    refreshRatingBox();
    return;
  }
  activeViewKey = key;

  const shots = (a.images || []).filter(safeUrl), features = list(a, "features");
  const windowsOnly = /\.(exe|msi)($|\?)/i.test(a.downloadUrl || "") && !/Windows/i.test(navigator.userAgent);
  const headBadge = Object.assign(ratingBadge(a), { id: "detailRatingBadge" });

  view.replaceChildren(h("article", { class: "detail" },
    h("div", {}, back),
    h("div", { class: "head" }, appIcon(a, "lg"),
      h("div", {},
        h("h1", {}, loc(a, "name")),
        h("div", { class: "meta" },
          chip(a),
          headBadge,
          a.size && h("span", {}, icon("storage", "sm"), h("bdi", {}, a.size)),
          a.version && h("span", {}, icon("new_releases", "sm"), h("bdi", {}, a.version)),
          loc(a, "category") && h("span", {}, loc(a, "category"))))),
    dlButton(a),
    windowsOnly && h("div", { class: "note" }, icon("info"), h("span", {}, t("win"))),
    h("div", { class: "row" }, h("button", { class: "btn", onclick: () => share(a) }, icon("share"), t("share"))),
    shots.length > 0 && h("div", { class: "gallery" }, shots.map(s => h("button", { type: "button", onclick: () => zoom(s) }, h("img", { src: s, alt: t("shot"), loading: "lazy" })))),
    h("section", {}, h("h2", {}, t("about")), h("p", { class: "pre" }, loc(a, "desc") || loc(a, "short"))),
    features.length > 0 && h("section", {}, h("h2", {}, t("features")), h("ul", { class: "features" }, features.map(f => h("li", {}, icon("check_circle"), h("span", {}, f))))),
    h("section", { class: "panel rating-panel" },
      h("h2", {}, icon("star", "fill star-on"), t("ratingsTitle")),
      h("div", { id: "ratingBox", class: "rating-box" }, ...buildRatingContent(a))),
    h("section", { class: "panel comments-panel" },
      h("h2", {}, icon("chat_bubble"), t("commentsTitle"), " ", h("span", { id: "commentsCount", class: "muted-cnt" })),
      h("div", { id: "commentFormBox" }),
      h("div", { id: "commentsList" }, h("p", { class: "empty cmt-empty" }, t("loading"))))));

  subscribeAppDetail(id);
  renderCommentForm();
}

// ==================== Router & Chrome ====================
let lastHash = "";
function render() {
  const m = location.hash.match(/^#\/app\/(.+)$/);
  const isProfile = location.hash === "#/profile";
  if (m) {
    detail(decodeURIComponent(m[1]));
  } else if (isProfile) {
    clearDetailSubs();
    activeViewKey = "profile:" + lang;
    profileView();
  } else {
    clearDetailSubs();
    activeViewKey = "home:" + lang;
    home();
  }
  $("navHome").classList.toggle("active", !m && !isProfile && location.hash !== "#apps");
  $("navApps").classList.toggle("active", location.hash === "#apps");
  const curApp = m && apps?.find(a => a.id === decodeURIComponent(m[1]));
  document.title = curApp ? loc(curApp, "name") + " — Forge" : isProfile ? t("profileTitle") + " — Forge" : "Forge";
  if (location.hash !== lastHash) {
    lastHash = location.hash;
    location.hash === "#apps" ? $("apps")?.scrollIntoView() : scrollTo(0, 0);
  }
}

function chrome() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  auth.languageCode = lang;
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = t(e.dataset.t));
  $("q").placeholder = t("search"); $("q").setAttribute("aria-label", t("search"));
  $("langTxt").textContent = t("other");
  const ext = (url, ic, label) => safeUrl(url) && h("a", { href: url, target: "_blank", rel: "noopener" }, icon(ic), label);
  $("links").replaceChildren(...[ext(window.GITHUB_URL, "code", "GitHub"), ext(window.TIKTOK_URL, "play_circle", t("tiktok"))].filter(Boolean));
  renderAuthArea();
}

$("lang").onclick = () => {
  lang = lang === "ar" ? "en" : "ar";
  try { localStorage.setItem("forge-lang", lang); } catch {}
  activeViewKey = "";
  chrome();
  render();
};
$("q").oninput = e => {
  q = e.target.value;
  if (location.hash.startsWith("#/app/") || location.hash === "#/profile") location.hash = "#/";
  else { $("hero")?.replaceChildren(...[hero()].filter(Boolean)); results(); }
};
addEventListener("hashchange", render);
chrome(); render();

// ==================== Firebase Listeners ====================
A.onAuthStateChanged(auth, async u => {
  authReady = true;
  currentUser = u;
  myProfileUnsub?.(); myProfileUnsub = null;
  uploadKeyUnsub?.(); uploadKeyUnsub = null;
  myProfile = null;
  sharedImgbbKey = "";

  if (u) {
    ensureUserProfile(u);
    myProfileUnsub = F.onSnapshot(F.doc(db, "users", u.uid), s => {
      myProfile = s.exists() ? s.data() : null;
      if (myProfile) userProfiles.set(u.uid, myProfile);
      renderAuthArea();
      if (activeAppId) { renderCommentForm(); refreshCommentsList(); }
    }, () => {});
    uploadKeyUnsub = F.onSnapshot(F.doc(db, "settings", "upload"), s => {
      sharedImgbbKey = (s.data()?.imgbbKey || "").trim();
    }, () => {});
  }

  renderAuthArea();
  if (location.hash === "#/profile") profileView();
  if (activeAppId) {
    subscribeAppDetail(activeAppId);
    renderCommentForm();
    refreshCommentsList();
  }
});

// الاستعلام بيطلب البرامج الظاهرة بس، وقواعد الحماية بتمنع قراءة المخفي
onSnapshotApps();
function onSnapshotApps() {
  F.onSnapshot(F.query(F.collection(db, "apps"), F.where("hidden", "==", false)),
    s => { failed = false; apps = s.docs.map(d => ({ id: d.id, ...d.data() })).sort(byOrder); render(); },
    e => { console.error(e); failed = true; render(); });
  F.onSnapshot(F.doc(db, "settings", "store"),
    s => { featuredId = s.data()?.featuredId || ""; if (apps && !location.hash.startsWith("#/app/") && location.hash !== "#/profile") render(); },
    e => console.error(e));
}
