export type LegalLocale = 'fr' | 'en';

export type LegalPart =
  | string
  | { kind: 'strong'; text: string }
  | { kind: 'code'; text: string }
  | { kind: 'link'; label: string; href: string; newTab?: boolean }
  | { kind: 'page-link'; page: 'legal' | 'privacy'; label: string; newTab: true };

export type LegalBlock =
  | { kind: 'paragraph'; parts: readonly LegalPart[] }
  | { kind: 'list'; items: readonly (readonly LegalPart[])[] }
  | { kind: 'definitions'; items: readonly { label: string; value: readonly LegalPart[] }[] };

export type LegalSection = {
  id: string;
  title: string;
  blocks: readonly LegalBlock[];
};

export type LegalDocument = {
  title: string;
  description: string;
  updatedAt: '2026-11-27';
  updatedLabel: string;
  tocLabel: string;
  tocAriaLabel: string;
  intro?: string;
  sections: readonly LegalSection[];
};

export type LegalContent = { notice: LegalDocument; privacy: LegalDocument };
