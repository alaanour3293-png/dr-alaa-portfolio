import fs from 'node:fs';
import cfg from './site.config.js';
import { esc, t, waLink, write, copyAssets, themeCSS, favicon, page, sitemap, robots, headersFile } from './engine/common.mjs';

const DIST = 'dist';
const wa = (lang) => waLink(cfg, t(cfg.waMessages.header, lang));

const U = {
  work: { ar: 'أعمالنا', en: 'Work' },
  capabilities: { ar: 'اللي بنعمله', en: 'What we do' },
  process: { ar: 'طريقة الشغل', en: 'How we work' },
  packages: { ar: 'الباقات', en: 'Packages' },
  contact: { ar: 'تواصل', en: 'Contact' },
  open: { ar: 'افتح النموذج', en: 'Open the demo' },
  seeWork: { ar: 'شوف الأعمال', en: 'See the work' },
  allWork: { ar: 'كل الأعمال', en: 'All work' },
  founder: { ar: 'المؤسس', en: 'Founder' },
};

function heroBody(lang) {
  const panels = cfg.stats.map((s) => `<div class="hero-panel"><b>${esc(t(s.value, lang))}</b><span>${esc(t(s.label, lang))}</span></div>`).join('');
  return `<section class="hero">
  <div class="container hero-inner">
    <div>
      <span class="kicker">${esc(t(cfg.kicker, lang))}</span>
      <h1>${esc(t(cfg.headline.a, lang))} <em>${esc(t(cfg.headline.b, lang))}</em></h1>
      <p class="lead">${esc(t(cfg.intro, lang))}</p>
      <div class="hero-actions">
        <a class="btn btn-primary btn-lg" href="#work">${esc(t(U.seeWork, lang))}</a>
        <a class="btn btn-ghost btn-lg" href="${wa(lang)}" target="_blank" rel="noopener">${esc(t(cfg.ctaWhatsApp, lang))}</a>
      </div>
    </div>
    <div class="hero-side">${panels}</div>
  </div>
</section>`;
}

function workBody(lang) {
  const cards = cfg.demos.map((d) => `<article class="pcard reveal">
    <a class="pcard-shot" href="${d.url}" target="_blank" rel="noopener" aria-label="${esc(t(d.title, lang))}">
      <div class="shot-frame"><img src="/assets/shots/${d.shot}" alt="${esc(t(d.title, lang))}" loading="lazy" width="780" height="1488"></div>
    </a>
    <div class="pcard-body">
      <span class="pcard-tag">${esc(t(d.tag, lang))}</span>
      <h3>${esc(t(d.title, lang))}</h3>
      <p class="pcard-line">${esc(t(d.line, lang))}</p>
      <div class="pcard-foot"><a class="btn btn-ghost btn-sm" href="${d.url}" target="_blank" rel="noopener">${esc(t(U.open, lang))}</a></div>
    </div>
  </article>`).join('');
  return `<section class="section section--tint" id="work">
  <div class="container">
    <div class="section-head"><div><h2>${esc(t(U.work, lang))}</h2><p>${esc(t(cfg.workLead, lang))}</p></div><a class="btn btn-ghost btn-sm" href="${wa(lang)}" target="_blank" rel="noopener">${esc(t(cfg.ctaWhatsApp, lang))}</a></div>
    <div class="work-grid">${cards}</div>
  </div>
</section>`;
}

function aiBody(lang) {
  const cards = cfg.ai.map((a) => `<a class="ai-card reveal" href="${a.url}" target="_blank" rel="noopener">
    <h3>${esc(t(a.t, lang))}</h3>
    <p>${esc(t(a.p, lang))}</p>
    <span class="ai-go">${esc(t(U.open, lang))} ↗</span>
  </a>`).join('');
  return `<style>
.ai-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:8px}
.ai-card{display:flex;flex-direction:column;gap:8px;border:1px solid var(--line);border-radius:var(--radius);padding:20px;background:linear-gradient(180deg,rgba(228,180,92,.05),transparent);text-decoration:none;color:inherit;transition:.18s}
.ai-card:hover{border-color:rgba(228,180,92,.45);transform:translateY(-2px)}
.ai-card h3{margin:0;font-size:1rem}
.ai-card p{margin:0;color:var(--muted);font-size:.88rem;line-height:1.7;flex:1}
.ai-go{color:var(--brand);font-weight:800;font-size:.82rem}
@media(max-width:900px){.ai-grid{grid-template-columns:1fr 1fr}}
@media(max-width:560px){.ai-grid{grid-template-columns:1fr}}
</style>
<section class="section" id="ai">
  <div class="container">
    <div class="section-head"><div><h2>${esc(t({ ar: 'أدوات ذكاء اصطناعي وأتمتة', en: 'AI and automation tools' }, lang))}</h2><p>${esc(t(cfg.aiLead, lang))}</p></div><a class="btn btn-ghost btn-sm" href="${cfg.aiIndexUrl}" target="_blank" rel="noopener">${esc(t(cfg.aiIndex, lang))} ↗</a></div>
    <div class="ai-grid">${cards}</div>
  </div>
</section>`;
}

function capabilitiesBody(lang) {
  const cards = cfg.capabilities.map((c, i) => `<article class="cap reveal">
    <i>0${i + 1}</i>
    <h3>${esc(t(c.h, lang))}</h3>
    <p>${esc(t(c.p, lang))}</p>
  </article>`).join('');
  return `<section class="section" id="capabilities">
  <div class="container">
    <div class="section-head"><div><h2>${esc(t(U.capabilities, lang))}</h2><p>${esc(t(cfg.capabilitiesLead, lang))}</p></div></div>
    <div class="cap-grid">${cards}</div>
  </div>
</section>`;
}

function processBody(lang) {
  const steps = cfg.process.map((s, i) => `<article class="step reveal">
    <b>0${i + 1}</b>
    <h3>${esc(t(s.h, lang))}</h3>
    <p>${esc(t(s.p, lang))}</p>
  </article>`).join('');
  return `<section class="section section--tint" id="process">
  <div class="container">
    <div class="section-head"><div><h2>${esc(t(U.process, lang))}</h2><p>${esc(t(cfg.processLead, lang))}</p></div></div>
    <div class="step-grid">${steps}</div>
  </div>
</section>`;
}

function packagesBody(lang) {
  const priceOf = (p) => (lang === 'ar' ? t(p.priceLabel, lang).replace(' دولار', '') : t(p.priceLabel, lang).replace('$', ''));
  const cur = lang === 'ar' ? 'دولار' : 'USD';
  const card = (p) => {
    const msg = t({ ar: 'السلام عليكم، عايز باقة', en: 'Hello, I would like the package' }, lang) + ' «' + t(p.name, lang) + '» — ' + t(p.priceLabel, lang) + '.';
    const feats = p.features.map((f) => `<li>${esc(t(f, lang))}</li>`).join('');
    return `<article class="pk${p.main ? ' pk--main' : ''} reveal">
      ${p.main ? `<span class="pk-flag">${esc(t({ ar: 'الأكثر طلبًا', en: 'Most clients pick this' }, lang))}</span>` : ''}
      <h3>${esc(t(p.name, lang))}</h3>
      <p class="pk-line">${esc(t(p.line, lang))}</p>
      <p class="pk-price"><span class="pk-num">${esc(priceOf(p))}</span><span class="pk-cur">${cur}</span></p>
      <ul class="pk-feats">${feats}</ul>
      <span class="pk-deliv">${esc(t(p.delivery, lang))}</span>
      ${p.demoUrl ? `<a class="pk-demo" href="${p.demoUrl}" target="_blank" rel="noopener">${esc(t({ ar: 'شوف النموذج الحي ↗', en: 'Open the live demo ↗' }, lang))}</a>` : ''}
      <a class="btn ${p.main ? 'btn-primary' : 'btn-ghost'} btn-block" href="${waLink(cfg, msg)}" target="_blank" rel="noopener">${esc(t({ ar: 'اطلب الباقة على واتساب', en: 'Order this package on WhatsApp' }, lang))}</a>
    </article>`;
  };
  const big = cfg.packages.filter((p) => !p.small).map(card).join('');
  const small = cfg.packages.filter((p) => p.small).map((p) => {
    const msg = t({ ar: 'السلام عليكم، عايز', en: 'Hello, I would like' }, lang) + ' ' + t(p.name, lang) + ' — ' + t(p.priceLabel, lang) + '.';
    const feats = p.features.map((f) => `<li>${esc(t(f, lang))}</li>`).join('');
    return `<div class="pk-small reveal">
      <div><h3>${esc(t(p.name, lang))}</h3><p class="pk-line">${esc(t(p.line, lang))}</p></div>
      <ul>${feats}</ul>
      <p class="pk-price"><span class="pk-num">${esc(priceOf(p))}</span><span class="pk-cur">${cur}</span></p>
      <a class="btn btn-ghost btn-sm" href="${waLink(cfg, msg)}" target="_blank" rel="noopener">${esc(t({ ar: 'اطلب المراجعة', en: 'Order the review' }, lang))}</a>
    </div>`;
  }).join('');
  return `<section class="section" id="packages">
  <div class="container">
    <div class="section-head"><div><h2>${esc(t(U.packages, lang))}</h2><p>${esc(t(cfg.packagesLead, lang))}</p></div></div>
    <div class="pk-grid">${big}</div>
    ${small}
  </div>
</section>`;
}

function contactBody(lang) {
  const stats = cfg.stats.map((s) => `<div class="stat"><b>${esc(t(s.value, lang))}</b><span>${esc(t(s.label, lang))}</span></div>`).join('');
  return `<section class="section section--tint" id="contact">
  <div class="container">
    <div class="stats reveal">${stats}</div>
    <div class="band reveal" style="margin-top:34px">
      <div>
        <h2>${esc(t(cfg.contactTitle, lang))}</h2>
        <p>${esc(t(cfg.contactLead, lang))}</p>
        <div class="founder">
          <span class="founder-mark" aria-hidden="true">م</span>
          <p><strong>${esc(t(cfg.founder.name, lang))} — ${esc(t(U.founder, lang))}</strong>${esc(t(cfg.founder.line, lang))}</p>
        </div>
      </div>
      <div class="hero-actions" style="margin:0">
        <a class="btn btn-primary btn-lg" href="${wa(lang)}" target="_blank" rel="noopener">${esc(t(cfg.ctaWhatsApp, lang))}</a>
        <a class="btn btn-ghost btn-lg" href="mailto:${cfg.email}">${esc(cfg.email)}</a>
      </div>
    </div>
  </div>
</section>`;
}

function channelsBody(lang) {
  const items = cfg.channels.filter((c) => c.url);
  const cards = items.map((c) => `<a class="ch reveal" href="${c.url}" target="_blank" rel="noopener">
    <span class="ch-name">${esc(c.name)}</span>
    <span class="ch-line">${esc(t(c.line, lang))}</span>
    <span class="ch-arrow" aria-hidden="true">↗</span>
  </a>`).join('');
  return `<section class="section" id="hire">
  <div class="container">
    <div class="section-head"><div><h2>${esc(t({ ar: 'اطلب من أي منصة', en: 'Hire us anywhere' }, lang))}</h2><p>${esc(t({ ar: 'نفس الشغل، على المنصة اللي تريحك. كل لينك هنا حساب موثّق بنفس الأعمال.', en: 'The same work, on whichever platform suits you. Every link here is a verified account with the same projects.' }, lang))}</p></div></div>
    <div class="ch-grid">${cards}</div>
  </div>
</section>`;
}

function homeBody(lang) {
  return heroBody(lang) + workBody(lang) + aiBody(lang) + capabilitiesBody(lang) + processBody(lang) + packagesBody(lang) + channelsBody(lang) + contactBody(lang);
}

const pages = [
  {
    key: 'home', pathAr: '/', pathEn: '/en/',
    title: cfg.seo.title,
    desc: cfg.seo.desc,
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
console.log('built ' + n + ' pages -> dist');
