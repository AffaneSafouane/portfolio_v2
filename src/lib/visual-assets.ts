export type Sprite = { src: string; width: number; height: number };

// PNG dimensions match the intrinsic dimensions of the published sprites.
export const brandAssets: { logo: Sprite | null; avatar: Sprite | null; favicon: string } = {
  logo: { src: '/static/img/logo-pixel.png', width: 114, height: 114 },
  avatar: { src: '/static/img/avatar-pixel.png', width: 256, height: 256 },
  favicon: '/static/img/logo-pixel.png',
};
