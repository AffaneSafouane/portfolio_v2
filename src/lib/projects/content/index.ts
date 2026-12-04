import type { ProjectContent, ProjectId } from '../types';
import { le28 } from './le-28';
import { gestimmo } from './gestimmo';
import { dtCompagnie } from './dt-compagnie';
import { rave } from './rave';
import { galeriePhoto } from './galerie-photo';
import { itunesExplorer } from './itunes-explorer';
import { translateProject } from './en/types';
import { le28En } from './en/le-28';
import { gestimmoEn } from './en/gestimmo';
import { dtCompagnieEn } from './en/dt-compagnie';
import { raveEn } from './en/rave';
import { galeriePhotoEn } from './en/galerie-photo';
import { itunesExplorerEn } from './en/itunes-explorer';

const contentById: Record<ProjectId, ProjectContent> = {
  'le-28': le28,
  gestimmo,
  'dt-compagnie': dtCompagnie,
  rave,
  'galerie-photo': galeriePhoto,
  'itunes-explorer': itunesExplorer,
};

const englishById: Record<ProjectId, ProjectContent> = {
  'le-28': translateProject(le28, le28En),
  gestimmo: translateProject(gestimmo, gestimmoEn),
  'dt-compagnie': translateProject(dtCompagnie, dtCompagnieEn),
  rave: translateProject(rave, raveEn),
  'galerie-photo': translateProject(galeriePhoto, galeriePhotoEn),
  'itunes-explorer': translateProject(itunesExplorer, itunesExplorerEn),
};

export const getProjectContent = (id: ProjectId, locale: 'fr' | 'en' = 'fr'): ProjectContent =>
  locale === 'en' ? englishById[id] : contentById[id];
