import type { Metadata } from 'next';
import { LegalDocumentPage } from '../../../../components/legal/LegalDocumentPage';
import { buildPageMetadata } from '../../../../lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata('en', 'legal');

export default function LegalNoticePage() {
  return <LegalDocumentPage locale="en" document="notice" />;
}
