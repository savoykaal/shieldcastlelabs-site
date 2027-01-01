// Builds the site from src/texts.*.json. Run: node build.mjs
// Everything you'd normally change is in the texts files or in `site` below.
import { readFileSync, writeFileSync } from 'node:fs';

const site = {
  origin: 'https://www.shieldcastlelabs.com',
  email: 'contact@shieldcastlelabs.com',
  apple: 'https://apps.apple.com/dk/app/id6829148710',
  google: 'https://play.google.com/store/apps/details?id=com.thefinesbox.app',
};
const excelButtons = ['Lookup Doctor', 'Edit Value Formats', 'Colour Column', 'Trim & Clean', 'Text → Numbers', 'Reset Used Range', 'Break Links', 'Backup Now'];

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const write = (path, text) => writeFileSync(new URL(path, import.meta.url), text);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// The logo file itself, inlined so its blocks can fade in. The artwork is not changed.
const castle = (alt) =>
  read('img/mark-white.svg').trim()
    .replace('<svg ', `<svg class="castle" role="img" aria-label="${esc(alt)}" `)
    .replace(/<rect x="[\d.]+" y="(\d+)"/g, (m, y) => {
      const row = Math.round((92 - Number(y)) / 22);
      return `${m} style="--row:${row}"`;
    })
    .replace(/style="--row:\d+"(?=[^>]*#2EC4B6)/, 'style="--row:7"');

const head = (t, { path, title, description, index = true }) => `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${index ? `<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${site.origin}${path}">
<link rel="alternate" hreflang="en" href="${site.origin}/">
<link rel="alternate" hreflang="da" href="${site.origin}/da/">
<link rel="alternate" hreflang="x-default" href="${site.origin}/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="ShieldCastle Labs">
<meta property="og:url" content="${site.origin}${path}">
<meta property="og:title" content="${esc(t.hero.title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${site.origin}/og-${t.lang}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${t.locale}">
<meta name="twitter:card" content="summary_large_image">` : '<meta name="robots" content="noindex">'}
<meta name="theme-color" content="#12233F">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" as="font" type="font/woff2" href="/fonts/space-grotesk-700.woff2" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="/fonts/inter-400.woff2" crossorigin>
<link rel="stylesheet" href="/site.css">
</head>`;

const status = (text, live = false) => `<p class="status${live ? ' live' : ''}"><i aria-hidden="true"></i>${esc(text)}</p>`;

const page = (t) => {
  const path = t.lang === 'da' ? '/da/' : '/';
  const other = t.lang === 'da' ? { path: '/', lang: 'en' } : { path: '/da/', lang: 'da' };
  const { fines, groceries, excel } = t.products;
  const shots = t.lang === 'da' ? ['da-home', 'da-boeder-rangliste'] : ['en-home', 'en-fines-leaderboard'];
  return `${head(t, { path, title: t.title, description: t.description })}
<body>
<a class="skip" href="#main">${esc(t.skip)}</a>

<header class="top">
  <div class="wrap">
    <a class="logo" href="${path}"><img src="/img/logo-horizontal.svg" alt="ShieldCastle Labs" width="198" height="60"></a>
    <nav aria-label="${esc(t.nav.label)}">
      <a class="section-link" href="#products">${esc(t.nav.products)}</a>
      <a class="section-link" href="#approach">${esc(t.nav.approach)}</a>
      <a class="section-link" href="#about">${esc(t.nav.about)}</a>
      <a class="section-link" href="#contact">${esc(t.nav.contact)}</a>
      <a class="lang" href="${other.path}" hreflang="${other.lang}" lang="${other.lang}">${esc(t.otherLanguage)}</a>
    </nav>
  </div>
</header>

<main id="main">
  <section class="hero">
    <div class="wrap">
      <div>
        <h1>${esc(t.hero.title)}</h1>
        <p class="lede">${esc(t.hero.lede)}</p>
        <p class="actions">
          <a class="btn solid" href="#products">${esc(t.hero.primary)}</a>
          <a class="btn outline" href="#contact">${esc(t.hero.secondary)}</a>
        </p>
      </div>
      ${castle(t.hero.markAlt)}
    </div>
  </section>

  <section class="products" id="products" aria-labelledby="products-title">
    <div class="wrap">
      <h2 id="products-title">${esc(t.products.title)}</h2>

      <article class="fines">
        <div class="body">
          <h3><img src="/img/fines-box-icon.png" alt="" width="56" height="56">The Fines Box</h3>
          ${status(fines.status, true)}
          <p>${esc(fines.text)}</p>
          <p class="note">${esc(fines.note)}</p>
          <p class="stores">
            <a href="${site.apple}"><img src="/img/app-store-badge-${t.lang}.svg" alt="${esc(fines.appleAlt)}" height="48"></a>
            <a href="${esc(site.google)}"><img src="/img/google-play-badge-${t.lang}.png" alt="${esc(fines.googleAlt)}" height="48"></a>
          </p>
          <p><a href="https://thefinesbox.com/${t.lang === 'da' ? 'da/' : ''}">${esc(fines.link)}</a></p>
        </div>
        <div class="phones">
          <img src="/img/${shots[1]}.webp" alt="${esc(fines.boardAlt)}" width="540" height="1103" loading="lazy">
          <img src="/img/${shots[0]}.webp" alt="${esc(fines.homeAlt)}" width="540" height="1103" loading="lazy">
        </div>
      </article>

      <div class="pair">
        <article>
          <h3><img src="/img/groceries-icon.svg" alt="" width="56" height="56">List for Groceries</h3>
          ${status(groceries.status)}
          <p>${esc(groceries.text)}</p>
          <p class="note">${esc(groceries.note)}</p>
          <div class="list" role="group" aria-label="${esc(groceries.demoLabel)}">
${groceries.demo.map((g) => `            <p>${esc(g.heading)}</p>
            <ul>${g.items.map(([name, amount]) => `<li><span>${esc(name)}</span>${amount ? `<b>${esc(amount)}</b>` : ''}</li>`).join('')}</ul>`).join('\n')}
          </div>
        </article>
        <article>
          <h3>SC Utilities</h3>
          ${status(excel.status)}
          <p>${esc(excel.text)}</p>
          <p class="note">${esc(excel.note)}</p>
          <ul class="buttons" aria-label="${esc(excel.demoLabel)}">${excelButtons.map((b) => `<li lang="en">${esc(b)}</li>`).join('')}</ul>
        </article>
      </div>
    </div>
  </section>

  <section class="approach" id="approach" aria-labelledby="approach-title">
    <div class="wrap">
      <h2 id="approach-title">${esc(t.approach.title)}</h2>
      <div class="three">
${t.approach.items.map((i) => `        <div><h3>${esc(i.title)}</h3><p>${esc(i.text)}</p></div>`).join('\n')}
      </div>
    </div>
  </section>

  <section class="about" id="about" aria-labelledby="about-title">
    <div class="wrap">
      <h2 id="about-title">${esc(t.about.title)}</h2>
      <div class="text">
${t.about.text.map((p) => `        <p>${esc(p)}</p>`).join('\n')}
        <p class="sign">Søren</p>
      </div>
    </div>
  </section>

  <section class="contact" id="contact" aria-labelledby="contact-title">
    <div class="wrap">
      <h2 id="contact-title">${esc(t.contact.title)}</h2>
      <p>${esc(t.contact.text)}</p>
      <p><a class="email" href="mailto:${site.email}">${site.email}</a></p>
    </div>
  </section>
</main>

<footer>
  <div class="wrap">
    <img src="/img/logo-horizontal-reversed.svg" alt="ShieldCastle Labs" width="165" height="50">
    <p>© ${new Date().getFullYear()} ShieldCastle Labs, ${esc(t.footer.place)}<br>${esc(t.footer.privacy)}</p>
  </div>
</footer>
</body>
</html>
`;
};

const notFound = (en, da) => `${head(en, { title: `${en.notFound.title} · ShieldCastle Labs`, index: false })}
<body class="lost">
<main>
  <a href="/"><img src="/img/logo-horizontal-reversed.svg" alt="ShieldCastle Labs" width="198" height="60"></a>
  <h1>${esc(en.notFound.title)}</h1>
  <p>${esc(en.notFound.text)} <a href="/">${esc(en.notFound.link)}</a></p>
  <p lang="da">${esc(da.notFound.text)} <a href="/da/">${esc(da.notFound.link)}</a></p>
</main>
</body>
</html>
`;

const en = JSON.parse(read('src/texts.en.json'));
const da = JSON.parse(read('src/texts.da.json'));
write('index.html', page(en));
write('da/index.html', page(da));
write('404.html', notFound(en, da));
write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site.origin}/sitemap.xml\n`);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${site.origin}/</loc></url>
  <url><loc>${site.origin}/da/</loc></url>
</urlset>
`);
console.log('Built index.html, da/index.html, 404.html, robots.txt and sitemap.xml');
