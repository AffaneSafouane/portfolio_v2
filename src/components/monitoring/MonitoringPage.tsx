import { getMonitoringContent } from '../../lib/monitoring/content';
import type { MonitoringItem } from '../../lib/monitoring/rss';
import { monitoringSources } from '../../lib/monitoring/sources';
import { getDictionary } from '../../lib/i18n';
import type { Locale } from '../../lib/i18n/types';
import { PixelHeading } from '../ui/PixelHeading';

const linkClass = 'inline-link';

function LanguageBadge({ language, label }: { language: 'EN' | 'FR'; label: string }) {
  return <span className="pixel-badge language-badge shrink-0" aria-label={`${label} ${language}`}>{language}</span>;
}

export function MonitoringPage({ items, locale = 'fr' }: { items: readonly MonitoringItem[]; locale?: Locale }) {
  const { lastReviewedAt, sections, references } = getMonitoringContent(locale);
  const copy = getDictionary(locale).monitoring;
  const dateFormatter = new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 md:py-20 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-12">
        <header className="space-y-4">
          <PixelHeading as="h1">{copy.title}</PixelHeading>
          <p className="text-lg font-semibold text-foreground">{copy.subtitle}</p>
          <p className="max-w-3xl text-lg leading-relaxed text-[#D7D7E3]">{copy.intro}</p>
          <p className="meta-text text-[#B9B9CB]">{copy.reviewed} : <time dateTime={lastReviewedAt}>{dateFormatter.format(new Date(`${lastReviewedAt}T00:00:00Z`))}</time></p>
        </header>

        <nav aria-label={copy.summary} className="rounded-xl border border-[#6A6A83] bg-surface p-5 sm:p-6">
          <h2 className="ui-text mb-3 text-xl font-bold text-foreground">{copy.summary}</h2>
          <ol className="list-inside list-decimal space-y-2 text-foreground">
            {sections.map((section) => <li key={section.id}><a className={`${linkClass} inline-flex min-h-11 items-center`} href={`#${section.id}`}>{section.title}</a></li>)}
          </ol>
        </nav>

        {sections.map((section) => (
          <section id={section.id} key={section.id} className="scroll-mt-24 space-y-4 rounded-xl border border-[#6A6A83] bg-surface p-5 sm:p-7" aria-labelledby={`${section.id}-title`}>
            <PixelHeading as="h2" id={`${section.id}-title`} lead={section.lead}>{section.title}</PixelHeading>
            {section.paragraphs.map((paragraph) => <p key={paragraph} className="leading-7 text-foreground">{paragraph}</p>)}
          </section>
        ))}

        <section aria-labelledby="actualites-title" className="space-y-5">
          <div className="flex flex-wrap items-baseline gap-3">
            <PixelHeading as="h2" id="actualites-title">{copy.news}</PixelHeading>
            <a className={`${linkClass} inline-flex min-h-11 items-center`} href={locale === 'fr' ? '/feed.xml' : '/en/feed.xml'} type="application/rss+xml">{copy.rss}</a>
          </div>
          {items.length === 0 ? <p className="rounded-xl border border-[#6A6A83] bg-surface p-5 text-foreground">{copy.empty}</p> : (
            <ol className="grid gap-4 sm:grid-cols-2">
              {items.map((item) => {
                const source = monitoringSources.find((candidate) => candidate.id === item.sourceId);
                return <li key={item.id} className="min-w-0 rounded-xl border border-[#6A6A83] bg-surface p-5">
                  <div className="mb-4 aspect-video overflow-hidden rounded-lg border border-[#6A6A83] bg-console">
                    {item.imageUrl ? (
                      // RSS images have arbitrary external hosts; keep the URL validated by the server parser.
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={item.imageUrl} alt="" width={640} height={360} loading="lazy" decoding="async" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-surface to-console px-4 text-center text-sm font-semibold tracking-wide text-[#D7D7E3]" aria-hidden="true">{source?.name ?? item.sourceId}</div>
                    )}
                  </div>
                  <div className="mb-3 flex flex-wrap items-center gap-2 text-sm text-[#D7D7E3]"><span>{source?.name ?? item.sourceId}</span><LanguageBadge language={item.language} label={copy.language} /></div>
                  <h3 className="text-lg font-semibold leading-snug"><a lang={item.language.toLowerCase()} className={`${linkClass} inline-flex min-h-11 items-center`} href={item.url} target="_blank" rel="noopener noreferrer">{item.title}</a></h3>
                  <p className="meta-text mt-3 text-[#B9B9CB]"><time dateTime={item.publishedAt}>{dateFormatter.format(new Date(item.publishedAt))}</time></p>
                </li>;
              })}
            </ol>
          )}
        </section>

        <section aria-labelledby="sources-title" className="space-y-4">
          <PixelHeading as="h2" id="sources-title">{copy.sources}</PixelHeading>
          <ul className="grid gap-3 sm:grid-cols-2">
            {monitoringSources.map((source) => <li key={source.id} className="flex min-w-0 items-center gap-3 rounded-lg border border-[#6A6A83] px-4 py-3"><LanguageBadge language={source.language} label={copy.language} /><a className={`${linkClass} inline-flex min-h-11 min-w-0 items-center`} href={source.websiteUrl} target="_blank" rel="noopener noreferrer">{source.name}</a></li>)}
          </ul>
        </section>

        <section aria-labelledby="references-title" className="space-y-4">
          <PixelHeading as="h2" id="references-title">{copy.bibliography}</PixelHeading>
          <p className="text-[#D7D7E3]">{copy.bibliographyIntro}</p>
          <ul className="space-y-3">
            {references.map((reference) => <li key={reference.url} className="min-w-0"><a className={`${linkClass} inline-flex min-h-11 items-center`} href={reference.url} target="_blank" rel="noopener noreferrer">{reference.name}</a><span className="ml-2 text-sm text-[#B9B9CB]">- {reference.kind}</span></li>)}
          </ul>
        </section>
      </div>
    </div>
  );
}
