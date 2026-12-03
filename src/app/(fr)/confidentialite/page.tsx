import type { Metadata } from 'next';
import { LegalDocumentPage } from '../../../components/legal/LegalDocumentPage';
import { buildPageMetadata } from '../../../lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata('fr', 'privacy');

export default function PrivacyPage() {
  return <LegalDocumentPage locale="fr" document="privacy" />;
}
