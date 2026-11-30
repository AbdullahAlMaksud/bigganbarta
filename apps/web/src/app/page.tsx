import Link from 'next/link';
import type { Metadata } from 'next';
import { newsQuerySchema } from '@ai-news/shared';
import { NewsFeed } from '@/components/news-feed';
import { Button } from '@/components/ui/button';
import { fetchNews } from '@/lib/api-client';
import { banglaNumber, newsHref } from '@/lib/news-format';
import { JsonLd } from '@/components/json-ld';
import { siteDescription, siteHref, siteName, siteTitle, socialImage } from '@/lib/site-config';

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export const maxDuration = 120;

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams;
  const page = newsQuerySchema.shape.page.safeParse(Number(params.page ?? 1)).data ?? 1;
  const url = siteHref(page > 1 ? '/?page=' + page : '/');
  const title = page > 1 ? 'বিজ্ঞানের খবর — পাতা ' + banglaNumber.format(page) + ' | ' + siteName : siteTitle;
  return {
    title: { absolute: title },
    alternates: { canonical: url, languages: { 'bn-BD': url } },
    openGraph: { type: 'website', locale: 'bn_BD', siteName, title, description: siteDescription, url, images: [socialImage] },
    twitter: { card: 'summary_large_image', title, description: siteDescription, images: [socialImage] },
  };
}

export default async function Home({ searchParams }: Props) {
  const params = await searchParams;
  const category = 'science';
  const page = newsQuerySchema.shape.page.safeParse(Number(params.page ?? 1)).data ?? 1;
  const { articles, hasMore } = await fetchNews(category, page);

  return (
    <main id="main">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'Organization', '@id': siteHref('/#organization'), name: siteName, url: siteHref('/'), logo: { '@type': 'ImageObject', url: siteHref('/brand/logo-mark.png'), width: 512, height: 512 } },
          { '@type': 'WebSite', '@id': siteHref('/#website'), name: siteName, alternateName: 'Biggan Darpan', url: siteHref('/'), description: siteDescription, inLanguage: 'bn-BD', publisher: { '@id': siteHref('/#organization') } },
          {
            '@type': 'CollectionPage', '@id': siteHref(page > 1 ? '/?page=' + page : '/'),
            name: page > 1 ? 'বিজ্ঞানের খবর — পাতা ' + banglaNumber.format(page) : siteTitle,
            description: siteDescription, inLanguage: 'bn-BD', isPartOf: { '@id': siteHref('/#website') },
            mainEntity: { '@type': 'ItemList', itemListElement: articles.map((article, index) => ({
              '@type': 'ListItem', position: (page - 1) * 9 + index + 1, name: article.title,
              url: siteHref('/article/' + article.id),
            })) },
          },
        ],
      }} />
      <section aria-labelledby="latest-news" className="site-container grid gap-5 py-5 sm:py-8 lg:grid-cols-[3rem_1fr] lg:gap-6">
        <div className="lg:border-r lg:pr-3">
          <h1 id="latest-news" className="font-editorial text-3xl font-semibold lg:sticky lg:top-24 lg:[writing-mode:vertical-rl]">সর্বশেষ</h1>
        </div>
        <div className="min-w-0">
          {articles.length === 0 ? (
            <p className="border px-6 py-12 text-center text-muted-foreground">এখনো কোনো খবর নেই। উপরের বাটন দিয়ে শুরু করুন।</p>
          ) : (
            <NewsFeed articles={articles} />
          )}
          {(page > 1 || hasMore) && (
            <nav aria-label="খবরের পাতা" className="mt-8 flex items-center justify-center gap-4">
              {page > 1 && <Button asChild variant="outline"><Link href={newsHref(category, page - 1)}>আগের পাতা</Link></Button>}
              <span aria-current="page" className="border border-foreground px-4 py-2 text-sm">পাতা {banglaNumber.format(page)}</span>
              {hasMore && page < 1000 && <Button asChild variant="outline"><Link href={newsHref(category, page + 1)}>পরের পাতা</Link></Button>}
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
