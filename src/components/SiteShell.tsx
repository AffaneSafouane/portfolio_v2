import type { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import { getDictionary } from '../lib/i18n';
import type { Locale } from '../lib/i18n/types';

export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const labels = getDictionary(locale).nav;
  return <div className="relative flex min-h-screen w-full flex-col">
    <a href="#main-content" className="fixed left-1.5 top-4 z-[100] inline-flex min-h-11 -translate-y-24 items-center justify-center whitespace-nowrap rounded bg-accent-gold px-2.5 py-2 font-ui text-[10px] tracking-normal text-console focus-visible:translate-y-0 sm:left-4 sm:min-w-[265px] sm:px-4 sm:py-2.5 sm:text-xs">{locale === 'fr' ? 'Aller au contenu' : 'Skip to content'}</a>
    <Header locale={locale} labels={labels} />
    <main id="main-content" tabIndex={-1} className="flex-grow">{children}</main>
    <Footer locale={locale} />
  </div>;
}
