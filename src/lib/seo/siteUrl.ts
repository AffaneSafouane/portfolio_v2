export const publicOrigin = 'https://safouane-affane.fr';
const developmentOrigin = 'http://localhost:3000';

export function siteOrigin(): URL {
  if (process.env.NODE_ENV === 'production') {
    try {
      const configured = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? '');
      if (configured.protocol === 'https:' && configured.origin === publicOrigin) {
        return new URL(configured.origin);
      }
    } catch {
      // The public origin is authoritative when the development value is deployed.
    }
    return new URL(publicOrigin);
  }

  try {
    const configured = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? '');
    if (configured.protocol === 'https:' || (configured.protocol === 'http:' && configured.hostname === 'localhost')) {
      return new URL(configured.origin);
    }
  } catch {
    // A bare localhost:3000 value is treated as the development fallback.
  }
  return new URL(developmentOrigin);
}

export function absoluteUrl(path: string): string {
  return new URL(path, siteOrigin()).toString();
}
