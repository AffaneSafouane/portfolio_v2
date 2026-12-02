import Link from 'next/link';
import { Fragment } from 'react';
import { pathFor } from '../../lib/i18n/routing';
import { getLegalContent, type LegalBlock, type LegalLocale, type LegalPart } from '../../lib/legal/content';

const headingClass = 'pixel-heading-long text-2xl font-semibold text-foreground';
const linkClass = 'inline-link inline-flex min-h-11 min-w-11 max-w-full items-center align-middle';

function LegalText({ parts, locale }: { parts: readonly LegalPart[]; locale: LegalLocale }) {
  return parts.map((part, index) => {
    if (typeof part === 'string') return <Fragment key={index}>{part}</Fragment>;
    if (part.kind === 'strong') return <strong key={index}>{part.text}</strong>;
    if (part.kind === 'code') return <code key={index}>{part.text}</code>;
    if (part.kind === 'page-link') {
      return <Link key={index} href={pathFor(locale, part.page)} target="_blank" rel="noopener noreferrer" className={linkClass}>{part.label}</Link>;
    }
    return <a key={index} className={linkClass} href={part.href} target={part.newTab ? '_blank' : undefined} rel={part.newTab ? 'noopener noreferrer' : undefined}>{part.label}</a>;
  });
}

function LegalContentBlock({ block, locale }: { block: LegalBlock; locale: LegalLocale }) {
  if (block.kind === 'paragraph') {
    return <p className="mt-4"><LegalText parts={block.parts} locale={locale} /></p>;
  }
  if (block.kind === 'list') {
    return <ul className="mt-4 list-disc space-y-3 pl-6">{block.items.map((parts, index) => <li key={index}><LegalText parts={parts} locale={locale} /></li>)}</ul>;
  }
  return (
    <dl className="mt-4 grid gap-2 sm:grid-cols-[12rem_1fr]">
      {block.items.map((item) => <Fragment key={item.label}><dt className="font-semibold text-foreground">{item.label}</dt><dd className="min-w-0 break-words"><LegalText parts={item.value} locale={locale} /></dd></Fragment>)}
    </dl>
  );
}

export function LegalDocumentPage({ locale, document }: { locale: LegalLocale; document: 'notice' | 'privacy' }) {
  const copy = getLegalContent(locale)[document];
  const formattedDate = new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : 'en-US', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(`${copy.updatedAt}T12:00:00Z`));

  return (
    <article className="container mx-auto max-w-4xl px-4 py-12 leading-8 text-[#D7D7E3] sm:px-6 lg:px-8">
      <h1 className="pixel-heading-long font-bold text-foreground">{copy.title}</h1>
      <p className="meta-text mt-3">{copy.updatedLabel} : <time dateTime={copy.updatedAt}>{formattedDate}</time></p>
      {copy.intro && <p className="mt-6">{copy.intro}</p>}

      <nav aria-label={copy.tocAriaLabel} className="surface-card mt-8 p-5">
        <h2 className="ui-text font-semibold text-foreground">{copy.tocLabel}</h2>
        <ol className="mt-3 space-y-2">
          {copy.sections.map((section) => <li key={section.id}><a className={`${linkClass} inline-flex min-h-11 items-center`} href={`#${section.id}`}>{section.title}</a></li>)}
        </ol>
      </nav>

      <div className="mt-10 space-y-10">
        {copy.sections.map((section) => (
          <section id={section.id} aria-labelledby={`${section.id}-title`} key={section.id} className="scroll-mt-24 break-words">
            <h2 id={`${section.id}-title`} className={headingClass}>{section.title}</h2>
            {section.blocks.map((block, index) => <LegalContentBlock key={index} block={block} locale={locale} />)}
          </section>
        ))}
      </div>
    </article>
  );
}
