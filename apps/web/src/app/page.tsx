import Link from 'next/link';
import type { Metadata } from 'next';
import { newsQuerySchema } from '@ai-news/shared';
import { NewsCard } from '@/components/news-card';
import { PipelineAccordion } from '@/components/pipeline-accordion';
import { Button } from '@/components/ui/button';
import { fetchNews } from '@/lib/api-client';
import { banglaNumber, newsHref } from '@/lib/news-format';
import { JsonLd } from '@/components/json-ld';
import { siteDescription, siteHref, siteName, socialImage } from '@/lib/site-config';

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export const maxDuration = 120;

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams;
  const page = newsQuerySchema.shape.page.safeParse(Number(params.page ?? 1)).data ?? 1;
  const url = siteHref(page > 1 ? '/?page=' + page : '/');
  const title = page > 1 ? 'বিজ্ঞানের খবর — পাতা ' + banglaNumber.format(page) : 'বিজ্ঞানবার্তা — বিশ্বের বিজ্ঞান, সহজ বাংলায়';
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
          { '@type': 'WebSite', '@id': siteHref('/#website'), name: siteName, url: siteHref('/'), description: siteDescription, inLanguage: 'bn-BD', publisher: { '@id': siteHref('/#organization') } },
        ],
      }} />
      <div className="site-container">
        <section aria-labelledby="headlines" className="py-10 sm:py-16">
          <h1 id="headlines" className="font-editorial text-4xl font-semibold tracking-tight sm:text-6xl">বিজ্ঞানের খবর</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            বিশ্বের বিজ্ঞানের খবর, AI-এর সহায়তায় সম্পূর্ণ বাংলায় অনূদিত।
          </p>
        </section>
        <PipelineAccordion />
      </div>
      <section aria-labelledby="latest-news" className="site-container grid gap-7 py-10 sm:py-16 lg:grid-cols-[7rem_1fr] lg:gap-8">
        <div className="lg:border-r lg:pr-6">
          <h2 id="latest-news" className="font-editorial text-3xl font-semibold lg:sticky lg:top-24 lg:[writing-mode:vertical-rl]">সর্বশেষ</h2>
        </div>
        <div className="min-w-0">
          {articles.length === 0 ? (
            <p className="border px-6 py-12 text-center text-muted-foreground">এখনো কোনো খবর নেই। উপরের বাটন দিয়ে শুরু করুন।</p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {articles.map((article, index) => <NewsCard key={article.id} article={article} featured={index === 0} />)}
            </div>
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
