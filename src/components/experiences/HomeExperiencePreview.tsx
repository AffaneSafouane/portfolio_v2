import Link from 'next/link';
import type { HomeExperience } from '../../lib/experiences/types';
import { getDictionary } from '../../lib/i18n';
import { pathFor } from '../../lib/i18n/routing';
import type { Locale } from '../../lib/i18n/types';

export function HomeExperiencePreview({ entry, locale = 'fr' }: { entry: HomeExperience; locale?: Locale }) {
  const labels = getDictionary(locale).experiences;
  const category = entry.kind === 'client-intervention'
    ? labels.production
    : labels.internship;

  return (
    <Link
      href={pathFor(locale, 'experiences') + '#' + entry.id}
      aria-label={labels.view + ' ' + entry.organization + ' - ' + category.toLowerCase()}
      className="group block rounded-xl motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 motion-safe:focus-visible:-translate-y-0.5"
    >
      <article className="surface-card interactive-surface h-full p-6 group-hover:shadow-[4px_4px_0_0_#F6C94C] group-focus-visible:shadow-[4px_4px_0_0_#F6C94C]">
        <p className="meta-text text-accent-gold">{category}</p>
        <h3 className="mt-3 text-xl font-bold text-foreground">{entry.organization}</h3>
        <p className="mt-2 font-medium text-foreground">{entry.role}</p>
        <p className="meta-text mt-1 text-[#B9B9CB]">{entry.periodLabel}</p>
        <p className="mt-4 leading-7 text-[#D7D7E3]">{entry.homeSummary}</p>
      </article>
    </Link>
  );
}
