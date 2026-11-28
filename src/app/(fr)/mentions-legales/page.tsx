import type { Metadata } from 'next';
import { LegalDocumentPage } from '../../../components/legal/LegalDocumentPage';
import { getDictionary } from '../../../lib/i18n';

export const metadata: Metadata = getDictionary('fr').metadata.pages.legal;

export default function LegalNoticePage() {
  return <LegalDocumentPage locale="fr" document="notice" />;
}
