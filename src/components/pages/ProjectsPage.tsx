import { ProjectCard } from '../projects/ProjectCard';
import { getPublicProjects } from '../../lib/projects/catalog';
import { getProjectContent } from '../../lib/projects/content';
import { getDictionary } from '../../lib/i18n';
import type { Locale } from '../../lib/i18n/types';

export function ProjectsPage({ locale }: { locale: Locale }) {
  const copy = getDictionary(locale).projects;
  return <div className="container mx-auto px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
    <header className="mx-auto mb-12 max-w-3xl text-center"><h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">{copy.title}</h1><p className="mt-4 text-lg leading-8 text-gray-300">{copy.intro}</p></header>
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">{getPublicProjects().map((project) => <ProjectCard key={project.id} project={project} content={getProjectContent(project.id, locale)} locale={locale} headingLevel={2} />)}</div>
  </div>;
}
