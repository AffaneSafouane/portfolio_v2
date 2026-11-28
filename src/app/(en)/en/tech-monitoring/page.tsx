import type { Metadata } from 'next';
import { MonitoringPage } from '../../../../components/monitoring/MonitoringPage';
import { getDictionary } from '../../../../lib/i18n';
import { getMonitoringItems } from '../../../../lib/monitoring/rss';

export const revalidate = 3600;
export const metadata: Metadata = getDictionary('en').metadata.pages['tech-monitoring'];

export default async function TechMonitoringPage() {
  return <MonitoringPage items={await getMonitoringItems()} locale="en" />;
}
