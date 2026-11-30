import 'server-only';
import { articleSchema, newsListSchema } from '@ai-news/shared';
import type { Category } from '@ai-news/shared';
import type { ZodType } from 'zod';

export function apiUrl(path: string) {
  const origin = process.env.NEWS_API_URL;
  if (!origin) throw new Error('NEWS_API_URL must identify the news server');
  const base = new URL(origin);
  if (!['http:', 'https:'].includes(base.protocol) || base.username || base.password) {
    throw new Error('NEWS_API_URL must be an HTTP(S) URL without credentials');
  }
  return new URL(path, base);
}

async function read<T>(path: string, schema: ZodType<T>, cacheSeconds?: number) {
  const response = await fetch(apiUrl(path), {
    ...(cacheSeconds === undefined ? { cache: 'no-store' as const } : { next: { revalidate: cacheSeconds } }),
    signal: AbortSignal.timeout(90000),
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error('News API returned HTTP ' + response.status);
  return schema.parse(await response.json());
}

export async function fetchSitemapNews(page: number) {
  const news = await read('/api/v1/news?category=science&limit=50&page=' + page, newsListSchema, 3600);
  if (!news) throw new Error('The news sitemap is unavailable');
  return news;
}

export async function fetchNews(category: Category | undefined, page: number) {
  const params = new URLSearchParams({ page: String(page), limit: '10' });
  if (category) params.set('category', category);
  const news = await read('/api/v1/news?' + params, newsListSchema);
  if (!news) throw new Error('The news listing is unavailable');
  return news;
}

export function fetchArticle(id: string) {
  return read('/api/v1/news/' + encodeURIComponent(id), articleSchema);
}
