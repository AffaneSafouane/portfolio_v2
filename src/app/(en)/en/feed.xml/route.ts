import { buildFeedXml } from '../../../../lib/monitoring/feedXml';
import { getMonitoringItems } from '../../../../lib/monitoring/rss';
import { siteUrl } from '../../../../lib/monitoring/siteUrl';

export const revalidate = 3600;

export async function GET(): Promise<Response> {
  const items = await getMonitoringItems();
  return new Response(buildFeedXml(items, siteUrl(), 'en'), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
