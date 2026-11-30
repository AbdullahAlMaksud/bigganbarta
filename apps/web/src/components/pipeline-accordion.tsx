'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { PipelinePanel } from '@/components/pipeline-panel';

export function PipelineAccordion() {
  const [open, setOpen] = useState(false);
  return (
    <details id="collect-news" className="group mb-8 border border-foreground" onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 p-4 sm:px-6 [&::-webkit-details-marker]:hidden">
        <span><span className="block text-lg font-semibold">নতুন খবর আনতে চান?</span><span className="mt-1 block text-sm text-muted-foreground">ফ্রি হোস্টিংয়ে কীভাবে খবর আনবেন, দেখুন</span></span>
        <Plus className="size-5 shrink-0 transition-transform group-open:rotate-45" aria-hidden="true" />
      </summary>
      {open && <div className="border-t">
        <div className="space-y-2 bg-muted px-5 py-4 text-base leading-relaxed sm:px-6">
          <p>সাইটটি ফ্রি হোস্টিংয়ে চলছে। কিছুক্ষণ ব্যবহার না হলে নিউজ সার্ভার ঘুমিয়ে যায়। তাই প্রতিদিন নিজে থেকে নতুন খবর আসা নিশ্চিত নয়। আগে সেভ হওয়া খবরগুলো পড়তে পারবেন।</p>
          <p>নতুন খবর চাইলে নিচের বাটনে চাপুন। প্রথমবার সার্ভার চালু হতে প্রায় এক মিনিট লাগতে পারে। খবর সংগ্রহ, বাছাই ও অনুবাদের অগ্রগতি এখানেই দেখা যাবে।</p>
        </div>
        <PipelinePanel />
      </div>}
    </details>
  );
}
