import type { Metadata } from 'next';
import { ExperiencesPage } from '../../../../components/pages/ExperiencesPage';
import { buildPageMetadata } from '../../../../lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata('en', 'experiences');

export default function Experiences() {
  return <ExperiencesPage locale="en" />;
}
