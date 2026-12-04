import type { MetadataRoute } from 'next';
import { pageIds, pathFor, projectPath } from '../lib/i18n/routing';
import { getPublicProjects } from '../lib/projects/catalog';
import { languageAlternates } from '../lib/seo/metadata';
import { absoluteUrl } from '../lib/seo/siteUrl';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = pageIds.flatMap((page) => {
    const fr = pathFor('fr', page);
    const en = pathFor('en', page);
    const alternates = { languages: languageAlternates(fr, en) };
    return [{ url: absoluteUrl(fr), alternates }, { url: absoluteUrl(en), alternates }];
  });
  const projects = getPublicProjects().flatMap((project) => {
    const fr = projectPath('fr', project.slug);
    const en = projectPath('en', project.slug);
    const alternates = { languages: languageAlternates(fr, en) };
    return [{ url: absoluteUrl(fr), alternates }, { url: absoluteUrl(en), alternates }];
  });
  return [...pages, ...projects];
}
