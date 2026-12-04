import type { Metadata } from 'next';
import { getDictionary } from '../i18n';
import { pathFor, projectPath } from '../i18n/routing';
import type { Locale, PageId } from '../i18n/types';
import type { Project } from '../projects/types';
import { getProjectContent } from '../projects/content';
import { absoluteUrl } from './siteUrl';

export function languageAlternates(frenchPath: string, englishPath: string) {
  const fr = absoluteUrl(frenchPath);
  return { fr, en: absoluteUrl(englishPath), 'x-default': fr };
}

function commonMetadata(locale: Locale, path: string, frenchPath: string, englishPath: string, title: string, description: string): Metadata {
  const url = absoluteUrl(path);
  const dictionary = getDictionary(locale);
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: languageAlternates(frenchPath, englishPath),
      types: {
        'application/rss+xml': [{ url: absoluteUrl(locale === 'fr' ? '/feed.xml' : '/en/feed.xml'), title: dictionary.feed.title }],
      },
    },
    openGraph: {
      type: 'website',
      locale: dictionary.metadata.ogLocale,
      siteName: 'Safouane Affane',
      title,
      description,
      url,
    },
    twitter: { card: 'summary', title, description },
  };
}

export function buildPageMetadata(locale: Locale, page: PageId): Metadata {
  const dictionary = getDictionary(locale);
  const copy = dictionary.metadata.pages[page];
  const title = page === 'home' ? copy.title : `${copy.title} | Safouane Affane`;
  return commonMetadata(locale, pathFor(locale, page), pathFor('fr', page), pathFor('en', page), title, copy.description);
}

export function buildProjectMetadata(locale: Locale, project: Project): Metadata {
  const content = getProjectContent(project.id, locale);
  return commonMetadata(
    locale,
    projectPath(locale, project.slug),
    projectPath('fr', project.slug),
    projectPath('en', project.slug),
    `${content.title} | Safouane Affane`,
    content.summary,
  );
}
