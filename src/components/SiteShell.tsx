import type { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import { getDictionary } from '../lib/i18n';
import type { Locale } from '../lib/i18n/types';

export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const labels = getDictionary(locale).nav;
  return <div className="relative flex min-h-screen w-full flex-col">
    <Header locale={locale} labels={labels} />
    <main className="flex-grow">{children}</main>
    <Footer locale={locale} />
  </div>;
}
