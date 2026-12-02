'use client';

import { useEffect, useState } from 'react';
import { LayoutGrid, List } from 'lucide-react';
import type { ArticlePreview } from '@ai-news/shared';
import { NewsCard } from '@/components/news-card';
import { Button } from '@/components/ui/button';
import { siteIntro } from '@/lib/site-config';

type View = 'grid' | 'list';
const storageKey = 'biggandorpon-news-view';

export function NewsFeed({ articles }: { articles: ArticlePreview[] }) {
  const [view, setView] = useState<View>('grid');
  useEffect(() => {
    try { if (localStorage.getItem(storageKey) === 'list') setView('list'); } catch { /* Storage may be unavailable. */ }
  }, []);
  function changeView(next: View) {
    setView(next);
    try { localStorage.setItem(storageKey, next); } catch { /* The selection still works for this visit. */ }
  }
  const [featured, ...rest] = articles;
  return (
    <div className="space-y-4" data-news-view={view}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">{siteIntro}</p>
        <div role="group" aria-label="খবর দেখার ধরন" className="flex shrink-0 justify-end gap-2">
        <Button variant={view === 'grid' ? 'default' : 'outline'} aria-pressed={view === 'grid'} onClick={() => changeView('grid')} className="h-10 text-base"><LayoutGrid aria-hidden="true" />গ্রিড</Button>
        <Button variant={view === 'list' ? 'default' : 'outline'} aria-pressed={view === 'list'} onClick={() => changeView('list')} className="h-10 text-base"><List aria-hidden="true" />লিস্ট</Button>
        </div>
      </div>
      {featured && <NewsCard article={featured} featured />}
      <div className={view === 'grid' ? 'grid grid-cols-2 gap-3 sm:gap-4' : 'grid gap-3'} data-news-cards>
        {rest.map((article) => <NewsCard key={article.id} article={article} list={view === 'list'} />)}
      </div>
    </div>
  );
}
