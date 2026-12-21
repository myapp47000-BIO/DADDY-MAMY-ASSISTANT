# رفيق المسنّ — الموسوعة الطبية التفاعلية لصحة المسنين

تطبيق ويب تقدّمي (PWA) ثنائي اللغة (العربية RTL / الفرنسية LTR) يعمل **دون اتصال بالإنترنت**، يجمع الأمراض والمتلازمات الشائعة عند المسنين من الجنسين (46 حالة في 9 أقسام) مع:

- الأسباب، الأعراض، وسائل الكشف، المؤشرات البيولوجية
- العلاج بالطب الحديث والطب التقليدي والتكميلي، والوقاية والتوصيات الخاصة
- **محاكاة ثلاثية الأبعاد** لكل مرض داخل جسم إنسان تفاعلي (Three.js)
- بحث فوري، مفضلة، فلترة حسب القسم والجنس، وتحكّم بحجم الخط
- قائمة جانبية وشريط تنقّل، وتنزيل التطبيق بصيغة **APK** لأجهزة أندرويد

## الروابط

- الموقع (GitHub Pages): https://myapp47000-bio.github.io/DADDY-MAMY-ASSISTANT/
- ملف APK للأندرويد: [`download/rafiq-almusin.apk`](download/rafiq-almusin.apk) (أندرويد 7.0+، موقّع، 540 كيلوبايت، يعمل دون اتصال)

## التشغيل المحلي

```bash
python -m http.server 8123 --bind 127.0.0.1
# ثم افتح: http://127.0.0.1:8123/index.html
```

> لا تعمل خدمة العمل دون اتصال (Service Worker) عبر `file://`، بل عبر `http://localhost` أو `https` فقط.

## بنية المشروع

```
index.html              الصفحة الرئيسية (واجهات: الرئيسية، المحاكاة، تفاصيل المرض، نافذة التثبيت)
sw.js                   Service Worker — تخزين مؤقت كامل للعمل دون اتصال (VERSION في أعلاه يجب رفعه عند أي تعديل)
manifest.webmanifest    ملف تعريف PWA (الأيقونات، الاختصارات، الألوان)
css/styles.css          كل التنسيقات (RTL/LTR، الجوال، الوضع الليلي، الطباعة)
js/app.js               التوجيه (hash routing)، البحث والفلترة، المفضلة، القائمة، اللغة، التثبيت
js/i18n.js              نصوص الواجهة بالعربية والفرنسية
js/icons.js             أيقونات SVG
js/sim-data.js          إعدادات المحاكاة لكل مرض (الأعضاء، المؤشرات الحيوية)
js/sim.js               محرك المحاكاة 3D (ES module — window.RafiqSim)
js/vendor/three.module.min.js   Three.js r160 (مضمّن)
js/data/*.js            بيانات الأمراض بالعربية (10 أقسام)
js/data/fr/*.fr.js      الترجمات الفرنسية (نفس المعرّفات)
icons/                  أيقونات التطبيق 192/512 + maskable
download/               ملف APK الموقّع
android/                مصادر تطبيق أندرويد (WebView wrapper) — AndroidManifest, MainActivity, res
scripts/build_apk.py    سكربت بناء وتوقيع APK بدون Gradle
scripts/gen_icons.py    توليد أيقونات التطبيق
```

## بناء ملف APK

يتطلب JDK 17 وAndroid cmdline-tools مع `platforms;android-34` و`build-tools;34.0.0` في مجلد خارج المشروع (`RAFIQ_APK_TOOLS` أو `%TEMP%/rafiq-apk-tools`).

```bash
python scripts/build_apk.py
```

- يُنتج `download/rafiq-almusin.apk` موقّعاً (APK Signature Scheme v2/v3).
- مفتاح التوقيع يُنشأ تلقائياً في `android/keystore/` عند أول بناء (مع كلمة السر في `password.txt`) ولا يُرفع إلى المستودع؛ حدّث `VERSION_CODE`/`VERSION_NAME` في `android/AndroidManifest.xml` عند كل إصدار جديد.
- تُدمج ملفات الويب تلقائياً داخل `assets/www` في الـ APK، وتُحوَّل وحدة المحاكاة `sim.js` إلى سكريبت تقليدي (`sim.bundle.js`) لأن WebView يمنع ES modules عبر `file://`.
- بعد أي تعديل على ملفات الويب أعد بناء الـ APK وارفع `VERSION` في `sw.js`.

## التحديث والنشر

GitHub Pages ينشر تلقائياً من الفرع `main`. بعد أي تعديل على ملفات الويب:

1. ارفع رقم `VERSION` في `sw.js` (وإلا استمر العملاء المثبّتون على النسخة المخزّنة مؤقتاً).
2. أعد بناء الـ APK إن لزم الأمر.
3. `git add -A && git commit -m "..." && git push`

## تنبيه طبي

المحتوى تعليمي وتوعوي موجّه للطبيب المختص والمستخدم، ولا يُغني عن التشخيص والاستشارة الطبية المباشرة. القيم المعروضة في المحاكاة تقديرية لأغراض توضيحية.
