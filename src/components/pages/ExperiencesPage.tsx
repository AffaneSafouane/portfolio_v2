import { ClientInterventionCard } from '../experiences/ClientInterventionCard';
import { InternshipTimeline } from '../experiences/InternshipTimeline';
import { getClientInterventions, getInternships } from '../../lib/experiences/catalog';
import { getDictionary } from '../../lib/i18n';
import type { Locale } from '../../lib/i18n/types';
import { PixelHeading } from '../ui/PixelHeading';

export function ExperiencesPage({ locale }: { locale: Locale }) {
  const copy = getDictionary(locale).experiences;
  return <div className="container mx-auto px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
    <header className="mx-auto mb-12 max-w-3xl text-center"><PixelHeading as="h1">{copy.title}</PixelHeading><p className="mt-4 text-lg font-semibold text-foreground">{copy.subtitle}</p><p className="body-copy mt-4 text-lg">{copy.intro}</p></header>
    <section aria-labelledby="interventions-title" className="mb-16"><PixelHeading as="h2" id="interventions-title" lead={locale === 'fr' ? 'Interventions' : 'Client work'}>{copy.interventions}</PixelHeading><p className="body-copy mb-8 mt-4 max-w-3xl">{copy.interventionsIntro}</p><div className="grid items-start gap-6 md:grid-cols-2">{getClientInterventions(locale).map((entry) => <ClientInterventionCard key={entry.id} entry={entry} locale={locale} />)}</div></section>
    <section aria-labelledby="stages-title"><PixelHeading as="h2" id="stages-title" className="mb-8">{copy.internships}</PixelHeading><InternshipTimeline entries={getInternships(locale)} locale={locale} /></section>
  </div>;
}
