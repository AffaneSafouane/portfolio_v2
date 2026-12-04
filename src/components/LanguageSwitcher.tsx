'use client';

import { usePathname } from 'next/navigation';
import { getLocalizedPath } from '../lib/i18n/routing';
import type { Locale } from '../lib/i18n/types';

export function LanguageSwitcher({ locale, label, french, english, compact = false }: { locale: Locale; label: string; french: string; english: string; compact?: boolean }) {
  const pathname = usePathname();
  const languages: { locale: Locale; name: string }[] = [{ locale: 'fr', name: french }, { locale: 'en', name: english }];
  return (
    <nav aria-label={label} className={compact ? 'ml-auto flex items-center gap-0 text-sm lg:hidden' : 'flex items-center gap-1 text-sm'}>
      {languages.map((language) => (
        <a
          key={language.locale}
          href={getLocalizedPath(pathname, language.locale)}
          aria-label={compact ? language.name : undefined}
          aria-current={locale === language.locale ? 'page' : undefined}
          onClick={(event) => { event.currentTarget.href = getLocalizedPath(pathname, language.locale, window.location.hash); }}
          className="ui-text flex min-h-11 min-w-11 items-center justify-center rounded px-2 text-base text-foreground hover:bg-surface hover:text-accent-gold aria-[current=page]:border-b-2 aria-[current=page]:border-accent-red aria-[current=page]:font-bold aria-[current=page]:text-accent-red"
        >{compact ? language.locale.toUpperCase() : language.name}</a>
      ))}
    </nav>
  );
}
