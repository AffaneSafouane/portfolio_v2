import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { LegalDocumentPage } from './LegalDocumentPage';

function anchorFor(html: string, href: string): string | undefined {
  return (html.match(/<a\b[^>]*>/g) ?? []).find((anchor) => anchor.includes(`href="${href}"`));
}

function expectSafeNewTab(html: string, href: string): void {
  const anchor = anchorFor(html, href);
  expect(anchor).toContain('target="_blank"');
  expect(anchor).toContain('rel="noopener noreferrer"');
}

describe('shared legal document page', () => {
  it('renders the French legal notice with a navigable table of contents and safe links', () => {
    const html = renderToStaticMarkup(<LegalDocumentPage locale="fr" document="notice" />);
    expect(html).toContain('href="#editeur"');
    expect(html).toContain('dateTime="2026-11-27"');
    expect(html).toContain('id="editeur"');
    expect(html).toContain('27 novembre 2026');
    expect(html).toContain('13113083300018');
    expectSafeNewTab(html, '/confidentialite');
    expectSafeNewTab(html, 'https://vercel.com/contact');
    expect(html).not.toMatch(/[—–]/);
  });

  it('renders the English privacy policy with every legal section and original facts', () => {
    const html = renderToStaticMarkup(<LegalDocumentPage locale="en" document="privacy" />);
    for (const id of ['responsable', 'donnees', 'finalites', 'prestataires', 'transferts', 'durees', 'traceurs', 'droits']) {
      expect(html).toContain(`id="${id}"`);
    }
    expect(html).toContain('Privacy policy');
    expect(html).toContain('November 27, 2026');
    expect(html).toContain('Entrepreneur Individuel (EI)');
    expect(html).toContain('eu-west-1');
    expect(html).toContain('12 months');
    expect(html).toContain('30 days');
    expectSafeNewTab(html, '/en/legal');
    expectSafeNewTab(html, 'https://www.cnil.fr/fr/plaintes');
    expect(html).not.toMatch(/[—–]/);
  });
});
