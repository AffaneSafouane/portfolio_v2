import type { Metadata } from 'next';
import { HomePage } from '../../../components/pages/HomePage';
import { getDictionary } from '../../../lib/i18n';

export const metadata: Metadata = getDictionary('en').metadata.pages.home;

export default function Home() {
  return <HomePage locale="en" />;
}
