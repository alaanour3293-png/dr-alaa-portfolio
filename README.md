<div dir="rtl">

# صفحة الأعمال — صفحة بتعرض النماذج الجاهزة كلها في مكان واحد

**النموذج المباشر:** https://dr-alaa-portfolio.pages.dev

صفحة الأعمال: كل نموذج بصورة من الموبايل وسطر واحد ولينك مباشر، والعدد بيتقرأ من قايمة النماذج نفسها فمش بيغلط.

## إيه اللي جواه

- كل النماذج من مصفوفة واحدة في `site.config.js`، والعدد محسوب منها.
- صورة موبايل لكل نموذج، وسطر واحد، ولينك بيفتح النموذج.
- نسخة عربي ونسخة إنجليزي، مع واتساب جاهز للطلب.
- تهيئة كاملة: عنوان ووصف وOpen Graph وخريطة موقع.

## فكرة الملف الواحد

كل النصوص والأسعار والصور والألوان ورقم الواتساب في ملف واحد: `site.config.js`.
الهيدر والفوتر وعنوان الصفحة وOpen Graph وخريطة الموقع في `engine/common.mjs`، و`build.mjs` بيولّد الصفحات من الإعداد.
يعني نسخة باسم عميل تاني = تعديل ملف واحد وإعادة بناء.

## التشغيل

```bash
node build.mjs
```

بيطلع الموقع كامل في مجلد `dist/` من غير أي مكتبات خارجية — Node بس.

النشر على Cloudflare Pages:

```bash
npx wrangler pages deploy dist --project-name dr-alaa-portfolio
```

## صورة

![صفحة الأعمال على الموبايل](preview.png)

</div>

---

## English

# Portfolio hub — One page showing every ready demo in one place

**Live demo:** https://dr-alaa-portfolio.pages.dev

The work page: every demo with a phone screenshot, one line and a direct link, with the count read from the product list itself so it cannot be wrong.

### What is in it

- Every demo comes from one array in `site.config.js`, and the count is derived from it.
- A phone screenshot per demo, one line, and a link that opens it.
- Arabic and English versions, with a ready WhatsApp order button.
- Full setup: title, description, Open Graph and a sitemap.

### The one-config-file idea

All copy, prices, photos, colours and the WhatsApp number live in one file: `site.config.js`.
The header, footer, page head, Open Graph and sitemap live in `engine/common.mjs`, and `build.mjs` generates the pages from the config.
A version under a different client's name means editing one file and rebuilding.

### Run it

```bash
node build.mjs
```

This writes the whole site into `dist/` with no dependencies beyond Node.

Deploy to Cloudflare Pages:

```bash
npx wrangler pages deploy dist --project-name dr-alaa-portfolio
```

### Preview

![Portfolio hub on a phone](preview.png)

---

Pages: صفحتان (عربي + إنجليزي) · Arabic first with an English toggle · Built by [Alaa Ali](https://dr-alaa-ali.pages.dev)
