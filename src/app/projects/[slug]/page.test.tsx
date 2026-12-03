import { expect, it } from 'vitest';
import { generateMetadata, generateStaticParams } from '../../(fr)/projects/[slug]/page';

it('prérend les six slugs publics et donne des métadonnées propres à une fiche', async () => {
  expect(generateStaticParams()).toEqual([
    { slug: 'le-28' },
    { slug: 'gestimmo' },
    { slug: 'dt-compagnie' },
    { slug: 'rave' },
    { slug: 'galerie-photo' },
    { slug: 'itunes-explorer' },
  ]);
  const metadata = await generateMetadata({ params: Promise.resolve({ slug: 'rave' }) });
  expect(metadata.title).toMatchObject({ absolute: expect.stringContaining('RAVE') });
  expect(metadata.description).toContain('React Native');
});
