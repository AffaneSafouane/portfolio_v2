export type Sprite = { src: string; width: number; height: number };

// Set a sprite only after its PNG is present and its intrinsic dimensions are known.
export const brandAssets: { logo: Sprite | null; avatar: Sprite | null; favicon: string } = {
  logo: null,
  avatar: null,
  favicon: '/static/img/brand-monogram.svg',
};
