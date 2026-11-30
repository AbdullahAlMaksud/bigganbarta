import Link from 'next/link';
import { newsQuerySchema, newsSources } from '@ai-news/shared';
import { NewsCard } from '@/components/news-card';
import { PipelinePanel } from '@/components/pipeline-panel';
import { Button } from '@/components/ui/button';
import { fetchNews } from '@/lib/api-client';
import { banglaNumber, newsHref } from '@/lib/news-format';

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export const maxDuration = 120;

export default async function Home({ searchParams }: Props) {
  const params = await searchParams;
  const category = 'science';
  const page = newsQuerySchema.shape.page.safeParse(Number(params.page ?? 1)).data ?? 1;
  const { articles, hasMore } = await fetchNews(category, page);

  return (
    <main id="main">
      <div className="site-container">
        <section aria-labelledby="headlines" className="py-10 sm:py-16">
          <h1 id="headlines" className="font-editorial text-4xl font-semibold tracking-tight sm:text-6xl">বিজ্ঞানের খবর</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            বিশ্বের বিজ্ঞানের খবর, AI-এর সহায়তায় সম্পূর্ণ বাংলায় অনূদিত।
          </p>
        </section>
        <PipelinePanel />
      </div>
      <nav aria-label="সংবাদমাধ্যম" className="border-y border-neutral-800 bg-neutral-950 text-white">
        <div className="site-container grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
          {newsSources.map((source) => (
            <a key={source.domain} href={'https://' + source.domain} lang="en"
              className="border-b border-r border-neutral-800 px-3 py-5 text-center font-mono text-xs tracking-wide underline-offset-4 hover:bg-neutral-900 hover:underline sm:py-7 lg:border-b-0">
              {source.name}
            </a>
          ))}
        </div>
      </nav>
      <section aria-labelledby="latest-news" className="site-container grid gap-7 py-10 sm:py-16 lg:grid-cols-[7rem_1fr] lg:gap-8">
        <div className="lg:border-r lg:pr-6">
          <h2 id="latest-news" className="font-editorial text-3xl font-semibold lg:sticky lg:top-8 lg:[writing-mode:vertical-rl]">সর্বশেষ</h2>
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
              <span className="text-sm text-muted-foreground">পাতা {banglaNumber.format(page)}</span>
              {hasMore && page < 1000 && <Button asChild variant="outline"><Link href={newsHref(category, page + 1)}>পরের পাতা</Link></Button>}
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
