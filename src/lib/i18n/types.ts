export type Locale = 'fr' | 'en';
export type PageId = 'home' | 'projects' | 'experiences' | 'tech-monitoring' | 'contact' | 'legal' | 'privacy';

export type ContactErrorCode = 'invalid_request' | 'captcha_invalid' | 'captcha_unavailable' | 'delivery_failed' | 'server_unconfigured' | 'rate_limited' | 'duplicate_message';

export type Dictionary = {
  nav: { home: string; projects: string; experiences: string; monitoring: string; contact: string; homeAria: string; openMenu: string; closeMenu: string; mobileMenu: string; language: string; french: string; english: string };
  footer: { description: string; social: string; legalNav: string; legal: string; privacy: string; revealEmail: string };
  home: { job: string; hero: string; seeProjects: string; about: string; aboutParagraphs: readonly string[]; viewCv: string; skills: string; projects: string; allProjects: string; experiences: string; experiencesIntro: string; allExperiences: string };
  projects: { title: string; intro: string; discover: string; readCase: string; web: string; mobile: string };
  projectDetail: { breadcrumb: string; caseStudy: string; frame: string; site: string; source: string; document: string; contents: string; back: string; placeholder: string; portrait: string; landscape: string; square: string; missingPath: string };
  experiences: { title: string; subtitle: string; intro: string; interventions: string; interventionsIntro: string; internships: string; context: string; method: string; outcome: string; highlights: string; production: string; internship: string; view: string; bts: string; licence: string; finalLicence: string; remote: string };
  monitoring: { title: string; subtitle: string; intro: string; reviewed: string; summary: string; news: string; rss: string; empty: string; sources: string; bibliography: string; bibliographyIntro: string; language: string; primary: string; additional: string };
  contact: { title: string; intro: string; form: string; name: string; email: string; subject: string; message: string; submit: string; submitting: string; pending: string; success: string; networkError: string; unknownError: string; completeCaptcha: string; captchaUnavailable: string; captchaExpired: string; formUnavailable: string; antiSpam: string; noticeBefore: string; noticeLink: string; noticeAfter: string; errors: Record<ContactErrorCode, string>; validation: { nameMin: string; nameMax: string; emailMin: string; emailMax: string; emailInvalid: string; subjectMin: string; subjectMax: string; subjectOneLine: string; messageMin: string; messageMax: string; captchaRequired: string } };
  legal: { title: string; description: string };
  privacy: { title: string; description: string };
  feed: { title: string; description: string; itemTitle: string; itemDescription: string };
  metadata: { defaultTitle: string; template: string; description: string; keywords: readonly string[]; ogLocale: string; pages: Record<PageId, { title: string; description: string }> };
};
