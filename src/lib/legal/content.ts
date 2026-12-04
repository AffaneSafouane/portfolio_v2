import { legalContentEn } from './content.en';
import { legalContentFr } from './content.fr';
import type { LegalContent, LegalLocale } from './content.types';

export type { LegalBlock, LegalContent, LegalDocument, LegalLocale, LegalPart, LegalSection } from './content.types';

export function getLegalContent(locale: LegalLocale): LegalContent {
  return locale === 'en' ? legalContentEn : legalContentFr;
}
