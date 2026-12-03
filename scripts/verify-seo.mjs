import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';

const origin = 'https://safouane-affane.fr';
const appDir = path.join(process.cwd(), '.next/server/app');
const sitemapXml = readFileSync(path.join(appDir, 'sitemap.xml.body'), 'utf8');
const sitemapDocument = new JSDOM(sitemapXml, { contentType: 'text/xml' }).window.document;
const entries = [...sitemapDocument.getElementsByTagNameNS('http://www.sitemaps.org/schemas/sitemap/0.9', 'url')];

assert.equal(entries.length, 26, 'the sitemap must contain the 26 public HTML URLs');
const urls = entries.map((entry) => entry.getElementsByTagNameNS('http://www.sitemaps.org/schemas/sitemap/0.9', 'loc')[0]?.textContent);
assert.equal(new Set(urls).size, 26, 'sitemap URLs must be unique');

const htmlFiles = readdirSync(appDir, { recursive: true })
  .filter((name) => name.endsWith('.html') && !name.endsWith('_not-found.html'));
assert.equal(htmlFiles.length, 26, 'all 26 public URLs must be pre-rendered');

for (const entry of entries) {
  const url = entry.getElementsByTagNameNS('http://www.sitemaps.org/schemas/sitemap/0.9', 'loc')[0]?.textContent;
  assert.ok(url?.startsWith(`${origin}/`), `public HTTPS URL required: ${url}`);
  const pathname = new URL(url).pathname;
  const localFile = pathname === '/' ? 'index.html' : `${pathname.slice(1)}.html`;
  assert.ok(htmlFiles.includes(localFile), `${pathname}: missing pre-rendered HTML`);

  const document = new JSDOM(readFileSync(path.join(appDir, localFile), 'utf8')).window.document;
  const locale = pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'fr';
  const frenchPath = pathname === '/en' ? '/' : pathname.startsWith('/en/projects/')
    ? pathname.slice(3) : pathname.startsWith('/en/')
      ? ({ '/en/legal': '/mentions-legales', '/en/privacy': '/confidentialite' }[pathname] ?? pathname.slice(3))
      : pathname;
  const englishPath = pathname === '/' ? '/en' : pathname === '/mentions-legales' ? '/en/legal'
    : pathname === '/confidentialite' ? '/en/privacy' : pathname.startsWith('/en') ? pathname : `/en${pathname}`;
  const expectedLanguages = {
    fr: new URL(frenchPath, origin).href,
    en: new URL(englishPath, origin).href,
    'x-default': new URL(frenchPath, origin).href,
  };

  const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href');
  assert.equal(new URL(canonical).href, url, `${pathname}: canonical`);
  const languages = Object.fromEntries([...document.querySelectorAll('link[rel="alternate"][hreflang]')]
    .map((link) => [link.getAttribute('hreflang'), new URL(link.getAttribute('href')).href]));
  assert.deepEqual(languages, expectedLanguages, `${pathname}: HTML hreflang`);
  const sitemapLanguages = Object.fromEntries([...entry.getElementsByTagNameNS('http://www.w3.org/1999/xhtml', 'link')]
    .map((link) => [link.getAttribute('hreflang'), link.getAttribute('href')]));
  assert.deepEqual(sitemapLanguages, expectedLanguages, `${pathname}: sitemap hreflang`);

  const meta = (selector) => document.querySelector(selector)?.getAttribute('content');
  const title = document.querySelector('title')?.textContent;
  const description = meta('meta[name="description"]');
  assert.ok(title?.includes('Safouane Affane'), `${pathname}: descriptive title`);
  assert.ok(description && description.length > 40, `${pathname}: description`);
  assert.equal(new URL(meta('meta[property="og:url"]')).href, url, `${pathname}: og:url`);
  assert.equal(meta('meta[property="og:title"]'), title, `${pathname}: og:title`);
  assert.equal(meta('meta[property="og:description"]'), description, `${pathname}: og:description`);
  assert.equal(meta('meta[property="og:locale"]'), locale === 'fr' ? 'fr_FR' : 'en_US', `${pathname}: og:locale`);
  assert.equal(meta('meta[name="twitter:card"]'), 'summary', `${pathname}: Twitter card`);
  assert.equal(meta('meta[name="twitter:title"]'), title, `${pathname}: Twitter title`);
  assert.equal(meta('meta[name="twitter:description"]'), description, `${pathname}: Twitter description`);
  assert.equal(document.documentElement.lang, locale, `${pathname}: html lang`);
  assert.equal(document.querySelectorAll('main').length, 1, `${pathname}: main landmark`);
  assert.equal(document.querySelectorAll('h1').length, 1, `${pathname}: one H1`);
  const feed = locale === 'fr' ? '/feed.xml' : '/en/feed.xml';
  assert.equal(document.querySelector('link[rel="alternate"][type="application/rss+xml"]')?.getAttribute('href'), new URL(feed, origin).href, `${pathname}: RSS discovery`);

  const jsonLd = [...document.querySelectorAll('script[type="application/ld+json"]')];
  const expectedType = pathname === '/' || pathname === '/en' ? 'Person'
    : pathname.includes('/projects/') ? 'CreativeWork' : null;
  assert.equal(jsonLd.length, expectedType ? 1 : 0, `${pathname}: JSON-LD count`);
  if (expectedType) {
    const data = JSON.parse(jsonLd[0].textContent);
    assert.equal(data['@type'], expectedType, `${pathname}: JSON-LD type`);
    assert.equal(new URL(data.url).href, url, `${pathname}: JSON-LD URL`);
    if (expectedType === 'Person') {
      assert.equal(data.name, 'Safouane Affane', `${pathname}: Person name`);
      assert.equal(data.sameAs?.length, 2, `${pathname}: social profiles`);
    } else {
      assert.equal(data.name, document.querySelector('h1')?.textContent, `${pathname}: CreativeWork name`);
      assert.equal(data.description, description, `${pathname}: CreativeWork description`);
      assert.equal(data.inLanguage, locale, `${pathname}: CreativeWork language`);
      assert.equal(data.genre, locale === 'fr' ? 'Étude de cas' : 'Case study', `${pathname}: CreativeWork genre`);
    }
  }

  if (pathname.endsWith('/tech-monitoring')) {
    for (const link of document.querySelectorAll('section[aria-labelledby="actualites-title"] h3 a')) {
      assert.match(link.getAttribute('lang') ?? '', /^(fr|en)$/, `${pathname}: RSS title language`);
    }
  }
}

assert.ok(!sitemapXml.includes('<lastmod>'), 'sitemap must not invent modification dates');
const robots = readFileSync(path.join(appDir, 'robots.txt.body'), 'utf8');
assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`), 'robots must advertise the public sitemap');
assert.ok(robots.includes('Disallow: /api/'), 'robots must exclude the API');
console.log('SEO verified: 26 HTML URLs, sitemap and robots.txt');
