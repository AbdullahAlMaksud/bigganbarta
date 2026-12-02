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
          className="flex min-w-0 items-center pr-2 sm:pr-6">
          <img src="/brand/logo-lockup.svg?v=4" alt="" width={551} height={154}
            className="brand-wordmark block h-auto w-[11.5rem] min-w-0 max-w-full sm:w-[13.5rem]" />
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
