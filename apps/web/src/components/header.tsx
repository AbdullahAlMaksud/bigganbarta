import Link from 'next/link';

export function Header() {
  return (
    <header className="border-b border-foreground">
      <div className="site-container flex h-20 items-center">
        <Link href="/" className="font-editorial text-3xl font-bold tracking-tight">বিজ্ঞানবার্তা</Link>
      </div>
    </header>
  );
}
