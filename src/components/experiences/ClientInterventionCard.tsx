import Link from 'next/link';
import { getCaseStudyPath } from '../../lib/experiences/catalog';
import type { ClientIntervention } from '../../lib/experiences/types';
import type { Locale } from '../../lib/i18n/types';
import { ExperienceDetails } from './ExperienceDetails';

export function ClientInterventionCard({ entry, locale = 'fr' }: { entry: ClientIntervention; locale?: Locale }) {
  const caseStudyPath = getCaseStudyPath(entry.projectId, locale);

  return (
    <article id={entry.id} className="flex scroll-mt-24 flex-col rounded-xl border border-[#6A6A83] bg-surface p-6 focus-within:border-accent-gold sm:p-8">
      <h3 className="text-2xl font-bold text-foreground">{entry.organization}</h3>
      <p className="mt-2 font-medium text-accent-red">{entry.role}</p>
      <p className="meta-text mt-1 text-[#B9B9CB]">{entry.periodLabel}</p>
      <ExperienceDetails entry={entry} locale={locale} />
      {caseStudyPath && entry.projectLinkLabel ? (
        <Link
          href={caseStudyPath}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-link mt-6 inline-flex min-h-11 items-center self-start rounded border border-transparent px-3 hover:border-accent-gold hover:shadow-[3px_3px_0_0_#F6C94C] focus-visible:border-accent-gold focus-visible:shadow-[3px_3px_0_0_#F6C94C] motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 motion-safe:focus-visible:-translate-y-0.5"
        >
          {entry.projectLinkLabel}
        </Link>
      ) : null}
    </article>
  );
}
