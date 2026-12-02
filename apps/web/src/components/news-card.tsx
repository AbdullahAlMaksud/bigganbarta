import Link from 'next/link';
import type { ArticlePreview } from '@ai-news/shared';
import { banglaNumber, formatNewsDate } from '@/lib/news-format';
import { Card } from '@/components/ui/card';
import { CoverGallery } from '@/components/cover-gallery';
import { cn } from '@/lib/utils';

export function NewsCard({ article, featured = false, list = false }: { article: ArticlePreview; featured?: boolean; list?: boolean }) {
  return (
    <Card className="group h-full overflow-hidden transition-colors hover:border-input focus-within:border-ring" data-featured={featured || undefined}>
      <Link href={'/article/' + article.id} aria-labelledby={'title-' + article.id}
        className={cn('grid h-full', article.coverImages.length > 0
          ? featured ? 'grid-cols-1 sm:grid-cols-[36%_1fr]' : list ? 'grid-cols-[28%_1fr] sm:grid-cols-[10rem_1fr]' : 'grid-cols-1 grid-rows-[auto_1fr] sm:grid-cols-[32%_1fr] sm:grid-rows-1'
          : 'grid-cols-1')}>
        {article.coverImages.length > 0 && (
          <div className={cn('overflow-hidden bg-muted',
            featured ? 'min-h-44 aspect-[16/10] border-b sm:aspect-auto sm:border-b-0 sm:border-r'
              : list ? 'min-h-44 border-r' : 'aspect-[16/10] border-b sm:min-h-44 sm:aspect-auto sm:border-b-0 sm:border-r')}>
            <CoverGallery images={article.coverImages} title={article.title} compact stacked={!featured && !list} />
          </div>
        )}
        <div className={cn('flex flex-col', featured ? 'p-5 sm:p-8' : list ? 'p-5' : 'p-3 sm:p-5')}>
          <div className={cn('mb-3 flex flex-wrap gap-x-3 gap-y-1 leading-relaxed text-muted-foreground', featured || list ? 'text-sm' : 'text-xs sm:text-sm')}>
            <time dateTime={article.publishedDate}>{formatNewsDate(article.publishedDate)}</time>
            {article.sourceCount > 1 && <span>{banglaNumber.format(article.sourceCount)}টি সংবাদমাধ্যম</span>}
          </div>
          <h2 id={'title-' + article.id}
            className={cn('font-editorial font-semibold leading-snug tracking-tight transition-opacity group-hover:opacity-75',
              featured ? 'text-2xl sm:text-3xl' : list ? 'text-xl sm:text-[1.4rem]' : 'text-base sm:text-[1.4rem]')}>
            {article.title}
          </h2>
          <p className={cn('mt-3 line-clamp-2 leading-relaxed text-muted-foreground', featured ? 'text-base sm:line-clamp-3' : 'text-sm')}>
            {article.excerpt}
          </p>
          <span className="mt-auto pt-5 text-sm opacity-70 transition-opacity group-hover:opacity-100">সম্পূর্ণ পড়ুন</span>
        </div>
      </Link>
    </Card>
  );
}
