import { describe, expect, it } from 'vitest';
import { getCaseStudyPath, getClientInterventions, getHomeExperiences, getInternships } from './catalog';

describe('expériences professionnelles', () => {
  it('sépare les interventions et classe les stages du plus récent au plus ancien', () => {
    expect(getClientInterventions().map((item) => [item.id, item.sinceMonth])).toEqual([
      ['le-28-production', '2026-10'],
      ['dt-compagnie-production', '2026-09'],
    ]);
    expect(getInternships().map((item) => [item.id, item.startDate, item.endDate])).toEqual([
      ['sci-dine-stage', '2026-07-13', '2026-09-04'],
      ['dt-compagnie-stage', '2026-02-23', '2026-05-29'],
      ['sarl-james-stage', '2025-01-27', '2025-03-21'],
      ['spie-ics-stage', '2024-06-03', '2024-06-28'],
    ]);
  });

  it('fournit quatre aperçus rédigés depuis la même source', () => {
    const entries = getHomeExperiences();
    expect(entries.map((item) => item.id)).toEqual([
      'le-28-production',
      'dt-compagnie-production',
      'sci-dine-stage',
      'dt-compagnie-stage',
    ]);
    expect(entries.every((item) => item.homeSummary.trim().length > 0)).toBe(true);
    expect(new Set(entries.map((item) => item.id)).size).toBe(4);
  });

  it('conserve des séparateurs simples dans les libellés des expériences', () => {
    const entries = [...getClientInterventions(), ...getInternships()];
    for (const entry of entries) {
      expect(`${entry.organization} ${entry.role} ${entry.periodLabel}`).not.toMatch(/[—–]/);
    }
  });

  it('résout seulement les études de cas publiques associées', () => {
    expect(getCaseStudyPath('le-28')).toBe('/projects/le-28');
    expect(getCaseStudyPath('dt-compagnie')).toBe('/projects/dt-compagnie');
    expect(getCaseStudyPath('gestimmo')).toBe('/projects/gestimmo');
    expect(getCaseStudyPath()).toBeNull();
    expect(getInternships().find((item) => item.id === 'sarl-james-stage')?.projectId).toBeUndefined();
    expect(getInternships().find((item) => item.id === 'spie-ics-stage')?.projectId).toBeUndefined();
  });

  it('documente six parcours avec des faits professionnels concrets', () => {
    const entries = [...getClientInterventions(), ...getInternships()];
    expect(entries).toHaveLength(6);
    expect(entries.every((entry) => entry.highlights.length >= 4)).toBe(true);
    expect(entries.every((entry) => entry.highlights.every((highlight) => highlight.trim().length > 0))).toBe(true);

    const le28 = entries.find((entry) => entry.id === 'le-28-production');
    expect(le28?.responsibilityAndMethod).toContain('autonomie au gérant');
    expect(le28?.responsibilityAndMethod).not.toContain('recentré');
    expect(le28?.highlights.join(' ')).toContain('notifications web et mobile');

    const dtProduction = entries.find((entry) => entry.id === 'dt-compagnie-production');
    expect(dtProduction?.highlights.join(' ')).toContain('Mondial Relay');
    expect(dtProduction?.highlights.join(' ')).toContain('remboursements Stripe');
    expect(dtProduction?.highlights.join(' ')).toContain('non-régression');

    const spie = entries.find((entry) => entry.id === 'spie-ics-stage');
    expect(spie?.responsibilityAndMethod).toContain('élections européennes');
  });

  it('localise les six récits sans modifier les faits et les quatre aperçus', () => {
    const french = [...getClientInterventions(), ...getInternships()];
    const english = [...getClientInterventions('en'), ...getInternships('en')];
    expect(english.map(({ id, kind, organization, projectId }) => ({ id, kind, organization, projectId })))
      .toEqual(french.map(({ id, kind, organization, projectId }) => ({ id, kind, organization, projectId })));
    expect(getHomeExperiences('en').map((entry) => entry.id)).toEqual(getHomeExperiences().map((entry) => entry.id));
    expect(english[0].context).toContain('Villejuif');
    expect(english[0].role).toBe('Web developer - client delivery and maintenance');
    expect(english.find((entry) => entry.id === 'spie-ics-stage')?.responsibilityAndMethod).toContain('150 workstations');

    for (const entry of english) {
      expect(entry.context.length).toBeGreaterThan(50);
      expect(entry.responsibilityAndMethod.length).toBeGreaterThan(50);
      expect(entry.outcome.length).toBeGreaterThan(25);
      expect(entry.highlights.length).toBeGreaterThanOrEqual(4);
      expect(entry.highlights.every((item) => item.trim().length > 20)).toBe(true);
      expect([entry.role, entry.periodLabel, entry.context, entry.responsibilityAndMethod, entry.outcome, ...entry.highlights, entry.homeSummary ?? '', entry.projectLinkLabel ?? ''].join(' ')).not.toMatch(/[—–]/);
    }
    expect(getHomeExperiences('en').every((entry) => entry.homeSummary.trim().length > 40)).toBe(true);
  });

  it('localise les liens des trois études de cas et garde SARL JAMES autonome', () => {
    expect(getCaseStudyPath('le-28', 'en')).toBe('/en/projects/le-28');
    expect(getCaseStudyPath('dt-compagnie', 'en')).toBe('/en/projects/dt-compagnie');
    expect(getCaseStudyPath('gestimmo', 'en')).toBe('/en/projects/gestimmo');
    expect(getCaseStudyPath(undefined, 'en')).toBeNull();
    const james = getInternships('en').find((item) => item.id === 'sarl-james-stage');
    expect(james?.projectId).toBeUndefined();
    expect(james?.context).not.toContain('GestImmo');
  });
});
