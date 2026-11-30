import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <main id="main" className="site-container py-16">
      <h1 className="mb-6 text-4xl font-semibold">খবরটি পাওয়া যায়নি</h1>
      <Button asChild variant="outline"><Link href="/">সব খবরে ফিরুন</Link></Button>
    </main>
  );
}
