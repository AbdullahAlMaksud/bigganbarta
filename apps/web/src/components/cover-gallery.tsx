'use client';

import { useState } from 'react';
import type { CoverImage } from '@ai-news/shared';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { banglaNumber } from '@/lib/news-format';

type Props = {
  images: CoverImage[];
  title: string;
  compact?: boolean;
  sourceName?: string;
  hideCaption?: boolean;
  stacked?: boolean;
};

export function CoverGallery({ images, title, compact = false, sourceName, hideCaption = false, stacked = false }: Props) {
  const [selected, setSelected] = useState(0);
  const [failed, setFailed] = useState<string[]>([]);
  const available = images.filter((image) => !failed.includes(image.src));
  const image = available[selected] ?? available[0];
  if (!image) return images.length > 0
    ? <p className={cn('flex h-full items-center justify-center border bg-muted text-center text-muted-foreground', compact && stacked ? 'p-2 text-xs sm:min-h-44 sm:p-4 sm:text-sm' : 'min-h-44 p-4 text-sm')}>ছবিটি লোড করা যায়নি।</p>
    : null;

  function hideImage() {
    setFailed((previous) => [...previous, image!.src]);
    setSelected(0);
  }

  return (
    <figure className={compact ? 'h-full' : undefined}>
      <div className={cn('overflow-hidden bg-muted', compact ? stacked ? 'h-full sm:min-h-44' : 'h-full min-h-44' : 'aspect-[16/10] border')}>
        <img
          src={image.src} alt={compact ? '' : image.alt || title}
          width={1200} height={750} loading="lazy" decoding="async"
          referrerPolicy="no-referrer" onError={hideImage}
          className={cn('w-full object-cover grayscale',
            compact ? stacked ? 'h-full sm:min-h-44' : 'h-full min-h-44'
              : 'h-full transition-[filter] duration-300 hover:grayscale-0 motion-reduce:transition-none')}
        />
      </div>
      {!compact && !hideCaption && (
        <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
          <span>{image.credit || (sourceName ? 'ছবির উৎস — ' + sourceName : 'মূল প্রতিবেদনের ছবি')}</span>
          {available.length > 1 && (
            <div role="group" aria-label="কভার ছবি বেছে নিন" className="flex flex-wrap gap-1">
              {available.map((item, index) => (
                <Button key={item.src} type="button" size="sm"
                  variant={image.src === item.src ? 'default' : 'outline'}
                  aria-pressed={image.src === item.src}
                  aria-label={'ছবি ' + banglaNumber.format(index + 1)}
                  onClick={() => setSelected(index)}
                  className="h-8 min-w-8 px-2 text-sm">
                  {banglaNumber.format(index + 1)}
                </Button>
              ))}
            </div>
          )}
        </figcaption>
      )}
    </figure>
  );
}
