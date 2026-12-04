import { expect, it, vi } from 'vitest';

vi.mock('../lib/monitoring/rss', () => ({ getMonitoringItems: vi.fn(async () => []) }));
import { GET, revalidate } from './(en)/en/feed.xml/route';

it('serves the English RSS fallback entry with the same caching policy', async () => {
  const response = await GET();
  expect(revalidate).toBe(3600);
  expect(response.headers.get('content-type')).toBe('application/rss+xml; charset=utf-8');
  const xml = await response.text();
  expect(xml).toContain('<language>en</language>');
  expect(xml).toContain('/en/tech-monitoring');
});
