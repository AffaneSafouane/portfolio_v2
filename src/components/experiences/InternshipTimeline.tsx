import Link from 'next/link';
import { getCaseStudyPath } from '../../lib/experiences/catalog';
import type { Internship } from '../../lib/experiences/types';
import { getDictionary } from '../../lib/i18n';
import type { Locale } from '../../lib/i18n/types';
import { ExperienceDetails } from './ExperienceDetails';

const dateFormatters = {
  fr: {
    day: new Intl.DateTimeFormat('fr-FR', { day: 'numeric', timeZone: 'UTC' }),
    dayMonth: new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', timeZone: 'UTC' }),
    fullDate: new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
  },
  en: {
    day: new Intl.DateTimeFormat('en-US', { day: 'numeric', timeZone: 'UTC' }),
    dayMonth: new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'long', timeZone: 'UTC' }),
    fullDate: new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
  },
} satisfies Record<Locale, Record<'day' | 'dayMonth' | 'fullDate', Intl.DateTimeFormat>>;

function dateFromIso(value: string): Date {
  return new Date(`${value}T12:00:00Z`);
}

function InternshipPeriod({ entry, locale }: { entry: Internship; locale: Locale }) {
  const start = dateFromIso(entry.startDate);
  const end = dateFromIso(entry.endDate);
  const sameMonth = entry.startDate.slice(0, 7) === entry.endDate.slice(0, 7);
  const { day, dayMonth, fullDate } = dateFormatters[locale];
  const labels = getDictionary(locale).experiences;
  const stageLabel = entry.degree === 'bts-sio'
    ? labels.bts
    : entry.id === 'dt-compagnie-stage'
      ? labels.finalLicence
      : labels.licence;

  return (
    <p className="meta-text mt-2 text-[#B9B9CB]">
      {stageLabel} -{' '}
      <time dateTime={entry.startDate} aria-label={fullDate.format(start)}>
        {sameMonth && locale === 'fr' ? day.format(start) : dayMonth.format(start)}
      </time>
      {' - '}
      <time dateTime={entry.endDate}>{fullDate.format(end)}</time>
      {entry.id === 'sarl-james-stage' ? ' - ' + labels.remote : null}
    </p>
  );
}

export function InternshipTimeline({ entries, locale = 'fr' }: { entries: readonly Internship[]; locale?: Locale }) {
  return (
    <ol className="relative ml-2 space-y-8 border-l border-[#6A6A83] pl-7 sm:pl-10">
      {entries.map((entry) => {
        const caseStudyPath = getCaseStudyPath(entry.projectId, locale);
        return (
          <li key={entry.id} id={entry.id} className="relative scroll-mt-24">
            <span aria-hidden="true" className="absolute -left-[2.25rem] top-2 size-4 rounded-full border-4 border-console bg-accent-gold sm:-left-[3rem]" />
            <article className="rounded-xl border border-[#6A6A83] bg-surface p-6 focus-within:border-accent-gold sm:p-8">
              <h3 className="text-2xl font-bold text-foreground">{entry.organization}</h3>
              <p className="mt-2 font-medium text-accent-red">{entry.role}</p>
              <InternshipPeriod entry={entry} locale={locale} />
              <ExperienceDetails entry={entry} locale={locale} />
              {caseStudyPath && entry.projectLinkLabel ? (
                <Link
                  href={caseStudyPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-link mt-6 inline-flex min-h-11 items-center rounded border border-transparent px-3 hover:border-accent-gold hover:shadow-[3px_3px_0_0_#F6C94C] focus-visible:border-accent-gold focus-visible:shadow-[3px_3px_0_0_#F6C94C] motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 motion-safe:focus-visible:-translate-y-0.5"
                >
                  {entry.projectLinkLabel}
                </Link>
              ) : null}
            </article>
          </li>
        );
      })}
    </ol>
  );
}
