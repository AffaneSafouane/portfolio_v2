import type { Metadata, Viewport } from 'next';
import { SiteShell } from '../../components/SiteShell';
import { getDictionary } from '../../lib/i18n';
import { inter, pressStart, silkscreen, vt323 } from '../../lib/fonts';
import { brandAssets } from '../../lib/visual-assets';
import '../globals.css';

const copy = getDictionary('fr').metadata;
export const viewport: Viewport = { themeColor: '#0F0F1B' };

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: copy.defaultTitle, template: copy.template },
  description: copy.description,
  keywords: [...copy.keywords],
  authors: [{ name: 'Affane Safouane' }],
  openGraph: { type: 'website', locale: copy.ogLocale, url: process.env.NEXT_PUBLIC_SITE_URL, siteName: 'Portfolio' },
  robots: { index: true, follow: true },
  icons: { icon: brandAssets.favicon },
};

export default function FrLayout({ children }: { children: React.ReactNode }) {
  return <html lang="fr" className={`${inter.variable} ${pressStart.variable} ${silkscreen.variable} ${vt323.variable}`}><body><SiteShell locale="fr">{children}</SiteShell></body></html>;
}
