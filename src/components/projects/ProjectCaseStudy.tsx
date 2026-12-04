import Link from 'next/link';
import { getDictionary } from '../../lib/i18n';
import type { Dictionary, Locale } from '../../lib/i18n/types';
import { pathFor } from '../../lib/i18n/routing';
import { getProjectCover } from '../../lib/projects/catalog';
import type { Project, ProjectBlock, ProjectContent } from '../../lib/projects/types';
import { ProjectFigure } from './ProjectFigure';
import { PixelHeading } from '../ui/PixelHeading';
import { CreativeWorkJsonLd } from '../seo/CreativeWorkJsonLd';

function ContentBlock({ block, labels }: { block: ProjectBlock; labels: Dictionary['projectDetail'] }) {
  switch (block.kind) {
    case 'paragraph':
      return <p className="body-copy">{block.text}</p>;
    case 'list':
      return (
        <ul className="body-copy list-disc space-y-2 pl-6 marker:text-accent-gold">
          {block.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
      );
    case 'subheading':
      return <h3 className="pt-3 text-xl font-semibold text-foreground">{block.text}</h3>;
    case 'media':
      return <ProjectFigure media={block.media} labels={labels} />;
  }
}

export function ProjectCaseStudy({ project, content, locale = 'fr' }: { project: Project; content: ProjectContent; locale?: Locale }) {
  const { projects, projectDetail: labels } = getDictionary(locale);
  const projectsPath = pathFor(locale, 'projects');
  const links = [
    { label: labels.site, href: project.links?.site },
    { label: labels.source, href: project.links?.source },
    { label: labels.document, href: project.links?.document },
  ].filter((link): link is { label: string; href: string } => Boolean(link.href?.trim()));

  return (
    <div className="container mx-auto px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-18">
      <article className="mx-auto max-w-4xl">
        <CreativeWorkJsonLd locale={locale} project={project} content={content} />
        <nav aria-label={labels.breadcrumb} className="mb-8 text-sm text-[#D7D7E3]">
          <Link href={projectsPath} className="inline-link inline-flex min-h-11 items-center">{projects.title}</Link>
          <span aria-hidden="true" className="mx-2">/</span>
          <span aria-current="page">{content.title}</span>
        </nav>

        <header className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent-cyan">{labels.caseStudy} - {project.platform === 'web' ? projects.web : projects.mobile}</p>
          <PixelHeading as="h1" lead={content.title.split(' - ')[0]}>{content.title}</PixelHeading>
          <p className="max-w-3xl text-lg leading-8 text-foreground">{content.lead}</p>
          <p className="max-w-3xl border-l-2 border-accent-red pl-4 leading-7 text-[#D7D7E3]"><span className="font-semibold text-foreground">{labels.frame} : </span>{content.summary}</p>
          <div className="flex flex-wrap gap-2 text-base font-semibold">
            {project.technologies.map((technology) => <span key={technology} className="pixel-badge" >{technology}</span>)}
          </div>
          {links.length > 0 ? (
            <div className="flex flex-wrap gap-4 pt-2">
              {links.map((link) => <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-link inline-flex min-h-11 items-center">{link.label}</a>)}
            </div>
          ) : null}
          {project.cover ? <ProjectFigure media={getProjectCover(project, locale)} labels={labels} /> : null}
        </header>

        <nav aria-label={labels.contents} className="my-10 rounded-xl border border-[#6A6A83] bg-surface p-5 sm:p-6">
          <h2 className="ui-text mb-3 text-lg font-bold text-foreground">{labels.contents}</h2>
          <ol className="grid gap-2 sm:grid-cols-2">
            {content.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="inline-link inline-flex min-h-11 items-center">{section.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-10">
          {content.sections.map((section) => {
            const words = section.title.trim().split(/\s+/);
            return <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-24 space-y-5 rounded-xl border border-[#6A6A83] bg-surface p-5 sm:p-8">
              <PixelHeading as="h2" id={`${section.id}-title`} lead={words.length > 2 ? words[0] : undefined}>{section.title}</PixelHeading>
              {section.blocks.map((block, index) => <ContentBlock key={`${section.id}-${index}`} block={block} labels={labels} />)}
            </section>;
          })}
        </div>

        <p className="mt-10">
          <Link href={projectsPath} className="inline-link inline-flex min-h-11 items-center font-semibold">← {labels.back}</Link>
        </p>
      </article>
    </div>
  );
}
