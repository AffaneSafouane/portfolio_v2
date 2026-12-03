import type { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';
import { getDictionary } from '../lib/i18n';
import type { Locale } from '../lib/i18n/types';

export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const labels = getDictionary(locale).nav;
  return <div className="relative flex min-h-screen w-full flex-col">
    <a href="#main-content" className="fixed left-1.5 top-4 z-[100] inline-flex min-h-11 -translate-y-24 items-center justify-center whitespace-nowrap rounded border-2 border-[#F4F4F8] bg-accent-gold px-3.5 py-2.5 font-ui text-xs tracking-normal text-console focus-visible:translate-y-0 focus-visible:outline-[#F4F4F8] max-[359px]:px-2.5 min-[375px]:min-w-[215px] sm:left-4 sm:min-w-[265px] sm:text-sm">{locale === 'fr' ? 'Aller au contenu' : 'Skip to content'}</a>
    <Header locale={locale} labels={labels} />
    <main id="main-content" tabIndex={-1} className="flex-grow">{children}</main>
    <Footer locale={locale} />
  </div>;
}
