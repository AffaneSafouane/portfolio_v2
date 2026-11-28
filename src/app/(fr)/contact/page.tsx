import type { Metadata } from 'next';
import TurnstileContact from '../../../components/TurnstileContact';
import { getDictionary } from '../../../lib/i18n';

export const metadata: Metadata = getDictionary('fr').metadata.pages.contact;

export default function ContactPage() {
  return <TurnstileContact siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ''} copy={getDictionary('fr').contact} locale="fr" />;
}
