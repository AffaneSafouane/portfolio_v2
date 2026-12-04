import type { Metadata } from 'next';
import { LegalDocumentPage } from '../../../../components/legal/LegalDocumentPage';
import { buildPageMetadata } from '../../../../lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata('en', 'privacy');

export default function PrivacyPage() {
  return <LegalDocumentPage locale="en" document="privacy" />;
}
