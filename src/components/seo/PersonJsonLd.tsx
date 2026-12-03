import type { Locale } from '../../lib/i18n/types';
import { pathFor } from '../../lib/i18n/routing';
import { socialProfiles } from '../../lib/profile';
import { absoluteUrl } from '../../lib/seo/siteUrl';
import { JsonLd } from './JsonLd';

export function PersonJsonLd({ locale }: { locale: Locale }) {
  const url = absoluteUrl(pathFor(locale, 'home'));
  return <JsonLd data={{
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': absoluteUrl('/#person'),
    name: 'Safouane Affane',
    url,
    jobTitle: locale === 'fr' ? 'Développeur full-stack web et mobile indépendant' : 'Independent full-stack web and mobile developer',
    sameAs: [socialProfiles.github, socialProfiles.linkedin],
  }} />;
}
