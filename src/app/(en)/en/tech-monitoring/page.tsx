import type { Metadata } from 'next';
import { MonitoringPage } from '../../../../components/monitoring/MonitoringPage';
import { buildPageMetadata } from '../../../../lib/seo/metadata';
import { getMonitoringItems } from '../../../../lib/monitoring/rss';

export const revalidate = 3600;
export const metadata: Metadata = buildPageMetadata('en', 'tech-monitoring');

export default async function TechMonitoringPage() {
  return <MonitoringPage items={await getMonitoringItems()} locale="en" />;
}
