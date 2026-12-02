import { renderToStaticMarkup } from 'react-dom/server';
import { expect, it } from 'vitest';
import { HomePage } from './HomePage';
import { ProjectsPage } from './ProjectsPage';
import { ExperiencesPage } from './ExperiencesPage';

it('renders the English home with localized project and experience links', () => {
  const html = renderToStaticMarkup(<HomePage locale="en" />);
  expect(html).toContain('Full-stack developer');
  expect(html).toContain('href="/en/projects"');
  expect(html).toContain('href="/en/experiences#sci-dine-stage"');
  expect(html).not.toMatch(/[—–]/);
});

it.each([
  ['fr', '/static/ressources/CV_AFFANE_Safouane.pdf', 'Consulter le CV', '/static/ressources/Resume_AFFANE_Safouane.pdf'],
  ['en', '/static/ressources/Resume_AFFANE_Safouane.pdf', 'View Resume', '/static/ressources/CV_AFFANE_Safouane.pdf'],
] as const)('shows one safe %s resume link after the about copy', (locale, pdf, label, otherPdf) => {
  const html = renderToStaticMarkup(<HomePage locale={locale} />);
  const about = html.match(/<section id="about"[\s\S]*?<\/section>/)?.[0] ?? '';
  const anchor = about.match(new RegExp(`<a\\b[^>]*href="${pdf.replaceAll('/', '\\/')}"[^>]*>`))?.[0] ?? '';
  expect(anchor).toContain('target="_blank"');
  expect(anchor).toContain('rel="noopener noreferrer"');
  expect(about).toContain(label);
  expect(about).not.toContain(otherPdf);
  expect(about.match(/<a\b/g)).toHaveLength(1);
  expect(html).not.toContain('homepage.jpg');
  expect(html).toContain('avatar-pixel.png');
  expect(html).toMatch(/width="256"[^>]*height="256"/);
  expect(html).not.toContain('border-dashed');
});

it('renders English projects and case-study links', () => {
  const html = renderToStaticMarkup(<ProjectsPage locale="en" />);
  expect(html).toContain('href="/en/projects/gestimmo"');
  expect(html).toContain('Read case study');
  expect(html).not.toContain('Mes projets');
});

it('renders six English experiences with preserved anchors and new-tab case-study links', () => {
  const html = renderToStaticMarkup(<ExperiencesPage locale="en" />);
  expect(html).toContain('Professional experience');
  expect(html).toContain('id="sci-dine-stage"');
  expect(html).toContain('href="/en/projects/gestimmo"');
  const caseStudyLink = html.match(/<a\b[^>]*href="\/en\/projects\/gestimmo"[^>]*>/)?.[0] ?? '';
  expect(caseStudyLink).toContain('target="_blank"');
  expect(caseStudyLink).toContain('rel="noopener noreferrer"');
  expect(html).not.toMatch(/[—–]/);
});
