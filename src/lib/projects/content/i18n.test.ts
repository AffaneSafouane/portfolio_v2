import { describe, expect, it } from 'vitest';
import { getPublicProjects, getProjectCover } from '../catalog';
import { getProjectContent } from './index';
import type { ProjectBlock } from '../types';

function media(blocks: readonly ProjectBlock[]) {
  return blocks.filter((block) => block.kind === 'media').map((block) => block.media);
}

describe('bilingual project case studies', () => {
  it('publishes complete English copy for every public project without changing its structure or media', () => {
    for (const project of getPublicProjects()) {
      const fr = getProjectContent(project.id);
      const en = getProjectContent(project.id, 'en');
      expect(en.title).not.toBe(fr.title);
      expect(en.summary).not.toBe(fr.summary);
      expect(en.lead).not.toBe(fr.lead);
      expect(en.sections.map(({ id }) => id)).toEqual(fr.sections.map(({ id }) => id));
      expect(en.sections.map(({ blocks }) => blocks.length)).toEqual(fr.sections.map(({ blocks }) => blocks.length));

      for (const [index, section] of en.sections.entries()) {
        const french = fr.sections[index];
        expect(section.title).not.toBe(french.title);
        for (const [blockIndex, block] of section.blocks.entries()) {
          const old = french.blocks[blockIndex];
          expect(block.kind).toBe(old.kind);
          if (block.kind === 'paragraph' || block.kind === 'subheading') {
            expect(block.text.trim().length).toBeGreaterThan(10);
            expect(block.text).not.toMatch(/[—–]/);
          }
          if (block.kind === 'list') {
            expect(block.items.length).toBe((old as Extract<ProjectBlock, { kind: 'list' }>).items.length);
            expect(block.items.every((item) => item.trim().length > 10 && !/[—–]/.test(item))).toBe(true);
          }
        }
        const oldMedia = media(french.blocks);
        const newMedia = media(section.blocks);
        expect(newMedia.map(({ src, shape, width, height }) => ({ src, shape, width, height }))).toEqual(
          oldMedia.map(({ src, shape, width, height }) => ({ src, shape, width, height })),
        );
        newMedia.forEach((item, mediaIndex) => {
          expect(item.alt).not.toBe(oldMedia[mediaIndex].alt);
          expect(item.placement).not.toBe(oldMedia[mediaIndex].placement);
        });
      }
    }
  });

  it('localizes cover descriptions without changing public asset paths', () => {
    for (const project of getPublicProjects()) {
      const fr = getProjectCover(project);
      const en = getProjectCover(project, 'en');
      expect(en?.src).toBe(fr?.src);
      expect(en?.width).toBe(fr?.width);
      expect(en?.height).toBe(fr?.height);
      expect(en?.alt).not.toBe(fr?.alt);
      expect(en?.placement).not.toBe(fr?.placement);
      expect(en?.alt).not.toMatch(/[—–]/);
    }
  });
});
