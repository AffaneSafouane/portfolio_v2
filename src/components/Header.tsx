'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';
import { pathFor } from '../lib/i18n/routing';
import { brandAssets } from '../lib/visual-assets';
import type { Dictionary, Locale, PageId } from '../lib/i18n/types';
import { LanguageSwitcher } from './LanguageSwitcher';

type Props = { locale: Locale; labels: Dictionary['nav'] };

export default function Header({ locale, labels }: Props) {
  const pathname = usePathname();
  const [menuState, setMenuState] = useState({ pathname, open: false });
  if (menuState.pathname !== pathname) setMenuState({ pathname, open: false });
  const mobileMenuOpen = menuState.pathname === pathname && menuState.open;
  const mobileMenuButton = useRef<HTMLButtonElement>(null);
  const navLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: labels.home },
    { id: 'projects', label: labels.projects },
    { id: 'experiences', label: labels.experiences },
    { id: 'tech-monitoring', label: labels.monitoring },
    { id: 'contact', label: labels.contact },
  ];

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuState({ pathname, open: false });
        mobileMenuButton.current?.focus();
      }
    };
    document.addEventListener('keydown', onEscape);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener('keydown', onEscape); };
  }, [mobileMenuOpen, pathname]);

  const active = (id: PageId) => {
    const href = pathFor(locale, id);
    return pathname === href || (id === 'projects' && pathname.startsWith(`${href}/`));
  };

  return (
    <header className="sticky top-0 z-50 border-b-2 border-accent-red bg-console/95 backdrop-blur-sm">
      <div className="container mx-auto px-4 pr-2 sm:px-6 lg:px-8">
        <div className="flex min-h-18 items-center justify-between gap-2">
          <Link href={pathFor(locale, 'home')} aria-label={labels.homeAria} className="ui-text flex min-h-11 shrink-0 items-center gap-2 rounded text-foreground hover:text-accent-gold">
            {brandAssets.logo ? <Image src={brandAssets.logo.src} alt="" width={brandAssets.logo.width} height={brandAssets.logo.height} className="h-10 w-10 object-contain [image-rendering:pixelated]" priority /> : <span aria-hidden="true" className="flex size-11 items-center justify-center rounded border-2 border-accent-red bg-surface text-lg text-accent-gold">SA</span>}
            <span className="hidden text-base font-bold sm:inline">Portfolio</span>
          </Link>
          <nav className="hidden items-center gap-1 lg:flex" aria-label={locale === 'fr' ? 'Navigation principale' : 'Primary navigation'}>
            {navLinks.map(({ id, label }) => <Link key={id} href={pathFor(locale, id)} aria-current={active(id) ? 'page' : undefined} className="ui-text flex min-h-11 items-center rounded px-2 text-base text-foreground hover:bg-surface hover:text-accent-gold focus-visible:outline-accent-gold aria-[current=page]:border-b-2 aria-[current=page]:border-accent-red aria-[current=page]:font-bold aria-[current=page]:text-accent-red lg:px-3">{label}</Link>)}
          </nav>
          <div className="hidden lg:block"><LanguageSwitcher locale={locale} label={labels.language} french={labels.french} english={labels.english} /></div>
          <LanguageSwitcher locale={locale} label={labels.language} french={labels.french} english={labels.english} compact />
          <button ref={mobileMenuButton} type="button" onClick={() => setMenuState({ pathname, open: !mobileMenuOpen })} className="flex size-11 items-center justify-center rounded text-foreground hover:bg-surface hover:text-accent-gold lg:hidden" aria-label={mobileMenuOpen ? labels.closeMenu : labels.openMenu} aria-expanded={mobileMenuOpen} aria-controls="mobile-menu">
            {mobileMenuOpen ? <HiX className="h-6 w-6" aria-hidden="true" /> : <HiMenu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>
      {mobileMenuOpen && (
        <div id="mobile-menu" className="max-h-[calc(100vh-4.5rem)] overscroll-contain overflow-y-auto border-t border-surface bg-console px-4 py-4 shadow-lg lg:hidden">
          <nav aria-label={labels.mobileMenu} className="container mx-auto flex flex-col gap-2">
            {navLinks.map(({ id, label }) => <Link key={id} href={pathFor(locale, id)} onClick={() => setMenuState({ pathname, open: false })} aria-current={active(id) ? 'page' : undefined} className="ui-text flex min-h-11 items-center rounded px-4 py-3 text-base text-foreground hover:bg-surface hover:text-accent-gold aria-[current=page]:border-l-4 aria-[current=page]:border-accent-red aria-[current=page]:bg-surface aria-[current=page]:text-accent-red">{label}</Link>)}
          </nav>
        </div>
      )}
    </header>
  );
}
