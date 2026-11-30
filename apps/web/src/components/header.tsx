import Link from 'next/link';
import { ReaderSettingsDialog } from '@/components/reader-settings-dialog';
import { SourcesDropdown } from '@/components/sources-dropdown';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-foreground bg-background">
      <div className="site-container flex h-16 items-stretch !px-4 sm:!px-8 lg:!px-12">
        <Link href="/" aria-label="বিজ্ঞানবার্তা — প্রথম পাতা"
          className="flex shrink-0 items-center gap-2 border-r border-foreground pr-2 sm:gap-3 sm:pr-6">
          <img src="/brand/logo-mark.svg" alt="" width={40} height={40} className="brand-mark size-8 sm:size-10" />
          <span className="font-editorial text-lg font-bold tracking-tight sm:text-2xl">বিজ্ঞানবার্তা</span>
        </Link>
        <nav aria-label="প্রধান নেভিগেশন" className="ml-auto flex items-stretch border-l border-foreground">
          <Link href="/#latest-news" className="hidden items-center whitespace-nowrap border-r border-foreground px-4 text-base font-medium transition-colors hover:bg-primary hover:text-primary-foreground sm:flex">সব খবর</Link>
          <SourcesDropdown />
          <ReaderSettingsDialog />
          <Link href="/#collect-news" className="flex items-center whitespace-nowrap border-r border-foreground bg-primary px-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-80 sm:px-5 sm:text-base">নতুন খবর</Link>
        </nav>
      </div>
    </header>
  );
}
