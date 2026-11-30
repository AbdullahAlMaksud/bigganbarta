import localFont from 'next/font/local';
import { Hind_Siliguri, Noto_Serif_Bengali } from 'next/font/google';

const purno = localFont({
  src: [
    { path: '../fonts/purno-regular.ttf', weight: '400', style: 'normal' },
    { path: '../fonts/purno-bold.ttf', weight: '700', style: 'normal' },
    { path: '../fonts/purno-italic.ttf', weight: '400', style: 'italic' },
    { path: '../fonts/purno-bold-italic.ttf', weight: '700', style: 'italic' },
  ], variable: '--font-purno', display: 'swap', preload: true,
});
const inter = localFont({ src: '../fonts/inter-variable.woff2', weight: '100 900', variable: '--font-inter', display: 'swap', preload: false });
const bornomala = localFont({ src: '../fonts/bornomala-vintage.ttf', weight: '400', variable: '--font-bornomala', display: 'swap', preload: false });
const mono = localFont({ src: '../fonts/jetbrains-mono-variable.woff2', weight: '100 800', variable: '--font-jetbrains', display: 'swap', preload: false });
const newsreader = localFont({
  src: [
    { path: '../fonts/newsreader-variable.woff2', weight: '200 900', style: 'normal' },
    { path: '../fonts/newsreader-italic-variable.woff2', weight: '200 900', style: 'italic' },
  ], variable: '--font-newsreader', display: 'swap', preload: false,
});
const playfair = localFont({
  src: [
    { path: '../fonts/playfair-display-variable.woff2', weight: '400 900', style: 'normal' },
    { path: '../fonts/playfair-display-italic-variable.woff2', weight: '400 900', style: 'italic' },
  ], variable: '--font-playfair', display: 'swap', preload: false,
});
const hind = Hind_Siliguri({ subsets: ['bengali', 'latin'], weight: ['400', '500', '600', '700'], variable: '--font-bangla', display: 'swap', preload: false });
const editorial = Noto_Serif_Bengali({ subsets: ['bengali', 'latin'], weight: ['400', '500', '600', '700'], variable: '--font-editorial', display: 'swap', preload: false });

export const fontVariables = [purno, bornomala, inter, mono, newsreader, playfair, hind, editorial].map((font) => font.variable).join(' ');
