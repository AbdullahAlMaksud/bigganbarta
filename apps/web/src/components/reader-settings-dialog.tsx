'use client';

import { Settings2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useReaderSettings } from '@/components/reader-settings-provider';
import { readerFonts, type ReaderSettings } from '@/lib/reader-settings';
import { banglaNumber } from '@/lib/news-format';

const selectClass = 'mt-2 h-11 w-full border border-input bg-background px-3 text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring';

export function ReaderSettingsDialog() {
  const { settings, update, reset } = useReaderSettings();
  return (
    <Dialog>
      <DialogTrigger asChild><Button variant="ghost" aria-label="পড়ার সেটিংস" className="h-16 w-10 border-r border-foreground px-0 sm:w-14"><Settings2 className="!size-5" aria-hidden="true" /></Button></DialogTrigger>
      <DialogContent className="max-h-[85dvh] overflow-y-auto border-foreground sm:max-w-xl" data-lenis-prevent>
        <DialogHeader>
          <DialogTitle className="text-2xl">পড়ার সেটিংস</DialogTitle>
          <DialogDescription className="text-base">নিজের মতো সাজিয়ে পড়ুন। এই ব্রাউজারেই আপনার পছন্দ সেভ থাকবে।</DialogDescription>
        </DialogHeader>
        <div className="grid gap-5 py-2">
          <label className="text-base font-semibold">ফন্ট
            <select aria-label="ফন্ট" className={selectClass} value={settings.font} onChange={(event) => update({ font: event.target.value as ReaderSettings['font'] })}>
              {readerFonts.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
            </select>
            <span className="mt-2 block text-sm font-normal text-muted-foreground">ইংরেজি ফন্টের সঙ্গে বাংলা অক্ষরের জন্য পূর্ণ ব্যবহার হবে।</span>
          </label>
          <label className="text-base font-semibold">লেখার আকার <span className="float-right font-normal">{banglaNumber.format(settings.fontSize)} পিক্সেল</span>
            <input aria-label="লেখার আকার" className="mt-3 w-full accent-current" type="range" min={18} max={30} step={1} value={settings.fontSize} onChange={(event) => update({ fontSize: Number(event.target.value) })} />
          </label>
          <div className="grid grid-cols-2 gap-4">
            <label className="text-base font-semibold">পাতার প্রস্থ
              <select aria-label="পাতার প্রস্থ" className={selectClass} value={settings.width} onChange={(event) => update({ width: event.target.value as ReaderSettings['width'] })}>
                <option value="compact">সরু</option><option value="comfortable">স্বাভাবিক</option><option value="wide">প্রশস্ত</option>
              </select>
            </label>
            <label className="text-base font-semibold">লেখার বিন্যাস
              <select aria-label="লেখার বিন্যাস" className={selectClass} value={settings.align} onChange={(event) => update({ align: event.target.value as ReaderSettings['align'] })}>
                <option value="left">বামে</option><option value="justify">দুই পাশে সমান</option><option value="center">মাঝে</option>
              </select>
            </label>
          </div>
          <label className="text-base font-semibold">লাইনের ফাঁক <span className="float-right font-normal">{banglaNumber.format(settings.lineHeight)}</span>
            <input aria-label="লাইনের ফাঁক" className="mt-3 w-full accent-current" type="range" min={1.5} max={2.4} step={0.1} value={settings.lineHeight} onChange={(event) => update({ lineHeight: Number(event.target.value) })} />
          </label>
          <label className="flex min-h-11 items-center gap-3 border p-3 text-base"><input type="checkbox" className="size-4 accent-current" checked={settings.indent} onChange={(event) => update({ indent: event.target.checked })} />অনুচ্ছেদের প্রথম লাইন একটু ভেতরে</label>
          <fieldset>
            <legend className="mb-2 text-base font-semibold">থিম</legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {([['light', 'সাদা'], ['dark', 'কালো'], ['sepia', 'কাগজ'], ['system', 'ডিভাইস']] as const).map(([theme, label]) => (
                <Button key={theme} type="button" variant={settings.theme === theme ? 'default' : 'outline'} aria-pressed={settings.theme === theme} onClick={() => update({ theme })} className="min-h-11 text-base">{label}</Button>
              ))}
            </div>
          </fieldset>
          <p className="border bg-muted p-4" style={{ fontFamily: readerFonts.find(({ value }) => value === settings.font)!.family, fontSize: settings.fontSize, lineHeight: settings.lineHeight, textAlign: settings.align }}>বিজ্ঞান আমাদের প্রশ্ন করতে শেখায়। ছোট একটি প্রশ্ন থেকেই শুরু হতে পারে নতুন আবিষ্কার। Science begins with curiosity.</p>
          <Button type="button" variant="outline" onClick={reset} className="min-h-11 text-base">ডিফল্ট সেটিংসে ফিরুন</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
