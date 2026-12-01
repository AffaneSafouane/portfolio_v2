import Link from 'next/link';
import { ProjectCard } from '../projects/ProjectCard';
import { HomeExperiencePreview } from '../experiences/HomeExperiencePreview';
import { getFeaturedProjects } from '../../lib/projects/catalog';
import { getProjectContent } from '../../lib/projects/content';
import { getHomeExperiences } from '../../lib/experiences/catalog';
import { getDictionary } from '../../lib/i18n';
import { pathFor } from '../../lib/i18n/routing';
import type { Locale } from '../../lib/i18n/types';

const skills = [
  'TypeScript',
  'JavaScript',
  'PHP',
  'Python',
  'React',
  'Next.js',
  'Tailwind CSS',
  'Node.js',
  'Express',
  'PostgreSQL',
  'Prisma',
  'WordPress',
  'WooCommerce',
  'Docker',
  'Git',
  'REST API',
];

export function HomePage({ locale }: { locale: Locale }) {
  const copy = getDictionary(locale).home;
  return <>
    <section id="hero" className="relative bg-[url('/static/img/homepage.jpg')] bg-cover bg-center bg-no-repeat py-20 sm:py-24 lg:py-32">
      <div className="absolute inset-0 bg-black/60" />
      <div className="container relative z-10 mx-auto flex items-center px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-4xl flex-col gap-6 text-center">
          <h1 className="text-4xl font-black tracking-tighter text-white sm:text-5xl lg:text-6xl">Safouane AFFANE <br />{copy.job}</h1>
          <p className="mx-auto max-w-3xl text-lg text-gray-200">{copy.hero}</p>
          <Link href={pathFor(locale, 'projects')} className="mx-auto mt-6 inline-block w-fit rounded-lg bg-primary px-6 py-3 font-bold text-white transition-colors hover:bg-primary/90">{copy.seeProjects}</Link>
        </div>
      </div>
    </section>
    <div className="container mx-auto space-y-24 px-4 py-16 sm:px-6 lg:px-8">
      <section id="about"><h2 className="mb-6 text-3xl font-bold tracking-tight text-white">{copy.about}</h2><div className="max-w-3xl space-y-4 text-gray-300">{copy.aboutParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></section>
      <section id="skills"><h2 className="mb-6 text-3xl font-bold tracking-tight text-white">{copy.skills}</h2><div className="flex flex-wrap gap-3">{skills.map((skill) => <span key={skill} className="rounded-lg bg-primary/20 px-4 py-2 text-sm font-medium text-primary">{skill}</span>)}</div></section>
      <section id="projects"><h2 className="mb-6 text-3xl font-bold tracking-tight text-white">{copy.projects}</h2><div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">{getFeaturedProjects().map((project) => <ProjectCard key={project.id} project={project} content={getProjectContent(project.id, locale)} locale={locale} />)}</div><Link href={pathFor(locale, 'projects')} className="mt-6 inline-block rounded-lg bg-primary px-6 py-3 font-bold text-white transition-colors hover:bg-primary/90">{copy.allProjects}</Link></section>
      <section id="experiences"><h2 className="mb-6 text-3xl font-bold tracking-tight text-white">{copy.experiences}</h2><p className="mb-8 max-w-3xl text-gray-300">{copy.experiencesIntro}</p><div className="grid gap-6 sm:grid-cols-2">{getHomeExperiences(locale).map((entry) => <HomeExperiencePreview key={entry.id} entry={entry} locale={locale} />)}</div><Link href={pathFor(locale, 'experiences')} className="mt-8 inline-block rounded-lg bg-primary px-6 py-3 font-bold text-white transition-colors hover:bg-primary/90">{copy.allExperiences}</Link></section>
    </div>
  </>;
}
