import type { MetadataRoute } from 'next';
import { fetchSitemapNews } from '@/lib/api-client';
import { siteHref } from '@/lib/site-config';

export const revalidate = 3600;
export const maxDuration = 120;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const urls = new Map<string, MetadataRoute.Sitemap[number]>();
  urls.set('/', { url: siteHref('/') });
  // Both the API pagination and one sitemap support up to 50,000 entries.
  for (let page = 1; page <= 1000 && urls.size < 50000; page++) {
    const news = await fetchSitemapNews(page);
    for (const article of news.articles) {
      if (urls.size >= 50000) break;
      urls.set(article.id, { url: siteHref('/article/' + article.id), lastModified: article.modifiedDate ?? article.publishedDate });
    }
    if (!news.hasMore) break;
  }
  return [...urls.values()];
}
