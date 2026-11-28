import type { Experience } from '../../lib/experiences/types';
import { getDictionary } from '../../lib/i18n';
import type { Locale } from '../../lib/i18n/types';

export function ExperienceDetails({ entry, locale = 'fr' }: { entry: Experience; locale?: Locale }) {
  const labels = getDictionary(locale).experiences;
  return (
    <div className="mt-6 space-y-5 text-gray-300 leading-7">
      <div>
        <h4 className="mb-2 font-semibold text-white">{labels.context}</h4>
        <p>{entry.context}</p>
      </div>
      <div>
        <h4 className="mb-2 font-semibold text-white">{labels.method}</h4>
        <p>{entry.responsibilityAndMethod}</p>
      </div>
      <div>
        <h4 className="mb-2 font-semibold text-white">{labels.outcome}</h4>
        <p>{entry.outcome}</p>
      </div>
      <div>
        <h4 className="mb-2 font-semibold text-white">{labels.highlights}</h4>
        <ul className="list-disc space-y-2 pl-5 marker:text-primary">
          {entry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
        </ul>
      </div>
    </div>
  );
}
