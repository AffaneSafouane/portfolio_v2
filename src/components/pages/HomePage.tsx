import Image from 'next/image';
import { ProjectCard } from '../projects/ProjectCard';
import { HomeExperiencePreview } from '../experiences/HomeExperiencePreview';
import { ActionLink } from '../ui/ActionLink';
import { PixelHeading } from '../ui/PixelHeading';
import { SurfaceCard } from '../ui/SurfaceCard';
import { getFeaturedProjects } from '../../lib/projects/catalog';
import { getProjectContent } from '../../lib/projects/content';
import { getHomeExperiences } from '../../lib/experiences/catalog';
import { getDictionary } from '../../lib/i18n';
import { pathFor } from '../../lib/i18n/routing';
import type { Locale } from '../../lib/i18n/types';
import { brandAssets } from '../../lib/visual-assets';
import { PersonJsonLd } from '../seo/PersonJsonLd';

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
    <PersonJsonLd locale={locale} />
    <section id="hero" className="border-b border-accent-red/50 py-14 sm:py-20 lg:py-24">
      <div className="container mx-auto grid items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(280px,380px)] lg:gap-16 lg:px-8">
        <div className="min-w-0 space-y-6">
          <p className="meta-text text-accent-gold">SA / PORTFOLIO</p>
          <div className="space-y-3"><PixelHeading as="h1" className="pixel-heading-lg text-foreground">Safouane AFFANE</PixelHeading><p className="text-2xl font-bold leading-tight text-accent-red sm:text-3xl">{copy.job}</p></div>
          <p className="body-copy max-w-2xl text-lg">{copy.hero}</p>
          <ActionLink href={pathFor(locale, 'projects')}>{copy.seeProjects}</ActionLink>
        </div>
        <SurfaceCard className="relative mx-auto flex aspect-square w-full max-w-[380px] items-center justify-center overflow-hidden border-accent-gold/70 p-6" aria-hidden={brandAssets.avatar ? undefined : true}>
          {brandAssets.avatar ? <Image src={brandAssets.avatar.src} alt="" width={brandAssets.avatar.width} height={brandAssets.avatar.height} priority className="h-full w-full object-contain [image-rendering:pixelated]" /> : <div className="flex aspect-square w-full max-w-[280px] items-center justify-center border-2 border-dashed border-accent-gold/70 bg-console/60"><span className="pixel-heading text-center text-accent-gold">SA<span className="mt-4 block text-base text-accent-cyan">&lt;/&gt;</span></span></div>}
        </SurfaceCard>
      </div>
    </section>
    <div className="container mx-auto space-y-20 px-4 py-16 sm:px-6 lg:px-8">
      <section id="about"><PixelHeading as="h2" className="mb-6">{copy.about}</PixelHeading><div className="body-copy max-w-3xl space-y-4">{copy.aboutParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><ActionLink href={locale === 'fr' ? '/static/ressources/CV_AFFANE_Safouane.pdf' : '/static/ressources/Resume_AFFANE_Safouane.pdf'} target="_blank" rel="noopener noreferrer" variant="secondary" className="mt-7">{copy.viewCv}</ActionLink></section>
      <section id="skills"><PixelHeading as="h2" className="mb-6">{copy.skills}</PixelHeading><div className="flex flex-wrap gap-3">{skills.map((skill) => <span key={skill} className="pixel-badge">{skill}</span>)}</div></section>
      <section id="projects"><PixelHeading as="h2" className="mb-6">{copy.projects}</PixelHeading><div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">{getFeaturedProjects().map((project) => <ProjectCard key={project.id} project={project} content={getProjectContent(project.id, locale)} locale={locale} />)}</div><ActionLink href={pathFor(locale, 'projects')} className="mt-6">{copy.allProjects}</ActionLink></section>
      <section id="experiences"><PixelHeading as="h2" className="mb-6">{copy.experiences}</PixelHeading><p className="body-copy mb-8 max-w-3xl">{copy.experiencesIntro}</p><div className="grid gap-6 sm:grid-cols-2">{getHomeExperiences(locale).map((entry) => <HomeExperiencePreview key={entry.id} entry={entry} locale={locale} />)}</div><ActionLink href={pathFor(locale, 'experiences')} className="mt-8">{copy.allExperiences}</ActionLink></section>
    </div>
  </>;
}
