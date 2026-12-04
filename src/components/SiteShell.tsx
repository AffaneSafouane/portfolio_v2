import type { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import { getDictionary } from '../lib/i18n';
import type { Locale } from '../lib/i18n/types';

export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const labels = getDictionary(locale).nav;
  return <div className="relative flex min-h-screen w-full flex-col">
    <a href="#main-content" className="skip-link fixed left-1.5 top-[4.75rem] z-[100] inline-flex min-h-11 max-w-[calc(100vw-0.75rem)] -translate-y-48 items-center justify-center rounded border border-[#D7D7E3] bg-accent-gold px-3.5 py-2.5 text-console focus-visible:translate-y-0 focus-visible:outline-[#D7D7E3] sm:left-4">{locale === 'fr' ? 'Aller au contenu' : 'Skip to content'}</a>
    <Header locale={locale} labels={labels} />
    <main id="main-content" tabIndex={-1} className="flex-grow">{children}</main>
    <Footer locale={locale} />
  </div>;
}
