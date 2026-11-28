import type { Metadata } from 'next';
import { LegalDocumentPage } from '../../../../components/legal/LegalDocumentPage';
import { getDictionary } from '../../../../lib/i18n';

export const metadata: Metadata = getDictionary('en').metadata.pages.legal;

export default function LegalNoticePage() {
  return <LegalDocumentPage locale="en" document="notice" />;
}
