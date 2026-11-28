import type { ProjectBlock, ProjectContent } from '../../types';

export type TranslatedProject = {
  title: string;
  summary: string;
  lead: string;
  sections: readonly {
    title: string;
    blocks: readonly (string | readonly string[] | { placement: string; alt: string; caption?: string })[];
  }[];
};

export function translateProject(source: ProjectContent, copy: TranslatedProject): ProjectContent {
  if (source.sections.length !== copy.sections.length) throw new Error('Project section translation is incomplete');
  return {
    title: copy.title,
    summary: copy.summary,
    lead: copy.lead,
    sections: source.sections.map((section, sectionIndex) => {
      const translated = copy.sections[sectionIndex];
      if (section.blocks.length !== translated.blocks.length) throw new Error(`Project block translation is incomplete: ${section.id}`);
      return {
        id: section.id,
        title: translated.title,
        blocks: section.blocks.map((block, blockIndex): ProjectBlock => {
          const value = translated.blocks[blockIndex];
          if (block.kind === 'list' && Array.isArray(value) && value.every((item) => typeof item === 'string') && value.length === block.items.length) {
            return { ...block, items: value };
          }
          if ((block.kind === 'paragraph' || block.kind === 'subheading') && typeof value === 'string') {
            return { ...block, text: value };
          }
          if (block.kind === 'media' && typeof value === 'object' && value !== null && !Array.isArray(value) && 'placement' in value && 'alt' in value) {
            return { ...block, media: { ...block.media, placement: value.placement, alt: value.alt, ...(value.caption ? { caption: value.caption } : {}) } };
          }
          throw new Error(`Project block translation kind mismatch: ${section.id}:${blockIndex}`);
        }),
      };
    }),
  };
}
