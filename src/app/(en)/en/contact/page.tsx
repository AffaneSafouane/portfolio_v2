import type { Metadata } from 'next';
import TurnstileContact from '../../../../components/TurnstileContact';
import { getDictionary } from '../../../../lib/i18n';
import { buildPageMetadata } from '../../../../lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata('en', 'contact');

export default function ContactPage() {
  return <TurnstileContact siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ''} copy={getDictionary('en').contact} locale="en" />;
}
