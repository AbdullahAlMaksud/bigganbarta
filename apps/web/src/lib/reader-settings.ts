import { z } from 'zod';

export const readerSettingsSchema = z.object({
  font: z.enum(['purno', 'noto', 'hind', 'inter', 'newsreader', 'playfair', 'mono']),
  fontSize: z.number().int().min(18).max(30),
  width: z.enum(['compact', 'comfortable', 'wide']),
  align: z.enum(['left', 'justify', 'center']),
  indent: z.boolean(),
  lineHeight: z.number().min(1.5).max(2.4),
  theme: z.enum(['light', 'dark', 'sepia', 'system']),
});
export type ReaderSettings = z.infer<typeof readerSettingsSchema>;
export const settingsStorageKey = 'bigganbarta-reader-settings-v1';
export const defaultReaderSettings: ReaderSettings = {
  font: 'purno', fontSize: 22, width: 'comfortable', align: 'left', indent: false, lineHeight: 1.9, theme: 'light',
};
export const readerFonts = [
  { value: 'purno', label: 'পূর্ণ', family: 'var(--font-purno), serif' },
  { value: 'noto', label: 'নোটো সেরিফ বাংলা', family: 'var(--font-editorial), serif' },
  { value: 'hind', label: 'হিন্দ শিলিগুড়ি', family: 'var(--font-bangla), sans-serif' },
  { value: 'inter', label: 'Inter + পূর্ণ', family: 'var(--font-inter), var(--font-purno), sans-serif' },
  { value: 'newsreader', label: 'Newsreader + পূর্ণ', family: 'var(--font-newsreader), var(--font-purno), serif' },
  { value: 'playfair', label: 'Playfair Display + পূর্ণ', family: 'var(--font-playfair), var(--font-purno), serif' },
  { value: 'mono', label: 'JetBrains Mono + পূর্ণ', family: 'var(--font-jetbrains), var(--font-purno), monospace' },
] as const;

export const themeBootstrap = `(function(){try{var p=JSON.parse(localStorage.getItem('${settingsStorageKey}')||'{}');var t=['light','dark','sepia','system'].includes(p.theme)?p.theme:'light';document.documentElement.dataset.theme=t==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):t;}catch(e){}})();`;
