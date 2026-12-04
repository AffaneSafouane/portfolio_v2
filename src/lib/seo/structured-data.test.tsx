import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { HomePage } from '../../components/pages/HomePage';
import { ProjectCaseStudy } from '../../components/projects/ProjectCaseStudy';
import { getPublicProjects } from '../projects/catalog';
import { getProjectContent } from '../projects/content';
import { siteUrl } from '../monitoring/siteUrl';
import { JsonLd } from '../../components/seo/JsonLd';

function structuredData(html: string): Record<string, unknown>[] {
  return [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .map((match) => JSON.parse(match[1]) as Record<string, unknown>);
}

describe('structured data on localized content', () => {
  it('uses one stable Person identifier for both languages', () => {
    const french = structuredData(renderToStaticMarkup(<HomePage locale="fr" />))[0];
    const english = structuredData(renderToStaticMarkup(<HomePage locale="en" />))[0];
    expect(french['@id']).toBe(english['@id']);
    expect(String(french['@id'])).toContain('/#person');
  });

  it('escapes markup that could close the JSON-LD script', () => {
    const html = renderToStaticMarkup(<JsonLd data={{ name: '</script><script>alert(1)</script>' }} />);
    expect(html).not.toContain('</script><script>');
    expect(html).toContain('\\u003c/script>');
  });

  it.each(['fr', 'en'] as const)('describes the author on the %s homepage', (locale) => {
    const data = structuredData(renderToStaticMarkup(<HomePage locale={locale} />));
    expect(data).toHaveLength(1);
    expect(data[0]).toMatchObject({
      '@type': 'Person',
      name: 'Safouane Affane',
      url: `${siteUrl().origin}${locale === 'fr' ? '/' : '/en'}`,
      sameAs: expect.arrayContaining(['https://github.com/AffaneSafouane', 'https://www.linkedin.com/in/safouane-affane-9ab182330/']),
    });
    expect(data[0]).not.toHaveProperty('telephone');
    expect(data[0]).not.toHaveProperty('address');
  });

  it.each(['fr', 'en'] as const)('describes all six %s case studies as CreativeWork', (locale) => {
    for (const project of getPublicProjects()) {
      const content = getProjectContent(project.id, locale);
      const data = structuredData(renderToStaticMarkup(<ProjectCaseStudy project={project} content={content} locale={locale} />));
      expect(data).toHaveLength(1);
      expect(data[0]).toMatchObject({
        '@type': 'CreativeWork',
        name: content.title,
        description: content.summary,
        inLanguage: locale,
        genre: locale === 'fr' ? 'Étude de cas' : 'Case study',
        url: expect.stringContaining(`/projects/${project.slug}`),
      });
      expect(data[0]).not.toHaveProperty('offers');
      expect(data[0]).not.toHaveProperty('aggregateRating');
    }
  });
});
