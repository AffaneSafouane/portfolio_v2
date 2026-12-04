import Link from 'next/link';
import { getDictionary } from '../../lib/i18n';
import type { Locale } from '../../lib/i18n/types';
import { getProjectCover } from '../../lib/projects/catalog';
import type { Project, ProjectContent } from '../../lib/projects/types';
import { projectPath } from '../../lib/i18n/routing';
import { ProjectFigure } from './ProjectFigure';
import { SurfaceCard } from '../ui/SurfaceCard';

export function ProjectCard({ project, content, headingLevel = 3, locale = 'fr' }: { project: Project; content: ProjectContent; headingLevel?: 2 | 3; locale?: Locale }) {
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  const { projects: labels, projectDetail: mediaLabels } = getDictionary(locale);
  const cover = getProjectCover(project, locale);
  return (
    <SurfaceCard as="article" className="interactive-surface min-w-0 overflow-hidden hover:shadow-[4px_4px_0_0_#F6C94C] focus-within:shadow-[4px_4px_0_0_#F6C94C] motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 motion-safe:focus-within:-translate-y-0.5">
      <Link href={projectPath(locale, project.slug)} className="group block h-full" aria-label={`${labels.discover} ${content.title}`}>
        {cover ? <ProjectFigure media={cover} compact labels={mediaLabels} /> : null}
        <div className="flex h-full flex-col gap-3 p-6">
          <div className="flex flex-wrap gap-2 text-base font-semibold">
            <span className="pixel-badge">{project.platform === 'web' ? labels.web : labels.mobile}</span>
            {project.technologies.slice(0, 3).map((technology) => (
              <span key={technology} className="rounded border border-[#6A6A83] px-3 py-1 text-[#D7D7E3]">{technology}</span>
            ))}
          </div>
          <Heading className="text-xl font-bold text-foreground group-hover:text-accent-gold group-focus-visible:text-accent-gold [overflow-wrap:anywhere]">{content.title}</Heading>
          <p className="body-copy text-sm">{content.summary}</p>
          <span className="ui-text mt-auto pt-2 text-base font-semibold text-accent-cyan group-hover:text-accent-gold group-hover:underline group-focus-visible:text-accent-gold">{labels.readCase} <span aria-hidden="true">→</span></span>
        </div>
      </Link>
    </SurfaceCard>
  );
}
