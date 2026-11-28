import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { SiteShell } from '../../components/SiteShell';
import { getDictionary } from '../../lib/i18n';
import '../globals.css';

const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '700', '900'], variable: '--font-inter', display: 'swap' });
const copy = getDictionary('fr').metadata;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: copy.defaultTitle, template: copy.template },
  description: copy.description,
  keywords: [...copy.keywords],
  authors: [{ name: 'Affane Safouane' }],
  openGraph: { type: 'website', locale: copy.ogLocale, url: process.env.NEXT_PUBLIC_SITE_URL, siteName: 'Portfolio' },
  robots: { index: true, follow: true },
};

export default function FrLayout({ children }: { children: React.ReactNode }) {
  return <html lang="fr" className={`dark ${inter.className}`}><body className="bg-background-light text-gray-800 dark:bg-background-dark dark:text-gray-200"><SiteShell locale="fr">{children}</SiteShell></body></html>;
}
