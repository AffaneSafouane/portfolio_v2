import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { getClientInterventions, getHomeExperiences, getInternships } from '../../lib/experiences/catalog';
import { ClientInterventionCard } from './ClientInterventionCard';
import { HomeExperiencePreview } from './HomeExperiencePreview';
import { InternshipTimeline } from './InternshipTimeline';

describe('English experience views', () => {
  it('keeps the client anchor and opens its localized case study in a new tab', () => {
    const html = renderToStaticMarkup(<ClientInterventionCard entry={getClientInterventions('en')[0]} locale="en" />);
    expect(html).toContain('id="le-28-production"');
    expect(html).toContain('>Responsibilities and approach<');
    expect(html).toContain('>Highlights<');
    const caseStudy = html.match(/<a\b[^>]*href="\/en\/projects\/le-28"[^>]*>/)?.[0] ?? '';
    expect(caseStudy).toContain('target="_blank"');
    expect(caseStudy).toContain('rel="noopener noreferrer"');
    expect(html).not.toMatch(/[—–]/);
  });

  it('preserves the home preview fragment in English and the same tab', () => {
    const html = renderToStaticMarkup(<HomeExperiencePreview entry={getHomeExperiences('en')[0]} locale="en" />);
    expect(html).toContain('href="/en/experiences#le-28-production"');
    expect(html).toContain('Production maintenance');
    expect(html).toContain('aria-label="View experience Le 28 - production maintenance"');
    expect(html).not.toContain('target="_blank"');
  });

  it('formats internship dates in English while retaining their ISO values and case-study behavior', () => {
    const html = renderToStaticMarkup(<InternshipTimeline entries={getInternships('en')} locale="en" />);
    expect(html).toMatch(/datetime="2026-07-13"/i);
    expect(html).toMatch(/datetime="2026-09-04"/i);
    expect(html).toContain('July 13');
    expect(html).toContain('September 4, 2026');
    expect(html).toContain('BTS SIO internship');
    expect(html).toContain('remote');
    expect(html).toContain('June 3</time> - <time dateTime="2024-06-28">June 28, 2024');
    const caseStudy = html.match(/<a\b[^>]*href="\/en\/projects\/gestimmo"[^>]*>/)?.[0] ?? '';
    expect(caseStudy).toContain('target="_blank"');
    expect(caseStudy).toContain('rel="noopener noreferrer"');
    expect(html).not.toMatch(/[—–]/);
  });
});
