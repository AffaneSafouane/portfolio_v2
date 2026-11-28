import type { Metadata } from 'next';
import { HomePage } from '../../components/pages/HomePage';
import { getDictionary } from '../../lib/i18n';

export const metadata: Metadata = getDictionary('fr').metadata.pages.home;

export default function Home() {
  return <HomePage locale="fr" />;
}
