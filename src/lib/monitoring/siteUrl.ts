import { siteOrigin } from '../seo/siteUrl';

export function siteUrl(): URL {
  return siteOrigin();
}
