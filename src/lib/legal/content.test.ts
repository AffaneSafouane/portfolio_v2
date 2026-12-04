import { describe, expect, it } from 'vitest';
import { legalConfig } from './config';
import { getLegalContent } from './content';

function words(document: ReturnType<typeof getLegalContent>['notice']): string {
  return JSON.stringify(document);
}

describe('bilingual legal content', () => {
  it('keeps document structure and dates aligned across languages', () => {
    const fr = getLegalContent('fr');
    const en = getLegalContent('en');
    expect(fr.notice.sections.map((section) => section.id)).toEqual(en.notice.sections.map((section) => section.id));
    expect(fr.privacy.sections.map((section) => section.id)).toEqual(en.privacy.sections.map((section) => section.id));
    expect(fr.notice.sections.map((section) => section.id)).toEqual([
      'editeur', 'publication', 'hebergement', 'contact', 'propriete-intellectuelle', 'donnees-personnelles',
    ]);
    expect(fr.privacy.sections.map((section) => section.id)).toEqual([
      'responsable', 'donnees', 'finalites', 'prestataires', 'transferts', 'durees', 'traceurs', 'droits',
    ]);
    expect(fr.notice.updatedAt).toBe('2026-12-02');
    expect(en.notice.updatedAt).toBe('2026-12-02');
    expect(en.privacy.updatedAt).toBe('2026-11-27');
  });

  it('describes the published logo and avatar without naming removed placeholders', () => {
    for (const locale of ['fr', 'en'] as const) {
      const notice = words(getLegalContent(locale).notice);
      expect(notice).not.toMatch(/illustration d’accueil|homepage illustration|logo actuel|current logo|monogramme|monogram|cadre graphique|graphic frame/);
      expect(notice).toContain(locale === 'fr' ? 'logo pixel art' : 'pixel art logo');
      expect(notice).toContain(locale === 'fr' ? 'avatar pixel art' : 'pixel art avatar');
      expect(notice).toContain(locale === 'fr' ? 'tiers' : 'third-party');
    }
  });

  it('preserves French legal concepts and existing provider facts in English', () => {
    const en = getLegalContent('en');
    const copy = JSON.stringify(en);
    expect(copy).toContain('Entrepreneur Individuel (EI)');
    expect(copy).toContain('individual entrepreneur');
    expect(copy).toContain('franchise en base de TVA');
    expect(copy).toContain('293 B');
    expect(copy).toContain('CNIL');
    expect(copy).toContain(legalConfig.editor.siret);
    expect(copy).toContain(legalConfig.host.name);
    expect(copy).toContain(legalConfig.upstash.region);
    expect(copy).toContain('12 months');
    expect(copy).toContain('30 days');
    expect(copy).toContain('Paris');
    expect(copy).toContain('planned');
    expect(copy).not.toMatch(/[—–]/);
  });

  it('keeps external links secure and legal cross-links routed by page id', () => {
    const en = getLegalContent('en');
    const copy = words(en.notice) + words(en.privacy);
    expect(copy).toContain('"page":"privacy"');
    expect(copy).toContain('"page":"legal"');
    expect(copy).toContain(legalConfig.host.contactUrl);
    expect(copy).toContain('"newTab":true');
  });
});
