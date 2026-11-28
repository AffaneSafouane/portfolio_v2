import { getPublicProjects } from '../projects/catalog';
import { projectPath } from '../i18n/routing';
import { experienceCopyEn } from './copy.en';
import { experienceCopyFr } from './copy.fr';
import type { CaseStudyProjectId, ClientIntervention, Experience, ExperienceCopy, ExperienceId, ExperienceLocale, HomeExperience, Internship } from './types';

type ClientInterventionFact = Pick<ClientIntervention, 'id' | 'kind' | 'sinceMonth' | 'organization' | 'projectId'>;
type InternshipFact = Pick<Internship, 'id' | 'kind' | 'degree' | 'startDate' | 'endDate' | 'organization' | 'projectId'>;

const clientInterventions: readonly ClientInterventionFact[] = [
  {
    id: 'le-28-production',
    kind: 'client-intervention',
    sinceMonth: '2026-10',
    organization: 'Le 28',
    projectId: 'le-28'
  },
  {
    id: 'dt-compagnie-production',
    kind: 'client-intervention',
    sinceMonth: '2026-09',
    organization: 'DT Compagnie',
    projectId: 'dt-compagnie'
  },
];

const internships: readonly InternshipFact[] = [
  {
    id: 'sci-dine-stage',
    kind: 'internship',
    degree: 'licence-pro',
    startDate: '2026-07-13',
    endDate: '2026-09-04',
    organization: 'SCI DINE',
    projectId: 'gestimmo'
  },
  {
    id: 'dt-compagnie-stage',
    kind: 'internship',
    degree: 'licence-pro',
    startDate: '2026-02-23',
    endDate: '2026-05-29',
    organization: 'DT Compagnie',
    projectId: 'dt-compagnie'
  },
  {
    id: 'sarl-james-stage',
    kind: 'internship',
    degree: 'bts-sio',
    startDate: '2025-01-27',
    endDate: '2025-03-21',
    organization: 'SARL JAMES'
  },
  {
    id: 'spie-ics-stage',
    kind: 'internship',
    degree: 'bts-sio',
    startDate: '2024-06-03',
    endDate: '2024-06-28',
    organization: 'SPIE ICS - Ministère des Affaires étrangères'
  },
];

const homeExperienceIds = ['le-28-production', 'dt-compagnie-production', 'sci-dine-stage', 'dt-compagnie-stage'] as const satisfies readonly ExperienceId[];

const copyByLocale: Record<ExperienceLocale, Record<ExperienceId, ExperienceCopy>> = {
  fr: experienceCopyFr,
  en: experienceCopyEn,
};

function localizeClient(entry: ClientInterventionFact, locale: ExperienceLocale): ClientIntervention {
  return { ...entry, ...copyByLocale[locale][entry.id] };
}

function localizeInternship(entry: InternshipFact, locale: ExperienceLocale): Internship {
  return { ...entry, ...copyByLocale[locale][entry.id] };
}

export function getClientInterventions(locale: ExperienceLocale = 'fr'): readonly ClientIntervention[] {
  return clientInterventions.map(entry => localizeClient(entry, locale));
}

export function getInternships(locale: ExperienceLocale = 'fr'): readonly Internship[] {
  return internships.map(entry => localizeInternship(entry, locale)).sort((a, b) => b.endDate.localeCompare(a.endDate));
}

export function getHomeExperiences(locale: ExperienceLocale = 'fr'): readonly HomeExperience[] {
  const all: readonly Experience[] = [...getClientInterventions(locale), ...getInternships(locale)];
  return homeExperienceIds.map(id => {
    const item = all.find(entry => entry.id === id);
    if (!item?.homeSummary?.trim()) throw new Error('Missing home summary: ' + id);
    return item as HomeExperience;
  });
}

export function getCaseStudyPath(projectId?: CaseStudyProjectId, locale: ExperienceLocale = 'fr'): string | null {
  if (!projectId) return null;
  const project = getPublicProjects().find(item => item.id === projectId);
  return project ? projectPath(locale, project.slug) : null;
}
