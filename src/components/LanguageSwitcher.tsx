'use client';

import { usePathname } from 'next/navigation';
import { getLocalizedPath } from '../lib/i18n/routing';
import type { Locale } from '../lib/i18n/types';

export function LanguageSwitcher({ locale, label, french, english, compact = false }: { locale: Locale; label: string; french: string; english: string; compact?: boolean }) {
  const pathname = usePathname();
  const languages: { locale: Locale; name: string }[] = [{ locale: 'fr', name: french }, { locale: 'en', name: english }];
  return (
    <nav aria-label={label} className={compact ? 'flex items-center gap-0 text-sm md:hidden' : 'flex items-center gap-2 text-sm'}>
      {languages.map((language) => (
        <a
          key={language.locale}
          href={getLocalizedPath(pathname, language.locale)}
          aria-label={compact ? language.name : undefined}
          aria-current={locale === language.locale ? 'page' : undefined}
          onClick={(event) => { event.currentTarget.href = getLocalizedPath(pathname, language.locale, window.location.hash); }}
          className="rounded px-2 py-1 text-gray-300 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary aria-[current=page]:font-bold aria-[current=page]:text-white"
        >{compact ? language.locale.toUpperCase() : language.name}</a>
      ))}
    </nav>
  );
}
