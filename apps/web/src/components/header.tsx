import Link from 'next/link';
import { ReaderSettingsDialog } from '@/components/reader-settings-dialog';
import { SourcesDropdown } from '@/components/sources-dropdown';
import { PipelineDialog } from '@/components/pipeline-dialog';
import { siteName } from '@/lib/site-config';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="site-container flex h-16 items-center justify-between transition-[max-width,padding] duration-300 ease-in-out motion-reduce:transition-none">
        <Link href="/" aria-label={siteName + ' — প্রথম পাতা'}
          className="flex min-w-0 items-center gap-1.5 pr-1 sm:gap-3 sm:pr-6">
          <img src="/brand/logo-mark.svg" alt="" width={40} height={40} className="brand-mark size-7 shrink-0 opacity-90 sm:size-10" />
          <span className="truncate font-editorial text-base font-bold tracking-tight sm:text-2xl">{siteName}</span>
        </Link>
        <nav aria-label="প্রধান নেভিগেশন" className="flex shrink-0 items-center gap-0.5 sm:gap-1">
          <Link href="/#latest-news" className="hidden h-10 items-center whitespace-nowrap rounded-button px-3 text-base font-medium transition-colors hover:bg-accent sm:flex">সব খবর</Link>
          <SourcesDropdown />
          <ReaderSettingsDialog />
          <PipelineDialog />
        </nav>
      </div>
    </header>
  );
}
