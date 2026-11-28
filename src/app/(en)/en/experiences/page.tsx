import type { Metadata } from 'next';
import { ExperiencesPage } from '../../../../components/pages/ExperiencesPage';
import { getDictionary } from '../../../../lib/i18n';

export const metadata: Metadata = getDictionary('en').metadata.pages.experiences;

export default function Experiences() {
  return <ExperiencesPage locale="en" />;
}
