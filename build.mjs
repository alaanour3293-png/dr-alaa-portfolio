import fs from 'node:fs';
import cfg from './site.config.js';
import { esc, t, waLink, write, copyAssets, themeCSS, favicon, page, sitemap, robots, headersFile } from './engine/common.mjs';

const DIST = 'dist';
const P = (lang, path) => (lang === 'ar' ? path : `/en${path}`);
const wa = (lang) => waLink(cfg, t(cfg.waMessages.header, lang));
const arDigits = (v) => String(v).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[Number(d)]);
const count = (lang) => (lang === 'ar' ? arDigits(cfg.products.length) : String(cfg.products.length));

const U = {
  work: { ar: 'النماذج', en: 'Work' },
  open: { ar: 'افتح النموذج', en: 'Open the demo' },
  whatTitle: { ar: 'اللي بياخده العميل', en: 'What you get' },
  whatSub: { ar: 'نفس الحاجات دي في كل نموذج فوق، مش وعود.', en: 'The same things in every demo above, not promises.' },
  howTitle: { ar: 'طريقة الشغل', en: 'How it works' },
  deliver: { ar: 'نسخة باسمك في ٢٤ ساعة', en: 'A version under your name in 24 hours' },
  deliverLine: {
    ar: 'تبعتلي الاسم والشعار والصور والأسعار، وأرجعلك نفس الموقع بشغلك، على دومينك، في ٢٤ ساعة.',
    en: 'Send me the name, logo, photos and prices, and you get the same site with your content, on your domain, in 24 hours.',
  },
  talk: { ar: 'اتكلم معايا', en: 'Talk to me' },
};
const WHAT = (lang) => [
  { h: { ar: 'صفحة لكل حاجة', en: 'A page for everything' }, p: { ar: 'صفحة لكل خدمة أو منتج أو وحدة، مش صفحة واحدة طويلة.', en: 'One page per service, product or listing, not one long page.' } },
  { h: { ar: 'عربي وإنجليزي', en: 'Arabic and English' }, p: { ar: 'مفتاح لغة حقيقي: عربي من اليمين وإنجليزي من الشمال، ونسختين بمفردهم في جوجل.', en: 'A real language switch: Arabic right-to-left, English left-to-right, and two versions indexed by Google.' } },
  { h: { ar: 'ظهور في جوجل', en: 'Search ready' }, p: { ar: 'عنوان ووصف لكل صفحة، بيانات المشاركة على واتساب وفيسبوك، وخريطة موقع.', en: 'A title and description per page, share previews for WhatsApp and Facebook, and a sitemap.' } },
  { h: { ar: 'طلب على واتساب', en: 'WhatsApp ordering' }, p: { ar: 'كل زرار واتساب بيفتح برسالة مكتوبة فيها الطلب أو الوحدة، والعميل بيبعت.', en: 'Every WhatsApp button opens with the order or listing already written, and the customer just sends.' } },
  { h: { ar: 'تعديل من ملف واحد', en: 'One file to edit' }, p: { ar: 'الاسم والألوان والأسعار والصور كلهم في ملف إعداد واحد، من غير مبرمج.', en: 'Name, colours, prices and photos all live in one config file, with no developer needed.' } },
  { h: { ar: 'دومينك واستضافتك', en: 'Your domain, your hosting' }, p: { ar: 'الموقع بينزل على استضافة باسمك، والكود بيتسلم بعد مراجعة كاملة.', en: 'The site runs on hosting in your name, and the code is handed over after a full review.' } },
].map((x) => `<article class="what-item"><h3>${esc(t(x.h, lang))}</h3><p>${esc(t(x.p, lang))}</p></article>`).join('');

function card(p, lang) {
  return `<article class="pcard">
  <a class="pcard-shot" href="${p.url}" target="_blank" rel="noopener" aria-label="${esc(t(p.title, lang))}">
    <div class="shot-frame"><img src="/assets/shots/${p.shot}" alt="${esc(t(p.title, lang))}" loading="lazy" width="780" height="1488"></div>
  </a>
  <div class="pcard-body">
    <span class="pcard-tag">${esc(t(p.tag, lang))}</span>
    <h3>${esc(t(p.title, lang))}</h3>
    <p class="pcard-line">${esc(t(p.line, lang))}</p>
    <p class="pcard-meta">${esc(t(p.meta, lang))}</p>
    <div class="pcard-foot">
      <a class="btn btn-primary btn-sm" href="${p.url}" target="_blank" rel="noopener">${esc(t(U.open, lang))}</a>
      <span class="card-text" dir="ltr">${esc(p.url.replace('https://', ''))}</span>
    </div>
  </div>
</article>`;
}
function homeBody(lang) {
  const cards = cfg.products.map((p) => card(p, lang)).join('');
  const steps = [
    { h: { ar: '١. تبعت البيانات', en: '1. Send your details' }, p: { ar: 'الاسم والشعار والصورة والأسعار والمواعيد والرقم.', en: 'Name, logo, photos, prices, hours and your number.' } },
    { h: { ar: '٢. أبني النسخة', en: '2. I build the version' }, p: { ar: 'بختار النموذج المناسب وأحطه ببياناتك، عربي وإنجليزي.', en: 'I take the closest demo and put your content in it, Arabic and English.' } },
    { h: { ar: '٣. تسليم ومراجعة', en: '3. Handover and review' }, p: { ar: 'الموقع على دومينك، ومراجعة كاملة للكود والصفحات قبل التسليم.', en: 'The site goes on your domain, with a full review of the code and pages before handover.' } },
  ].map((s) => `<div class="step"><h3>${esc(t(s.h, lang))}</h3><p>${esc(t(s.p, lang))}</p></div>`).join('');
  return `<section class="hero hero--hub">
  <div class="container hero-inner">
    <div>
      <span class="kicker">${esc(t({ ar: 'نماذج جاهزة · مش قوالب', en: 'Ready products, not templates' }, lang))}</span>
      <h1>${esc(t({ ar: 'مواقع كاملة جاهزة باسمك في ٢٤ ساعة', en: 'Complete websites, ready under your name in 24 hours' }, lang))}</h1>
      <p class="lead">${esc(t({ ar: 'كل حاجة تحت دي شغل حقيقي: افتحها من موبايلك وجرّبها. عربي وإنجليزي، طلب على واتساب، وتهيئة لمحركات البحث. اللي بتشوفه هو اللي بتستلمه.', en: 'Everything below is real work: open it on your phone and try it. Arabic and English, WhatsApp ordering, and search setup. What you see is what you get.' }, lang))}</p>
      <div class="hero-actions">
        <a class="btn btn-primary btn-lg" href="#work">${esc(t({ ar: 'شوف النماذج', en: 'See the work' }, lang))}</a>
        <a class="btn btn-wa btn-lg" href="${wa(lang)}" target="_blank" rel="noopener">${esc(t(cfg.ctaWhatsApp, lang))}</a>
      </div>
      <ul class="proof">
        <li><b>${count(lang)}</b> ${esc(t({ ar: 'نماذج جاهزة', en: 'ready demos' }, lang))}</li>
        <li>${esc(t({ ar: 'عربي + إنجليزي', en: 'Arabic + English' }, lang))}</li>
        <li>${esc(t({ ar: 'SEO و OG وخريطة موقع', en: 'SEO, OG and sitemap' }, lang))}</li>
        <li>${esc(t({ ar: 'طلب على واتساب', en: 'WhatsApp ordering' }, lang))}</li>
      </ul>
    </div>
  </div>
</section>
<section class="section" id="work">
  <div class="container">
    <div class="section-head"><div><h2>${esc(t(U.work, lang))}</h2><p>${esc(t({ ar: 'كل نموذج ليه نسخة عربي ونسخة إنجليزي، وكل صفحة فيها عنوان ووصف خاص بيها.', en: 'Every demo has an Arabic and an English version, and every page has its own title and description.' }, lang))}</p></div></div>
    <div class="work-grid">${cards}</div>
  </div>
</section>
<section class="section section--tint" id="what">
  <div class="container">
    <div class="section-head"><div><h2>${esc(t(U.whatTitle, lang))}</h2><p>${esc(t(U.whatSub, lang))}</p></div></div>
    <div class="what-grid">${WHAT(lang)}</div>
  </div>
</section>
<section class="section" id="how">
  <div class="container">
    <div class="section-head"><div><h2>${esc(t(U.howTitle, lang))}</h2></div></div>
    <div class="steps">${steps}</div>
    <div class="band" style="margin-top:34px">
      <div><h2>${esc(t(U.deliver, lang))}</h2><p>${esc(t(U.deliverLine, lang))}</p></div>
      <a class="btn btn-wa btn-lg" href="${wa(lang)}" target="_blank" rel="noopener">${esc(t(U.talk, lang))}</a>
    </div>
  </div>
</section>`;
}

const pages = [
  {
    key: 'home', pathAr: '/', pathEn: '/en/',
    title: {
      ar: 'د. علاء علي — مواقع ومنصات جاهزة في ٢٤ ساعة',
      en: 'Dr Alaa Ali — websites and platforms ready in 24 hours',
    },
    desc: {
      ar: 'نماذج جاهزة تشتغل فعلا: متجر، مطعم، عقارات، عيادة، ومنصة كورسات. عربي وإنجليزي، طلب على واتساب، وتهيئة لمحركات البحث. النسخة باسمك في ٢٤ ساعة.',
      en: 'Working demos: store, restaurant, real estate, clinic and course platform. Arabic and English, WhatsApp ordering and search setup. Your own version in 24 hours.',
    },
    body: homeBody,
  },
];

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });
copyAssets('assets', DIST);
write(DIST, 'assets/theme.css', themeCSS(cfg));
write(DIST, 'favicon.svg', favicon(cfg));
write(DIST, 'robots.txt', robots(cfg));
write(DIST, 'sitemap.xml', sitemap(cfg, pages));
write(DIST, '_headers', headersFile());
let n = 0;
for (const pg of pages) {
  for (const lang of ['ar', 'en']) {
    write(DIST, (lang === 'ar' ? pg.pathAr.slice(1) : pg.pathEn.slice(1)) + 'index.html', page(cfg, lang, pg, pg.body(lang)));
    n++;
  }
}
console.log('built ' + n + ' pages -> dist (' + cfg.domain + ')');
