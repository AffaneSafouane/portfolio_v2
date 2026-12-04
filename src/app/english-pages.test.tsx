import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Home from './(en)/en/page';
import Projects from './(en)/en/projects/page';
import Experiences from './(en)/en/experiences/page';
import Legal from './(en)/en/legal/page';
import Privacy from './(en)/en/privacy/page';
import { generateMetadata, generateStaticParams } from './(en)/en/projects/[slug]/page';

describe('English routes', () => {
  it('connects the homepage to the English projects and experience anchors', () => {
    const html = renderToStaticMarkup(<Home />);
    expect(html).toContain('Full-stack developer');
    expect(html).toContain('href="/en/projects"');
    expect(html).toContain('href="/en/experiences#sci-dine-stage"');
  });

  it('lists six public case studies and preserves their slugs', () => {
    const html = renderToStaticMarkup(<Projects />);
    expect((html.match(/href="\/en\/projects\/[^\"]+"/g) ?? [])).toHaveLength(6);
    expect(html).toContain('href="/en/projects/gestimmo"');
    expect(html).toContain('Read case study');
  });

  it('renders all experience anchors and localized case-study links', () => {
    const html = renderToStaticMarkup(<Experiences />);
    expect(html).toContain('>Experience</h1>');
    expect(html).toContain('Client work, production maintenance and internships.');
    expect(html).toContain('id="sarl-james-stage"');
    expect(html).toContain('href="/en/projects/le-28"');
    expect(html).toContain('href="/en/projects/gestimmo"');
    expect(html).not.toMatch(/[—–]/);
  });

  it('exposes both legal documents with their cross-links', () => {
    const legal = renderToStaticMarkup(<Legal />);
    const privacy = renderToStaticMarkup(<Privacy />);
    expect(legal).toContain('French small-business VAT exemption');
    expect(legal).toContain('href="/en/privacy"');
    expect(privacy).toContain('href="/en/legal"');
    expect(privacy).toContain('French Data Protection Authority');
  });

  it('pre-renders the same public slugs with English project metadata', async () => {
    expect(generateStaticParams()).toHaveLength(6);
    const metadata = await generateMetadata({ params: Promise.resolve({ slug: 'gestimmo' }) });
    expect(metadata.title).toMatchObject({ absolute: expect.stringContaining('GestImmo') });
    expect(metadata.description).toMatch(/rental|property/i);
  });
});
