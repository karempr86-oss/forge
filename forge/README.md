# Forge — دليل التشغيل

اعمل الخطوات بالترتيب، ويفضل من كمبيوتر.

## 0) فك الضغط وغيّر الإيميل
افتح الملفين دول بأي محرر نصوص (Notepad مثلاً)، وغيّر `YOUR_EMAIL@gmail.com` لإيميلك **في الاتنين** وبنفس الحروف (حروف صغيرة):
- `admin.html` (في أول الملف)
- `firestore.rules`

لو عندك لينك تيك توك: افتح `index.html` وحطه في `window.TIKTOK_URL = "";` بين علامتي التنصيص.

## 1) Firebase Console
ادخل https://console.firebase.google.com واختار مشروع **chatka-c1bc6**.

> مهم: المشروع ده شكله مستخدم في تطبيق تاني (chatka). قبل ما تلمس القواعد، شوف الموجود واحفظ نسخة منه.

1. **Authentication** ← Get started (لو أول مرة) ← **Sign-in method**:
   - فعّل **Google** واختار إيميل الدعم ← Save.
   - فعّل **Email/Password** ← Save.
   - **Phone** اختياري (بص تحت).
2. **Firestore Database** ← Create database (لو مش موجودة) ← Production mode ← اختار مكان قريب (أوروبا مثلاً).
3. **Firestore ← Rules**:
   - لو القواعد الموجودة فاضية أو الافتراضية: امسحها والصق محتوى `firestore.rules` كله ← **Publish**.
   - لو فيها قواعد لتطبيق chatka: متمسحهاش. ضيف من ملفي الجزء اللي من `function isAdmin()` لحد آخر `match /settings/store` جوه القواعد الموجودة.
   - **لو فيه سطر زي `match /{document=**}` بيسمح بالقراءة أو الكتابة** فهو هيلغي الحماية كلها، وأي حد ممكن يعدّل متجرك. ابعتلي القواعد وأنا أظبطها.
4. **Authentication ← Settings ← Authorized domains** ← Add domain ← `اسمك.github.io` (من غير https ومن غير اسم المشروع). مثلاً `karempr86-oss.github.io`.

### دخول الموبايل (اختياري)
رسائل SMS محتاجة خطة **Blaze** المدفوعة وربط فيزا. لو مش عايز تدفع، سيبه مقفول واستخدم جوجل.
لو هتفعّله:
- فعّل Phone، ومن Authentication ← Settings ← SMS region policy اسمح بمصر بس.
- حط رقمك بالشكل `+201012345678` في `window.ADMIN_PHONE` في `admin.html`، وبدل `PHONE_NOT_SET` في `firestore.rules`، وانشر القواعد تاني.

## 2) رفع الموقع على GitHub Pages
1. في GitHub: **New repository** ← الاسم `forge` ← **Public** ← Create.
2. دوس **uploading an existing file**، واسحب **محتويات** فولدر forge (مش الفولدر نفسه): `index.html` و`admin.html` وفولدر `assets` والباقي ← **Commit changes**.
3. **Settings ← Pages** ← Source: **Deploy from a branch** ← Branch: `main` و `/ (root)` ← Save.
4. استنى دقيقة أو اتنين. موقعك:
   - المتجر: `https://اسمك.github.io/forge/`
   - اللوحة: `https://اسمك.github.io/forge/admin.html`

متفتحش الملفات بالدبل كليك من الجهاز، لأنها مش هتشتغل كده.

## 3) أول دخول (إنت الأدمن الوحيد)
1. افتح `admin.html` ودوس **الدخول بجوجل** بنفس الإيميل اللي كتبته.
2. أي حساب تاني هيشوف رسالة رفض ويخرج. وحتى لو حد عدّل الصفحة عنده، قواعد Firestore هترفض أي تعديل منه.
3. لو عايز كلمة سر كمان: قبل أول دخول بجوجل، من Authentication ← Users ← Add user ضيف إيميلك وكلمة سر. ادخل بيهم من اللوحة، هتوصلك رسالة تأكيد، اضغط اللينك وادخل تاني.

## 4) إضافة CleanForge والأيقونة
1. في اللوحة دوس **إضافة CleanForge (أول برنامج)**.
2. تحت في **الإعدادات** الصق مفتاح ImgBB ← **حفظ المفتاح**.
3. دوس علامة التعديل جنب CleanForge ← ارفع أيقونته وصوره ← **حفظ**.

مفتاح ImgBB بيتحفظ في متصفحك بس. لو دخلت من جهاز تاني هتلصقه تاني.

## 5) اتأكد إن كل حاجة تمام
- افتح المتجر من الموبايل: CleanForge ظاهر في البانر.
- اخفي البرنامج من اللوحة: المفروض يختفي من المتجر فوراً، وبعدين أظهره.
- جرب تدخل اللوحة بحساب جوجل تاني: المفروض يترفض.
- جرب زرار التحميل على كمبيوتر ويندوز.
