import { ClientInterventionCard } from '../experiences/ClientInterventionCard';
import { InternshipTimeline } from '../experiences/InternshipTimeline';
import { getClientInterventions, getInternships } from '../../lib/experiences/catalog';
import { getDictionary } from '../../lib/i18n';
import type { Locale } from '../../lib/i18n/types';

export function ExperiencesPage({ locale }: { locale: Locale }) {
  const copy = getDictionary(locale).experiences;
  return <div className="container mx-auto px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
    <header className="mx-auto mb-12 max-w-3xl text-center"><h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">{copy.title}</h1><p className="mt-4 text-lg leading-8 text-gray-300">{copy.intro}</p></header>
    <section aria-labelledby="interventions-title" className="mb-16"><h2 id="interventions-title" className="text-3xl font-bold text-white">{copy.interventions}</h2><p className="mb-8 mt-4 max-w-3xl leading-7 text-gray-300">{copy.interventionsIntro}</p><div className="grid items-start gap-6 md:grid-cols-2">{getClientInterventions(locale).map((entry) => <ClientInterventionCard key={entry.id} entry={entry} locale={locale} />)}</div></section>
    <section aria-labelledby="stages-title"><h2 id="stages-title" className="mb-8 text-3xl font-bold text-white">{copy.internships}</h2><InternshipTimeline entries={getInternships(locale)} locale={locale} /></section>
  </div>;
}
