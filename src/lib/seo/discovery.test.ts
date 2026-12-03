import { afterEach, describe, expect, it, vi } from 'vitest';
import { getPublicProjects } from '../projects/catalog';

describe('search discovery files', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('lists every public localized HTML URL once, with reciprocal language variants', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'localhost:3000');
    const { default: sitemap } = await import('../../app/sitemap');
    const entries = sitemap();
    expect(entries).toHaveLength(14 + 2 * getPublicProjects().length);
    expect(new Set(entries.map((entry) => entry.url)).size).toBe(entries.length);
    for (const entry of entries) {
      expect(entry.url).toMatch(/^https:\/\/safouane-affane\.fr\//);
      expect(entry.alternates?.languages?.fr).toBeTruthy();
      expect(entry.alternates?.languages?.en).toBeTruthy();
      expect(entry.alternates?.languages?.['x-default']).toBe(entry.alternates?.languages?.fr);
      expect(entry).not.toHaveProperty('lastModified');
    }
    expect(entries.some((entry) => entry.url.includes('/feed.xml'))).toBe(false);
    expect(entries.some((entry) => entry.url.includes('/api/'))).toBe(false);
  });

  it('advertises the HTTPS sitemap and leaves public HTML crawlable', async () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('NEXT_PUBLIC_SITE_URL', 'localhost:3000');
    const { default: robots } = await import('../../app/robots');
    const result = robots();
    expect(result.sitemap).toBe('https://safouane-affane.fr/sitemap.xml');
    expect(result.rules).toEqual(expect.objectContaining({ userAgent: '*', allow: '/', disallow: '/api/' }));
  });
});
