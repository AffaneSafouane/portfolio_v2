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
  ['fr', 'Développeur full-stack web et mobile'],
  ['en', 'Full-stack web and mobile developer'],
] as const)('keeps the %s home H1 short with the role as a readable subtitle', (locale, role) => {
  const html = renderToStaticMarkup(<HomePage locale={locale} />);
  const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1];
  expect(heading).toBe('Safouane AFFANE');
  expect(html).toContain(role);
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
  expect(html).toContain('Client work, production maintenance and internships.');
  expect(html).toContain('id="sci-dine-stage"');
  expect(html).toContain('href="/en/projects/gestimmo"');
  const caseStudyLink = html.match(/<a\b[^>]*href="\/en\/projects\/gestimmo"[^>]*>/)?.[0] ?? '';
  expect(caseStudyLink).toContain('target="_blank"');
  expect(caseStudyLink).toContain('rel="noopener noreferrer"');
  expect(html).not.toMatch(/[—–]/);
});

it.each([
  ['fr', 'Expériences', 'Interventions clients, maintenance en production et stages professionnels.'],
  ['en', 'Experience', 'Client work, production maintenance and internships.'],
] as const)('uses a short pixel H1 and descriptive subtitle on the %s experience page', (locale, title, subtitle) => {
  const html = renderToStaticMarkup(<ExperiencesPage locale={locale} />);
  expect(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1]).toBe(title);
  expect(html).toContain(subtitle);
});

it.each([
  ['fr', 'Interventions'],
  ['en', 'Client work'],
] as const)('keeps the %s client-work section title whole with a pixel lead', (locale, lead) => {
  const html = renderToStaticMarkup(<ExperiencesPage locale={locale} />);
  const heading = html.match(/<h2\b[^>]*id="interventions-title"[^>]*>([\s\S]*?)<\/h2>/)?.[1] ?? '';
  expect(heading).toContain(`<span class="pixel-heading-lead">${lead}</span>`);
  expect(heading).toContain(locale === 'fr' ? 'clients et maintenance en production' : 'and production maintenance');
});
