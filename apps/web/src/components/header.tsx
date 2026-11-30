import Link from 'next/link';
import { ReaderSettingsDialog } from '@/components/reader-settings-dialog';
import { SourcesDropdown } from '@/components/sources-dropdown';
import { PipelineDialog } from '@/components/pipeline-dialog';
import { siteName } from '@/lib/site-config';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="site-container flex h-16 items-stretch !px-4 sm:!px-8 lg:!px-12">
        <Link href="/" aria-label={siteName + ' — প্রথম পাতা'}
          className="flex shrink-0 items-center gap-2 pr-2 sm:gap-3 sm:pr-6">
          <img src="/brand/logo-mark.svg" alt="" width={40} height={40} className="brand-mark size-8 sm:size-10" />
          <span className="font-editorial whitespace-nowrap text-lg font-bold tracking-tight sm:text-2xl">{siteName}</span>
        </Link>
        <nav aria-label="প্রধান নেভিগেশন" className="ml-auto flex items-stretch border-l border-border">
          <Link href="/#latest-news" className="hidden items-center whitespace-nowrap border-r border-border px-4 text-base font-medium transition-colors hover:bg-primary hover:text-primary-foreground sm:flex">সব খবর</Link>
          <SourcesDropdown />
          <ReaderSettingsDialog />
          <PipelineDialog />
        </nav>
      </div>
    </header>
  );
}
