export function siteUrl(): URL {
  try {
    const url = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000');
    if (url.protocol === 'https:' || url.protocol === 'http:') return url;
  } catch {
    // Match the metadata development fallback.
  }
  return new URL('http://localhost:3000');
}
