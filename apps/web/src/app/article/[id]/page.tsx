import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { articleIdSchema } from '@ai-news/shared';
import { fetchArticle } from '@/lib/api-client';
import { banglaNumber, formatNewsDate } from '@/lib/news-format';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CoverGallery } from '@/components/cover-gallery';
import { ArticleBody } from '@/components/article-body';

type Props = { params: Promise<{ id: string }> };

export const maxDuration = 120;

const loadArticle = cache(async (id: string) => {
  const parsed = articleIdSchema.safeParse(id);
  if (!parsed.success) notFound();
  const article = await fetchArticle(parsed.data);
  if (!article) notFound();
  return article;
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await loadArticle((await params).id);
  return { title: article.title, description: article.excerpt };
}

export default async function ArticlePage({ params }: Props) {
  const article = await loadArticle((await params).id);
  return (
    <main id="main" className="mx-auto max-w-[54rem] px-5 pb-20 pt-8 sm:px-8 sm:pt-12">
      <Button asChild variant="outline" className="mb-8"><Link href="/">সব খবর</Link></Button>
      <article>
        <header>
          <div className="mb-5 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
            <time dateTime={article.publishedDate}>{formatNewsDate(article.publishedDate)}</time>
            {article.sourceCount > 1 && <Badge variant="outline" className="font-normal text-sm">{banglaNumber.format(article.sourceCount)}টি সংবাদমাধ্যম</Badge>}
          </div>
          <h1 className="font-editorial text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">{article.title}</h1>
        </header>
        {article.coverImages.length > 0 && (
          <div className="mt-8">
            <CoverGallery images={article.coverImages} title={article.title} sourceName={article.translatedSource?.name} />
          </div>
        )}
        <Alert role="note" aria-label="অনুবাদ সম্পর্কে" className="mt-8 border-l-2 border-l-foreground">
          <AlertDescription className="text-base leading-relaxed text-muted-foreground">
            {article.translation.length > 0
              ? 'এই প্রতিবেদনটি কৃত্রিম বুদ্ধিমত্তা (AI) দিয়ে বাংলায় অনুবাদ করা হয়েছে। অনুবাদে ভুল বা অর্থগত অসংগতি থাকতে পারে।'
              : 'এই লেখাটি কৃত্রিম বুদ্ধিমত্তা (AI) দিয়ে তৈরি বাংলা সারাংশ।'}
            {article.translatedSource && (
              <a className="ml-1 text-foreground underline underline-offset-4" href={article.translatedSource.url}>
                মূল প্রতিবেদন পড়ুন
              </a>
            )}
          </AlertDescription>
        </Alert>
        <ArticleBody body={article.body} fallback={article.translation.length > 0 ? article.translation : article.summary} />
        <Separator />
        <section aria-labelledby="sources" className="pt-7">
          <h2 id="sources" className="mb-4 text-xl font-semibold">মূল সংবাদসূত্র</h2>
          <ul className="flex flex-wrap gap-2">
            {article.originalSources.map((source) => (
              <li key={source.url}>
                <Button asChild variant="outline"><a href={source.url} lang="en">{source.name}</a></Button>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
