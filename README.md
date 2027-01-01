<div dir="rtl">

# مَدار — صفحة الأعمال: كل منتج حي في مكان واحد

**النسخة المباشرة:** https://dr-alaa-portfolio.pages.dev

صفحة أعمال استوديو مَدار: كل منتج حي بصورة من الموبايل وسطر واحد ولينك بيفتحه، والعدد بيتقرأ من قايمة المنتجات نفسها فمش بيغلط.

## إيه اللي جواه

- كل المنتجات من مصفوفة واحدة في `site.config.js`، والعدد محسوب من المصفوفة.
- صورة موبايل لكل منتج، وسطر واحد، ولينك بيفتح المنتج نفسه.
- قسم «اللي بنعمله» وطريقة الشغل والباقات، وكل سعر مكتوب قبل ما تبدأ.
- نسخة عربي ونسخة إنجليزي بتبديل، وطلب على واتساب برسالة جاهزة.
- تهيئة كاملة: عنوان ووصف لكل صفحة، وOpen Graph، وخريطة موقع.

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

![صفحة أعمال مَدار على الموبايل](preview.png)

</div>

---

## English

# Madar — the work page: ten live products in one place

**Live:** https://dr-alaa-portfolio.pages.dev

The Madar studio work page: every live product with a phone screenshot, one line and a link that opens it, with the count read from the product array itself so it cannot be wrong.

### What is in it

- Ten live products, all from one array in `site.config.js`, with the count derived from it.
- A phone screenshot per product, one line, and a link that opens the product itself.
- A "what we do" section, how we work, and the packages with every price written down before you start.
- Arabic and English versions with a switch, and a ready WhatsApp order message.
- Full setup: a title and description per page, Open Graph, and a sitemap.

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

![The Madar work page on a phone](preview.png)

---

Pages: صفحتان (عربي + إنجليزي) · Arabic first with an English toggle · Built by [Alaa Ali](https://dr-alaa-ali.pages.dev)

## What it does not do

This is a demo with sample data. There is no database, no login and no payments; the data resets when you reload.
