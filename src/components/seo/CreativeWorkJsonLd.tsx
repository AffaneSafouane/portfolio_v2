import type { Locale } from '../../lib/i18n/types';
import { pathFor, projectPath } from '../../lib/i18n/routing';
import type { Project, ProjectContent } from '../../lib/projects/types';
import { absoluteUrl } from '../../lib/seo/siteUrl';
import { JsonLd } from './JsonLd';

export function CreativeWorkJsonLd({ locale, project, content }: { locale: Locale; project: Project; content: ProjectContent }) {
  const url = absoluteUrl(projectPath(locale, project.slug));
  return <JsonLd data={{
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': `${url}#creative-work`,
    name: content.title,
    description: content.summary,
    genre: locale === 'fr' ? 'Étude de cas' : 'Case study',
    url,
    inLanguage: locale,
    author: { '@type': 'Person', name: 'Safouane Affane', url: absoluteUrl(pathFor(locale, 'home')) },
  }} />;
}
