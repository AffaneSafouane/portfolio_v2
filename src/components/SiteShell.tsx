import type { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import { getDictionary } from '../lib/i18n';
import type { Locale } from '../lib/i18n/types';

export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const labels = getDictionary(locale).nav;
  return <div className="relative flex min-h-screen w-full flex-col">
    <a href="#main-content" className="ui-text fixed left-4 top-4 z-[100] -translate-y-24 rounded bg-accent-gold px-4 py-3 text-console focus:translate-y-0">{locale === 'fr' ? 'Aller au contenu' : 'Skip to content'}</a>
    <Header locale={locale} labels={labels} />
    <main id="main-content" tabIndex={-1} className="flex-grow">{children}</main>
    <Footer locale={locale} />
  </div>;
}
