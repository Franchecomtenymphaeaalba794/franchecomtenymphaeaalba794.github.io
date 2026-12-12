// Build the published site from site/content.ar.json + site/content.en.json.
//
// The site is a small React app that reads all of its copy from one data object.
// The compiled app bundle in assets/index-*.js carries that object inline, so this
// script swaps the copy into the bundle, writes a content-hashed bundle, and
// regenerates every page shell, the 404 page and the sitemap from the same data.
//
//   node site/build.mjs
//
// Output: assets/index-<hash>.js, <route>/index.html, 404.html, sitemap.xml

import { readFileSync, writeFileSync, readdirSync, rmSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';

const ROOT = join(dirname(new URL(import.meta.url).pathname), '..');
const ORIGIN = 'https://burnmywallet.github.io';
const CSS = '/assets/style-4faa7faf.css';

const contentAr = JSON.parse(readFileSync(join(ROOT, 'site/content.ar.json'), 'utf8'));
const contentEn = JSON.parse(readFileSync(join(ROOT, 'site/content.en.json'), 'utf8'));

// ---- 1. take the engine bundle and replace its two content literals ----

const bundleName = readdirSync(join(ROOT, 'assets')).filter((f) => /^index-.*\.js$/.test(f)).sort()[0];
if (!bundleName) throw new Error('no assets/index-*.js engine bundle found');
let engine = readFileSync(join(ROOT, 'assets', bundleName), 'utf8');

function ascii(s) {
  return s.replace(/[^\x00-\x7f]/g, (c) => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
}

function replaceLiteral(source, varName, data, expectDir) {
  const marker = `${varName}={`;
  const start = source.indexOf(marker);
  if (start === -1) throw new Error(`content literal ${varName}={ not found in the bundle`);
  let i = start + varName.length + 1;
  let depth = 0;
  let inStr = null;
  let esc = false;
  let end = -1;
  for (let j = i; j < source.length; j += 1) {
    const c = source[j];
    if (inStr) {
      if (esc) esc = false;
      else if (c === '\\') esc = true;
      else if (c === inStr) inStr = null;
    } else if (c === '"' || c === "'" || c === '`') inStr = c;
    else if (c === '{') depth += 1;
    else if (c === '}') {
      depth -= 1;
      if (depth === 0) {
        end = j + 1;
        break;
      }
    }
  }
  if (end === -1) throw new Error(`content literal ${varName} is not balanced`);
  const literal = source.slice(i, end);
  const isCopy = new RegExp(`^\\{\\s*"?dir"?\\s*:\\s*"${expectDir}"`).test(literal);
  if (!isCopy) throw new Error(`content literal ${varName} is not the ${expectDir} copy`);
  return source.slice(0, i) + ascii(JSON.stringify(data)) + source.slice(end);
}

engine = replaceLiteral(engine, 'Dw', contentAr, 'rtl');
engine = replaceLiteral(engine, 'Rw', contentEn, 'ltr');

const hash = createHash('sha256').update(engine).digest('hex').slice(0, 8);
const outName = `index-${hash}.js`;
for (const f of readdirSync(join(ROOT, 'assets'))) {
  if (/^index-.*\.js$/.test(f)) rmSync(join(ROOT, 'assets', f));
}
writeFileSync(join(ROOT, 'assets', outName), engine);

// ---- 2. page shells, 404 and sitemap from the same content ----

const brand = contentAr.brand;
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: brand,
  alternateName: 'Abdelrahman Khamis',
  jobTitle: 'Independent Software Engineer',
  url: `${ORIGIN}/`,
  sameAs: ['https://github.com/burnmywallet'],
  knowsAbout: [
    'Software engineering',
    'Web applications',
    'Accounting and ERP systems',
    'Multi-tenant SaaS',
    'Inventory and sales systems',
    'Financial reporting',
    'REST APIs',
  ],
};

function shell({ title, description, path }) {
  const url = `${ORIGIN}${path}`;
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  return `<!doctype html>
<html lang="ar" dir="rtl" data-theme="dark">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}" />
<meta name="author" content="Abdelrahman Khamis (BURNMYWALLET)" />
<link rel="canonical" href="${url}" />
<meta name="theme-color" content="#06080B" />
<meta property="og:type" content="website" />
<meta property="og:site_name" content="BURNMYWALLET" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(description)}" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="${ORIGIN}/assets/share.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="Abdelrahman Khamis, software engineer" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(title)}" />
<meta name="twitter:description" content="${esc(description)}" />
<meta name="twitter:image" content="${ORIGIN}/assets/share.jpg" />
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
<script type="application/ld+json">
${JSON.stringify(jsonLd)}
</script>
  <script type="module" crossorigin src="/assets/${outName}"></script>
  <link rel="stylesheet" crossorigin href="${CSS}">
</head>
<body>
<div id="root"></div>
</body>
</html>
`;
}

const pages = [
  { path: '/', title: `${brand} · ${contentAr.meta.home.title}`, description: contentAr.meta.home.description },
  { path: '/work/', title: `${contentAr.meta.work.title} · ${brand}`, description: contentAr.meta.work.description },
  ...contentAr.work.items.map((item) => ({
    path: `/work/${item.slug}/`,
    title: `${item.name} · ${item.sub} · ${brand}`,
    description: item.objective,
  })),
  { path: '/stack/', title: `${contentAr.meta.stack.title} · ${brand}`, description: contentAr.meta.stack.description },
  { path: '/about/', title: `${contentAr.meta.about.title} · ${brand}`, description: contentAr.meta.about.description },
  { path: '/contact/', title: `${contentAr.meta.contact.title} · ${brand}`, description: contentAr.meta.contact.description },
];

for (const page of pages) {
  const dir = page.path === '/' ? ROOT : join(ROOT, page.path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), shell(page));
}

writeFileSync(
  join(ROOT, '404.html'),
  shell({
    path: '/404.html',
    title: `${contentAr.meta.notFound.title} · ${brand}`,
    description: contentAr.meta.notFound.description,
  }),
);

const urls = pages.map((p) => `  <url><loc>${ORIGIN}${p.path}</loc></url>`).join('\n');
writeFileSync(
  join(ROOT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

console.log(`bundle   assets/${outName}`);
console.log(`pages    ${pages.map((p) => p.path).join(' ')}`);
console.log(`+ 404.html, sitemap.xml`);
