'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';
import { pathFor } from '../lib/i18n/routing';
import type { Dictionary, Locale, PageId } from '../lib/i18n/types';
import { LanguageSwitcher } from './LanguageSwitcher';

type Props = { locale: Locale; labels: Dictionary['nav'] };

export default function Header({ locale, labels }: Props) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: labels.home },
    { id: 'projects', label: labels.projects },
    { id: 'experiences', label: labels.experiences },
    { id: 'tech-monitoring', label: labels.monitoring },
    { id: 'contact', label: labels.contact },
  ];

  useEffect(() => { setMobileMenuOpen(false); }, [pathname]);
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setMobileMenuOpen(false); };
    document.addEventListener('keydown', onEscape);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener('keydown', onEscape); };
  }, [mobileMenuOpen]);

  const active = (id: PageId) => {
    const href = pathFor(locale, id);
    return pathname === href || (id === 'projects' && pathname.startsWith(`${href}/`));
  };

  return (
    <header className="sticky top-0 z-50 border-b border-gray-800 bg-background-dark/90 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href={pathFor(locale, 'home')} aria-label={labels.homeAria} className="flex items-center gap-2">
            <span className="relative h-10 w-10"><Image src="/static/img/logo.png" alt="" fill className="object-contain" sizes="40px" priority /></span>
            <span className="text-xl font-bold text-white">Portfolio</span>
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map(({ id, label }) => <Link key={id} href={pathFor(locale, id)} aria-current={active(id) ? 'page' : undefined} className="text-sm text-gray-300 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary aria-[current=page]:font-semibold aria-[current=page]:text-white">{label}</Link>)}
          </nav>
          <div className="hidden md:block"><LanguageSwitcher locale={locale} label={labels.language} french={labels.french} english={labels.english} /></div>
          <LanguageSwitcher locale={locale} label={labels.language} french={labels.french} english={labels.english} compact />
          <button type="button" onClick={() => setMobileMenuOpen((open) => !open)} className="rounded p-2 text-gray-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary md:hidden" aria-label={mobileMenuOpen ? labels.closeMenu : labels.openMenu} aria-expanded={mobileMenuOpen} aria-controls="mobile-menu">
            {mobileMenuOpen ? <HiX className="h-6 w-6" aria-hidden="true" /> : <HiMenu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>
      {mobileMenuOpen && (
        <div id="mobile-menu" className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-gray-700 bg-gray-800 px-4 py-4 shadow-lg md:hidden">
          <nav aria-label={labels.mobileMenu} className="container mx-auto flex flex-col gap-2">
            {navLinks.map(({ id, label }) => <Link key={id} href={pathFor(locale, id)} onClick={() => setMobileMenuOpen(false)} aria-current={active(id) ? 'page' : undefined} className="rounded px-4 py-3 text-gray-200 hover:bg-gray-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary aria-[current=page]:bg-gray-700">{label}</Link>)}
          </nav>
        </div>
      )}
    </header>
  );
}
