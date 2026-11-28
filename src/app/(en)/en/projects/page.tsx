import type { Metadata } from 'next';
import { ProjectsPage } from '../../../../components/pages/ProjectsPage';
import { getDictionary } from '../../../../lib/i18n';

export const metadata: Metadata = getDictionary('en').metadata.pages.projects;

export default function Projects() {
  return <ProjectsPage locale="en" />;
}
