import type { MetadataRoute } from 'next';
import { isIndexable, siteHref, siteUrl } from '@/lib/site-config';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', ...(isIndexable ? { allow: '/', disallow: '/api/' } : { disallow: '/' }) },
    sitemap: siteHref('/sitemap.xml'),
    host: siteUrl,
  };
}
