<div align="center">

# Abdelrahman Khamis

**Software engineer** · accounting and ERP platforms, inventory and sales systems, and financial reporting

[Live site](https://burnmywallet.github.io/) · [GitHub](https://github.com/burnmywallet) · [Email](mailto:ujarangel@gmail.com) · [WhatsApp](https://wa.me/201286187173)

![React](https://img.shields.io/badge/React-18-149ECA?style=flat-square&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?style=flat-square&logo=framer&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub_Pages-24292F?style=flat-square&logo=github&logoColor=white)

<img src="docs/preview.jpg" alt="Portfolio site preview" width="100%" />

</div>

---

## نبذة

موقع شخصي ثابت (static) لعبد الرحمن خميس. عربي وإنجليزي بواجهة واحدة، أربعة ثيمات، واتجاه RTL/LTR كامل. مبني بـ React وVite وTailwind، والحركة بـ Framer Motion، ومنشور على GitHub Pages.

## الصفحات

- `/` **الرئيسية** — الهيرو، والمنصة الحالية، وقائمة الأنظمة بروابط صفحاتها.
- `/work/` **المشاريع** — فلتر حسب المنصة، وبطاقة لكل نظام فيها هدفه وأرقامه.
- `/work/daftar-cloud/` **دفتر كلاود** — منصة محاسبة وERP سحابية متعددة الشركات، قيد التطوير: الهدف، والإسهام، والمميزات، وأرقام من الكود.
- `/work/logistox/` · `/work/stock-movement/` · `/work/dar-analytics/` — صفحة لكل نظام مُسلَّم.
- `/stack/` **التقنيات والأرقام** — المهارات، وأرقام مقاسة على الكود.
- `/about/` **نبذة** — طريقة العمل، والتخصصات، والأنظمة بترتيب بنائها.
- `/contact/` **تواصل** — واتساب، وبريد إلكتروني، ونموذج يفتح برنامج البريد.

كل مسار يُكتب كملف `index.html` مستقل، فالدخول المباشر للرابط والريفريش يعملان على GitHub Pages بلا سيرفر. و`404.html` يرجع الزائر لصفحة داخل الموقع، و`sitemap.xml` فيه كل اللينكات.

## البناء والنشر

- كل نصوص الموقع في `site/content.ar.json` و`site/content.en.json`، وكل جملة عربية جانبها نسخة إنجليزية بنفس المعنى.
- `node site/build.mjs` يحقن النصوص في حزمة التطبيق، ويكتب حزمة جديدة باسم مشتق من محتواها، ويعيد توليد صفحة كل مسار و`404.html` و`sitemap.xml` من نفس البيانات.
- صفحة المشروع تقرأ قدرات المنصة من `groups` (المبني) و`nextGroups` (قيد التنفيذ والتوجه) في عنصر المشروع، وتُعرض بطاقاتٍ مجمّعة بدل قائمة واحدة.
- التطبيق نفسه يُنشر كحزمة مبنية في `assets/`؛ ما يُحرَّر في هذا الريبو هو النصوص وتوليد الصفحات.
- النشر من الفرع `main` على GitHub Pages مباشرة، بلا سيرفر ولا قاعدة بيانات.

```bash
node site/build.mjs   # ثم commit وpush، وGitHub Pages ينشر من main
```

## هيكل المشروع

```text
.
├── site
│   ├── content.ar.json    # كل نصوص الموقع بالعربي
│   ├── content.en.json    # نفس النصوص بالإنجليزي
│   └── build.mjs          # الحقن وتوليد الصفحات والخريطة
├── assets                 # حزمة التطبيق، الأنماط، الصور، وأيقونة الموقع
├── index.html             # صفحة الجذر
├── work/ stack/ about/ contact/
├── 404.html
├── sitemap.xml
└── docs/preview.jpg       # صورة المعاينة اللي فوق
```

## المحتوى والأرقام

- لا أرقام ولا إنجازات غير موثقة. كل رقم مأخوذ من الكود: 194 نقطة API و31 جدولًا و25 تقريرًا في Logistox، و34 صفحة إدارة و8 نقاط API و9 جداول في Dar Analytics، و67 جدولًا و23 وحدة API و129 اختبار باك-إند في دفتر كلاود (ديسمبر 2026).
- دفتر كلاود قيد التطوير، والصفحة تقول ذلك صراحةً ولا تدّعي أنه منشور.
- الثيمات: `midnight` و`obsidian` و`light` و`warm`. الاختيار يتخزن في المتصفح، وأول زيارة تتبع إعداد النظام.

## التواصل

- واتساب: [+20 128 618 7173](https://wa.me/201286187173)
- إيميل: [ujarangel@gmail.com](mailto:ujarangel@gmail.com)
- جيت هب: [github.com/burnmywallet](https://github.com/burnmywallet)

---

## About

A static personal site for Abdelrahman Khamis. One interface in Arabic and English, four themes, full RTL/LTR support. Built with React, Vite and Tailwind, animated with Framer Motion, deployed on GitHub Pages.

## Pages

- `/` **Home** — hero, the current flagship, and the systems as links to their pages.
- `/work/` **Work** — a platform filter and one card per system with its objective and figures.
- `/work/daftar-cloud/` **Daftar Cloud** — a multi-tenant cloud accounting and ERP platform in active development: objective, contribution, features and figures from the code.
- `/work/logistox/` · `/work/stock-movement/` · `/work/dar-analytics/` — one page per delivered system.
- `/stack/` **Stack and numbers** — skills and the figures measured on the code.
- `/about/` **About** — how I work, the specialties, and the systems in the order I built them.
- `/contact/` **Contact** — WhatsApp, email, and a form that opens your mail app.

Every route is written as its own `index.html`, so a direct visit or a refresh works on GitHub Pages with no server. `404.html` sends visitors back into the site, and `sitemap.xml` lists every URL.

## Build and deploy

- All copy lives in `site/content.ar.json` and `site/content.en.json`; every Arabic line has an English twin with the same meaning.
- `node site/build.mjs` injects the copy into the app bundle, writes a new content-hashed bundle, and regenerates every page shell, `404.html` and `sitemap.xml` from the same data.
- A project page reads its capability groups from `groups` (built) and `nextGroups` (in progress and planned) on the project item, and renders them as grouped cards instead of one long list.
- The app itself ships as a built bundle in `assets/`; what this repository edits is the copy and the page generation.
- Deployment is from `main` on GitHub Pages: no server, no database.

```bash
node site/build.mjs   # then commit and push; GitHub Pages publishes from main
```

## Project structure

```text
.
├── site
│   ├── content.ar.json    # every string, Arabic
│   ├── content.en.json    # the same strings, English
│   └── build.mjs          # copy injection and page generation
├── assets                 # app bundle, styles, images, favicon
├── index.html             # root page
├── work/ stack/ about/ contact/
├── 404.html
├── sitemap.xml
└── docs/preview.jpg       # the preview image above
```

## Content and numbers

- No undocumented figures. Every number is measured on the code: 194 API endpoints, 31 tables and 25 reports in Logistox; 34 admin pages, 8 API endpoints and 9 tables in Dar Analytics; 67 tables, 23 API modules and 129 backend tests in Daftar Cloud (December 2026).
- Daftar Cloud is in active development, and its page says so instead of implying it ships today.
- Themes: `midnight`, `obsidian`, `light` and `warm`. The choice is stored in the browser, and a first visit follows the system setting.

## Contact

- WhatsApp: [+20 128 618 7173](https://wa.me/201286187173)
- Email: [ujarangel@gmail.com](mailto:ujarangel@gmail.com)
- GitHub: [github.com/burnmywallet](https://github.com/burnmywallet)
