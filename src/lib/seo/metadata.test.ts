import type { Metadata } from 'next';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { metadata as frHome } from '../../app/(fr)/page';
import { metadata as frProjects } from '../../app/(fr)/projects/page';
import { metadata as frExperiences } from '../../app/(fr)/experiences/page';
import { metadata as frMonitoring } from '../../app/(fr)/tech-monitoring/page';
import { metadata as frContact } from '../../app/(fr)/contact/page';
import { metadata as frLegal } from '../../app/(fr)/mentions-legales/page';
import { metadata as frPrivacy } from '../../app/(fr)/confidentialite/page';
import { generateMetadata as frProject } from '../../app/(fr)/projects/[slug]/page';
import { metadata as enHome } from '../../app/(en)/en/page';
import { metadata as enProjects } from '../../app/(en)/en/projects/page';
import { metadata as enExperiences } from '../../app/(en)/en/experiences/page';
import { metadata as enMonitoring } from '../../app/(en)/en/tech-monitoring/page';
import { metadata as enContact } from '../../app/(en)/en/contact/page';
import { metadata as enLegal } from '../../app/(en)/en/legal/page';
import { metadata as enPrivacy } from '../../app/(en)/en/privacy/page';
import { generateMetadata as enProject } from '../../app/(en)/en/projects/[slug]/page';
import { getPublicProjects } from '../projects/catalog';
import { siteUrl } from '../monitoring/siteUrl';

const staticPages: readonly [string, string, Metadata, Metadata][] = [
  ['/', '/en', frHome, enHome],
  ['/projects', '/en/projects', frProjects, enProjects],
  ['/experiences', '/en/experiences', frExperiences, enExperiences],
  ['/tech-monitoring', '/en/tech-monitoring', frMonitoring, enMonitoring],
  ['/contact', '/en/contact', frContact, enContact],
  ['/mentions-legales', '/en/legal', frLegal, enLegal],
  ['/confidentialite', '/en/privacy', frPrivacy, enPrivacy],
];

function value(value: unknown): string {
  return value == null ? '' : String(value);
}

function assertLocalizedMetadata(metadata: Metadata, own: string, french: string, english: string, locale: string) {
  const origin = siteUrl().origin;
  const languages = metadata.alternates?.languages as Record<string, unknown> | undefined;
  expect(value(metadata.alternates?.canonical)).toBe(`${origin}${own === '/' ? '/' : own}`);
  expect(value(languages?.fr)).toBe(`${origin}${french === '/' ? '/' : french}`);
  expect(value(languages?.en)).toBe(`${origin}${english}`);
  expect(value(languages?.['x-default'])).toBe(`${origin}${french === '/' ? '/' : french}`);
  expect(metadata.alternates?.types?.['application/rss+xml']).toEqual([{
    url: `${origin}${locale === 'fr_FR' ? '/feed.xml' : '/en/feed.xml'}`,
    title: expect.any(String),
  }]);
  expect(value(metadata.openGraph?.url)).toBe(`${origin}${own === '/' ? '/' : own}`);
  expect(metadata.openGraph?.locale).toBe(locale);
  expect(metadata.twitter).toMatchObject({ card: 'summary' });
  expect(metadata.description).toEqual(expect.any(String));
  const title = metadata.title && typeof metadata.title === 'object' && 'absolute' in metadata.title
    ? metadata.title.absolute
    : metadata.title;
  expect(value(title)).toContain('Safouane Affane');
  expect(metadata.openGraph?.title).toBe(title);
  expect(metadata.openGraph?.description).toBe(metadata.description);
  expect(metadata.twitter?.title).toBe(title);
  expect(metadata.twitter?.description).toBe(metadata.description);
}

afterEach(() => vi.unstubAllEnvs());

describe('metadata for every public HTML URL', () => {
  it('sets canonical, reciprocal language links and social URL on the 14 static pages', () => {
    for (const [french, english, fr, en] of staticPages) {
      assertLocalizedMetadata(fr, french, french, english, 'fr_FR');
      assertLocalizedMetadata(en, english, french, english, 'en_US');
    }
  });

  it('sets canonical and reciprocal language links on all 12 project URLs', async () => {
    expect(getPublicProjects()).toHaveLength(6);
    for (const project of getPublicProjects()) {
      const french = `/projects/${project.slug}`;
      const english = `/en/projects/${project.slug}`;
      assertLocalizedMetadata(await frProject({ params: Promise.resolve({ slug: project.slug }) }), french, french, english, 'fr_FR');
      assertLocalizedMetadata(await enProject({ params: Promise.resolve({ slug: project.slug }) }), english, french, english, 'en_US');
    }
  });

  it('keeps the 26 public page titles and descriptions distinct', async () => {
    const metadata = staticPages.flatMap(([, , fr, en]) => [fr, en]);
    for (const project of getPublicProjects()) {
      metadata.push(await frProject({ params: Promise.resolve({ slug: project.slug }) }));
      metadata.push(await enProject({ params: Promise.resolve({ slug: project.slug }) }));
    }
    const titles = metadata.map((entry) => entry.title && typeof entry.title === 'object' && 'absolute' in entry.title ? entry.title.absolute : entry.title);
    expect(new Set(titles).size).toBe(26);
    expect(new Set(metadata.map((entry) => entry.description)).size).toBe(26);
  });

  it('discovers the localized RSS feeds from both monitoring pages', () => {
    expect(frMonitoring.alternates?.types?.['application/rss+xml']).toBeTruthy();
    expect(enMonitoring.alternates?.types?.['application/rss+xml']).toBeTruthy();
  });

  it('uses the confirmed HTTPS origin in production when the environment still has the development value', () => {
    vi.stubEnv('NODE_ENV', 'production');
    for (const configured of ['', 'localhost:3000', 'http://localhost:3000', 'https://other.example', 'not a URL']) {
      vi.stubEnv('NEXT_PUBLIC_SITE_URL', configured);
      expect(siteUrl().origin).toBe('https://safouane-affane.fr');
    }
  });

  it('uses HTTP localhost only outside production', () => {
    vi.stubEnv('NODE_ENV', 'development');
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'localhost:3000');
    expect(siteUrl().origin).toBe('http://localhost:3000');
  });
});
