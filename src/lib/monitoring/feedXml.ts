import { lastReviewedAt } from './content';
import type { MonitoringItem } from './rss';
import { monitoringSources } from './sources';
import { getDictionary } from '../i18n';
import { pathFor } from '../i18n/routing';
import type { Locale } from '../i18n/types';

function escapeXml(value: string): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

export function buildFeedXml(items: readonly MonitoringItem[], siteUrl: URL, locale: Locale = 'fr'): string {
  const pageUrl = new URL(pathFor(locale, 'tech-monitoring'), siteUrl).toString();
  const copy = getDictionary(locale).feed;
  const localDate = new Date(`${lastReviewedAt}T00:00:00Z`).toUTCString();
  const localItem = `<item><title>${escapeXml(copy.itemTitle)}</title><link>${escapeXml(pageUrl)}</link><guid isPermaLink="true">${escapeXml(pageUrl)}</guid><pubDate>${localDate}</pubDate><description>${escapeXml(copy.itemDescription)}</description></item>`;
  const external = items.map((item) => {
    const source = monitoringSources.find((candidate) => candidate.id === item.sourceId);
    if (!source) return '';
    return `<item><title>${escapeXml(item.title)}</title><link>${escapeXml(item.url)}</link><guid isPermaLink="true">${escapeXml(item.url)}</guid><pubDate>${new Date(item.publishedAt).toUTCString()}</pubDate><source url="${escapeXml(source.feedUrl)}">${escapeXml(source.name)}</source><category>${item.language}</category></item>`;
  }).join('');
  return `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escapeXml(copy.title)}</title><link>${escapeXml(pageUrl)}</link><description>${escapeXml(copy.description)}</description><language>${locale}</language>${localItem}${external}</channel></rss>`;
}
