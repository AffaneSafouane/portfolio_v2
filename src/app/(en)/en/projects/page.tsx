import type { Metadata } from 'next';
import { ProjectsPage } from '../../../../components/pages/ProjectsPage';
import { buildPageMetadata } from '../../../../lib/seo/metadata';

export const metadata: Metadata = buildPageMetadata('en', 'projects');

export default function Projects() {
  return <ProjectsPage locale="en" />;
}
