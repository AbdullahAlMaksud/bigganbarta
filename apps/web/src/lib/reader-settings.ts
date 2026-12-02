import { z } from 'zod';

export const readerSettingsSchema = z.object({
  font: z.enum(['purno', 'bornomala', 'noto', 'hind', 'inter', 'newsreader', 'playfair', 'mono']),
  fontSize: z.number().int().min(18).max(30),
  width: z.enum(['compact', 'comfortable', 'wide']),
  align: z.enum(['left', 'justify', 'center']),
  indent: z.boolean(),
  lineHeight: z.number().min(1.5).max(2.4),
  paragraphSpacing: z.number().int().min(8).max(48),
  theme: z.enum(['light', 'dark', 'sepia', 'slate', 'forest', 'rose', 'solarized', 'lavender', 'system']),
});
export type ReaderSettings = z.infer<typeof readerSettingsSchema>;
export const settingsStorageKey = 'biggandorpon-reader-settings-v2';
export const legacySettingsStorageKey = 'biggandorpon-reader-settings-v1';
export const defaultReaderSettings: ReaderSettings = {
  font: 'noto',
  fontSize: 20,
  width: 'comfortable',
  align: 'justify',
  indent: true,
  lineHeight: 1.7,
  paragraphSpacing: 20,
  theme: 'light',
};
export const readerFonts = [
  { value: 'purno', label: 'পূর্ণ', family: 'var(--font-purno), serif' },
  { value: 'bornomala', label: 'বর্ণমালা ভিনটেজ', family: 'var(--font-bornomala), var(--font-editorial), serif' },
  { value: 'noto', label: 'নোটো সেরিফ বাংলা', family: 'var(--font-editorial), serif' },
  { value: 'hind', label: 'হিন্দ শিলিগুড়ি', family: 'var(--font-bangla), sans-serif' },
  { value: 'inter', label: 'Inter + নোটো সেরিফ', family: 'var(--font-inter), var(--font-editorial), serif' },
  { value: 'newsreader', label: 'Newsreader + নোটো সেরিফ', family: 'var(--font-newsreader), var(--font-editorial), serif' },
  { value: 'playfair', label: 'Playfair Display + নোটো সেরিফ', family: 'var(--font-playfair), var(--font-editorial), serif' },
  { value: 'mono', label: 'JetBrains Mono + নোটো সেরিফ', family: 'var(--font-jetbrains), var(--font-editorial), monospace' },
] as const;

const pageWidths = {
  compact: { reader: '44rem', site: '64rem' },
  comfortable: { reader: '54rem', site: '80rem' },
  wide: { reader: '68rem', site: '96rem' },
};

export function readerStyle(settings: ReaderSettings): Record<`--${string}`, string> {
  const widths = pageWidths[settings.width];
  return {
    '--reader-font-family': readerFonts.find(({ value }) => value === settings.font)!.family,
    '--reader-font-size': `${settings.fontSize}px`,
    '--reader-line-height': String(settings.lineHeight),
    '--reader-paragraph-gap': `${settings.paragraphSpacing}px`,
    '--reader-align': settings.align,
    '--reader-indent': settings.indent ? '1.5em' : '0',
    '--reader-width': widths.reader,
    '--site-width': widths.site,
  };
}

export const readerThemes: { value: ReaderSettings['theme']; label: string; swatch: string }[] = [
  { value: 'light', label: 'সাদা', swatch: '#fff' },
  { value: 'dark', label: 'কালো', swatch: '#141414' },
  { value: 'sepia', label: 'কাগজ', swatch: '#f3ebde' },
  { value: 'slate', label: 'রাত', swatch: '#17212e' },
  { value: 'forest', label: 'সবুজ', swatch: '#e7efe7' },
  { value: 'rose', label: 'গোলাপি', swatch: '#f9e9ed' },
  { value: 'solarized', label: 'বালুকা', swatch: '#f7edce' },
  { value: 'lavender', label: 'ল্যাভেন্ডার', swatch: '#eee9f8' },
  { value: 'system', label: 'ডিভাইস', swatch: 'linear-gradient(90deg,#fff 50%,#141414 50%)' },
];

export const themeBootstrap = `(function(){try{var p=JSON.parse(localStorage.getItem('${settingsStorageKey}')||localStorage.getItem('${legacySettingsStorageKey}')||'{}');var t=${JSON.stringify(readerThemes.map(({ value }) => value))}.includes(p.theme)?p.theme:'${defaultReaderSettings.theme}';document.documentElement.dataset.theme=t==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):t;}catch(e){}})();`;
