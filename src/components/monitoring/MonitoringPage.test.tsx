import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { MonitoringPage } from './MonitoringPage';

it('keeps the editorial sections and source links visible during a total outage', () => {
  const html = renderToStaticMarkup(<MonitoringPage items={[]} />);
  expect(html).toContain('Développement agentique, agents IA et pratiques du logiciel et du web.');
  expect(html).toContain('href="#veille-technologique"');
  expect(html).toContain('href="#developpement-agentique"');
  expect(html).toContain('href="#interet-et-enjeux"');
  expect(html).toContain('Aucune actualité disponible');
  expect((html.match(/class="[^\"]*language-badge/g) ?? []).length).toBeGreaterThanOrEqual(8);
  expect(html).not.toContain('Microservices');
});

it('renders an external title as escaped text with source, language and date', () => {
  const html = renderToStaticMarkup(<MonitoringPage items={[{
    id: 'https://example.com/story', title: '<script>alert(1)</script> Tests de code',
    url: 'https://example.com/story', sourceId: 'sloth-bytes', language: 'EN',
    publishedAt: '2026-11-23T12:00:00.000Z', imageUrl: null,
  }]} />);
  expect(html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
  expect(html).not.toContain('<script>');
  expect(html).toContain('Sloth Bytes');
  expect(html).toContain('EN');
  expect(html).toContain('23 novembre 2026');
  expect(html).toContain('lang="en"');
});

it('shows a lazy secure image above an article when available', () => {
  const html = renderToStaticMarkup(<MonitoringPage items={[{
    id: 'https://example.com/story', title: 'Tests de code', url: 'https://example.com/story',
    sourceId: 'sloth-bytes', language: 'EN', publishedAt: '2026-11-23T12:00:00.000Z',
    imageUrl: 'https://example.com/cover.jpg',
  }]} />);
  expect(html).toContain('src="https://example.com/cover.jpg"');
  expect(html).toContain('alt=""');
  expect(html).toContain('loading="lazy"');
  expect(html).toContain('decoding="async"');
  expect(html).toContain('referrerPolicy="no-referrer"');
  expect(html).toContain('aspect-video overflow-hidden');
});

it('keeps a source-labelled image area when an article has no thumbnail', () => {
  const html = renderToStaticMarkup(<MonitoringPage items={[{
    id: 'https://example.com/story', title: 'Tests de code', url: 'https://example.com/story',
    sourceId: 'sloth-bytes', language: 'EN', publishedAt: '2026-11-23T12:00:00.000Z',
    imageUrl: null,
  }]} />);
  expect(html).toContain('aspect-video overflow-hidden');
  expect(html).not.toContain('<img');
  expect(html).toContain('aria-hidden="true">Sloth Bytes</div>');
});

it('renders English editorial copy, date and RSS destination', () => {
  const html = renderToStaticMarkup(<MonitoringPage locale="en" items={[]} />);
  expect(html).toContain('Agentic development, AI coding agents and software and web practices.');
  expect(html).toContain('href="/en/feed.xml"');
  expect(html).toContain('23 November 2026');
  expect(html).toContain('No recent items are available');
  expect(html).not.toContain('Aucune actualité');
});

it.each([
  ['fr', 'Veille', 'Développement agentique, agents IA et pratiques du logiciel et du web.'],
  ['en', 'Tech monitoring', 'Agentic development, AI coding agents and software and web practices.'],
] as const)('uses a short pixel H1 and descriptive subtitle on the %s monitoring page', (locale, title, subtitle) => {
  const html = renderToStaticMarkup(<MonitoringPage locale={locale} items={[]} />);
  expect(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1]).toBe(title);
  expect(html).toContain(subtitle);
});

it.each([
  ['fr', 'La veille'],
  ['en', 'Technology'],
] as const)('renders the %s editorial section with a meaningful pixel lead', (locale, lead) => {
  const html = renderToStaticMarkup(<MonitoringPage locale={locale} items={[]} />);
  const heading = html.match(/<h2\b[^>]*id="veille-technologique-title"[^>]*>([\s\S]*?)<\/h2>/)?.[1] ?? '';
  expect(heading).toContain(`<span class="pixel-heading-lead">${lead}</span>`);
});
