import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-black bg-background">
      <div className="site-container flex h-16 items-stretch">
        <Link href="/" aria-label="বিজ্ঞানবার্তা — প্রথম পাতা"
          className="flex shrink-0 items-center gap-2 border-r border-black pr-3 sm:gap-3 sm:pr-6">
          <img src="/brand/logo-mark.svg" alt="" width={40} height={40} className="size-9 sm:size-10" />
          <span className="font-editorial text-lg font-bold tracking-tight sm:text-2xl">বিজ্ঞানবার্তা</span>
        </Link>
        <nav aria-label="প্রধান নেভিগেশন" className="ml-auto flex items-stretch border-l border-black">
          <Link href="/#latest-news" className="flex items-center whitespace-nowrap border-r border-black px-2 text-sm font-medium transition-colors hover:bg-black hover:text-white sm:px-5 sm:text-base">সব খবর</Link>
          <Link href="/#sources" className="hidden items-center border-r border-black px-5 text-base font-medium transition-colors hover:bg-black hover:text-white md:flex">সংবাদমাধ্যম</Link>
          <Link href="/#collect-news" className="flex items-center whitespace-nowrap border-r border-black bg-black px-2 text-sm font-medium text-white transition-colors hover:bg-neutral-800 sm:px-5 sm:text-base">নতুন খবর</Link>
        </nav>
      </div>
    </header>
  );
}
