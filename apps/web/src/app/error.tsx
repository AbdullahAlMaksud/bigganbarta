'use client';

import { Button } from '@/components/ui/button';

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main id="main" className="site-container py-16">
      <h1 className="mb-3 text-4xl font-semibold">খবর লোড করা যায়নি</h1>
      <p className="mb-6 text-muted-foreground">একটু পরে আবার চেষ্টা করুন।</p>
      <Button variant="outline" onClick={reset}>আবার চেষ্টা করুন</Button>
    </main>
  );
}
