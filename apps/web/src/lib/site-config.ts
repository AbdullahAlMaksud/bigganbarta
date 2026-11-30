export const siteName = 'বিজ্ঞানবার্তা';
export const siteDescription = 'মহাকাশ, পদার্থবিজ্ঞান, প্রকৃতি ও গবেষণার খবর সহজ বাংলায়। আন্তর্জাতিক বিজ্ঞান সংবাদমাধ্যমের পূর্ণ প্রতিবেদন AI-এর সহায়তায় অনূদিত, সঙ্গে মূল সূত্র।';

const configuredUrl = new URL(process.env.SITE_URL ?? 'https://bigganbarta.vercel.app');
if (!['http:', 'https:'].includes(configuredUrl.protocol) || configuredUrl.username || configuredUrl.password) {
  throw new Error('SITE_URL must be an HTTP(S) URL without credentials');
}
export const siteUrl = configuredUrl.origin;
export const isIndexable = process.env.VERCEL_ENV !== 'preview' && process.env.NODE_ENV === 'production';
export const socialImage = { url: '/brand/social-cover.png', width: 1200, height: 630, alt: 'বিজ্ঞানবার্তা — বিশ্বের বিজ্ঞান, সহজ বাংলায়' };

export function siteHref(path: string) {
  return new URL(path, siteUrl).href;
}
