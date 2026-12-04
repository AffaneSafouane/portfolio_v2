import { getPublicProjects } from '../projects/catalog';
import type { Locale, PageId } from './types';

export const pageIds: readonly PageId[] = ['home', 'projects', 'experiences', 'tech-monitoring', 'contact', 'legal', 'privacy'];

const routes: Record<PageId, Record<Locale, string>> = {
  home: { fr: '/', en: '/en' },
  projects: { fr: '/projects', en: '/en/projects' },
  experiences: { fr: '/experiences', en: '/en/experiences' },
  'tech-monitoring': { fr: '/tech-monitoring', en: '/en/tech-monitoring' },
  contact: { fr: '/contact', en: '/en/contact' },
  legal: { fr: '/mentions-legales', en: '/en/legal' },
  privacy: { fr: '/confidentialite', en: '/en/privacy' },
};

export function pathFor(locale: Locale, page: PageId): string {
  return routes[page][locale];
}

export function projectPath(locale: Locale, slug: string): string {
  return `${pathFor(locale, 'projects')}/${encodeURIComponent(slug)}`;
}

export function getLocalizedPath(pathname: string, targetLocale: Locale, hash = ''): string {
  const normalized = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
  const fragment = /^#[A-Za-z0-9_-]+$/.test(hash) ? hash : '';
  const projectMatch = normalized.match(/^\/(?:en\/)?projects\/([^/]+)$/);
  if (projectMatch) {
    let slug: string;
    try { slug = decodeURIComponent(projectMatch[1]); } catch { return pathFor(targetLocale, 'home'); }
    if (getPublicProjects().some((project) => project.slug === slug)) return projectPath(targetLocale, slug) + fragment;
    return pathFor(targetLocale, 'home');
  }
  for (const page of Object.keys(routes) as PageId[]) {
    if (routes[page].fr === normalized || routes[page].en === normalized) return pathFor(targetLocale, page) + fragment;
  }
  return pathFor(targetLocale, 'home');
}
