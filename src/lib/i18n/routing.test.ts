import { describe, expect, it } from 'vitest';
import { getLocalizedPath, pathFor, projectPath } from './routing';

describe('localized routes', () => {
  it.each([
    ['home', '/', '/en'],
    ['projects', '/projects', '/en/projects'],
    ['experiences', '/experiences', '/en/experiences'],
    ['tech-monitoring', '/tech-monitoring', '/en/tech-monitoring'],
    ['contact', '/contact', '/en/contact'],
    ['legal', '/mentions-legales', '/en/legal'],
    ['privacy', '/confidentialite', '/en/privacy'],
  ] as const)('maps %s both ways', (id, fr, en) => {
    expect(pathFor('fr', id)).toBe(fr);
    expect(pathFor('en', id)).toBe(en);
    expect(getLocalizedPath(fr, 'en')).toBe(en);
    expect(getLocalizedPath(en, 'fr')).toBe(fr);
  });

  it('keeps published project slugs and experience fragments', () => {
    expect(projectPath('en', 'gestimmo')).toBe('/en/projects/gestimmo');
    expect(getLocalizedPath('/projects/gestimmo', 'en')).toBe('/en/projects/gestimmo');
    expect(getLocalizedPath('/en/projects/le-28', 'fr')).toBe('/projects/le-28');
    expect(getLocalizedPath('/experiences', 'en', '#sci-dine-stage')).toBe('/en/experiences#sci-dine-stage');
  });

  it('falls back to the target home for unknown paths and slugs', () => {
    expect(getLocalizedPath('/projects/draft', 'en', '#objective')).toBe('/en');
    expect(getLocalizedPath('/en/missing', 'fr')).toBe('/');
  });
});
