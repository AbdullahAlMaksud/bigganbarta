export const siteName = 'বিজ্ঞান দর্পণ';
export const siteTagline = 'বিশ্বের বিজ্ঞান, সহজ বাংলায়';
export const siteTitle = siteName + ' — ' + siteTagline;
export const siteIntro = 'মহাকাশ থেকে প্রকৃতি—বিশ্বের বিজ্ঞানের খবর সহজ বাংলায়, AI অনুবাদ ও মূল সূত্রসহ।';
export const siteDescription = 'বিজ্ঞান দর্পণে পড়ুন মহাকাশ, পদার্থবিজ্ঞান, প্রকৃতি ও নতুন গবেষণার খবর সহজ বাংলায়। আন্তর্জাতিক বিজ্ঞান প্রতিবেদনের পূর্ণ AI অনুবাদ, সঙ্গে মূল সংবাদসূত্র।';

const configuredUrl = new URL(process.env.SITE_URL ?? 'https://biggandorpon.vercel.app');
if (!['http:', 'https:'].includes(configuredUrl.protocol) || configuredUrl.username || configuredUrl.password) {
  throw new Error('SITE_URL must be an HTTP(S) URL without credentials');
}
export const siteUrl = configuredUrl.origin;
export const isIndexable = process.env.VERCEL_ENV !== 'preview' && process.env.NODE_ENV === 'production';
export const socialImage = { url: '/brand/science-darpan-social.png', width: 1200, height: 630, alt: siteTitle };

export function siteHref(path: string) {
  return new URL(path, siteUrl).href;
}
