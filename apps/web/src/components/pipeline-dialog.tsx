'use client';

import { useState } from 'react';
import { PipelinePanel } from '@/components/pipeline-panel';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

export function PipelineDialog() {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="h-16 border-r border-border px-2 text-sm font-medium hover:opacity-80 sm:px-5 sm:text-base">নতুন খবর</Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85dvh] w-[calc(100%-2rem)] max-w-3xl gap-0 overflow-y-auto p-0" data-lenis-prevent>
        <DialogHeader className="border-b p-5 pr-12 text-left sm:px-6">
          <DialogTitle className="text-xl">নতুন খবর আনতে চান?</DialogTitle>
          <DialogDescription className="text-base">ফ্রি হোস্টিংয়ে কীভাবে খবর আনবেন, দেখুন।</DialogDescription>
        </DialogHeader>
        <div className="space-y-2 bg-muted px-5 py-4 text-base leading-relaxed sm:px-6">
          <p>সাইটটি ফ্রি হোস্টিংয়ে চলছে। ভিজিট করলে সার্ভার জাগবে; গত ২৪ ঘণ্টায় সফল রান না থাকলে খবর সংগ্রহ ও অনুবাদ শুরু হবে। কেউ সাইটে না এলে ঘড়ি ধরে প্রতিদিন রান হওয়ার নিশ্চয়তা নেই। আগে সেভ হওয়া খবরগুলো পড়তে পারবেন।</p>
          <p>এখনই নতুন রান চাইলে নিচের বাটনে চাপুন। সার্ভার জাগতে প্রায় এক মিনিট লাগতে পারে; অনুবাদ প্রস্তুত হতে আরও সময় লাগে। অগ্রগতি এখানেই দেখা যাবে। মোডাল বন্ধ করলেও শুরু করা রান চলতে থাকবে।</p>
        </div>
        {open && <PipelinePanel onArticleOpen={() => setOpen(false)} />}
      </DialogContent>
    </Dialog>
  );
}
