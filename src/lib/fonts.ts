import { Inter, Press_Start_2P, Silkscreen, VT323 } from 'next/font/google';

export const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '700', '900'], variable: '--font-inter', display: 'swap' });
export const pressStart = Press_Start_2P({ subsets: ['latin'], weight: '400', variable: '--font-press-start', display: 'swap', preload: false });
export const silkscreen = Silkscreen({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-silkscreen', display: 'swap', preload: false });
export const vt323 = VT323({ subsets: ['latin'], weight: '400', variable: '--font-vt323', display: 'swap', preload: false });
