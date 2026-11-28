import { getAvailableProjectMedia } from '../../lib/projects/media';
import { getDictionary } from '../../lib/i18n';
import type { Dictionary } from '../../lib/i18n/types';
import type { ProjectMedia } from '../../lib/projects/types';
import { ProjectImage, ProjectMediaPlaceholder, type ProjectMediaLabels } from './ProjectImage';

export function ProjectFigure({ media, compact = false, labels }: { media?: ProjectMedia; compact?: boolean; labels?: Dictionary['projectDetail'] }) {
  const copy = labels ?? getDictionary('fr').projectDetail;
  const mediaLabels: ProjectMediaLabels = {
    placeholder: copy.placeholder,
    portrait: copy.portrait,
    landscape: copy.landscape,
    square: copy.square,
    missingPath: copy.missingPath,
  };
  const available = getAvailableProjectMedia(media);
  if (available) return <ProjectImage media={available} compact={compact} labels={mediaLabels} />;
  if (process.env.NODE_ENV === 'development' && media) return <ProjectMediaPlaceholder media={media} compact={compact} labels={mediaLabels} />;
  return null;
}
