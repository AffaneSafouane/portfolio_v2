import { expect, it } from 'vitest';
import { getMonitoringContent, lastReviewedAt, monitoringReferences, monitoringSections } from './content';

it('translates editorial monitoring copy without changing anchors, sources or date', () => {
  const fr = getMonitoringContent('fr');
  const en = getMonitoringContent('en');
  expect(fr.sections).toEqual(monitoringSections);
  expect(fr.references).toEqual(monitoringReferences);
  expect(en.sections.map((section) => section.id)).toEqual(fr.sections.map((section) => section.id));
  expect(en.references.map((reference) => reference.url)).toEqual(fr.references.map((reference) => reference.url));
  expect(en.lastReviewedAt).toBe(lastReviewedAt);
  expect(en.sections.every((section) => section.title.length > 0 && section.paragraphs.every(Boolean))).toBe(true);
  expect(en.references.every((reference) => reference.kind === 'Primary reference' || reference.kind === 'Additional resource')).toBe(true);
  expect(JSON.stringify(en)).not.toMatch(/[—–]/);
});
