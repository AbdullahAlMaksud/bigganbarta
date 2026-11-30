'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { defaultReaderSettings, legacySettingsStorageKey, readerFonts, readerSettingsSchema, readerThemes, settingsStorageKey, type ReaderSettings } from '@/lib/reader-settings';

const SettingsContext = createContext<{
  settings: ReaderSettings;
  update: (changes: Partial<ReaderSettings>) => void;
  reset: () => void;
} | null>(null);

export function ReaderSettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState(defaultReaderSettings);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    function restore(value: string | null) {
      try {
        const result = readerSettingsSchema.safeParse({ ...defaultReaderSettings, ...JSON.parse(value ?? '{}') });
        setSettings(result.success ? result.data : defaultReaderSettings);
      } catch { setSettings(defaultReaderSettings); }
    }
    try { restore(localStorage.getItem(settingsStorageKey) ?? localStorage.getItem(legacySettingsStorageKey)); } catch { /* Storage may be unavailable. */ }
    setReady(true);
    function onStorage(event: StorageEvent) { if (event.key === settingsStorageKey || event.key === null) restore(event.newValue); }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const root = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const applyTheme = () => { root.dataset.theme = settings.theme === 'system' ? (media.matches ? 'dark' : 'light') : settings.theme; };
    applyTheme();
    media.addEventListener('change', applyTheme);
    root.style.setProperty('--reader-font-family', readerFonts.find(({ value }) => value === settings.font)!.family);
    root.style.setProperty('--reader-font-size', settings.fontSize + 'px');
    root.style.setProperty('--reader-line-height', String(settings.lineHeight));
    root.style.setProperty('--reader-paragraph-gap', settings.paragraphSpacing + 'px');
    root.style.setProperty('--reader-align', settings.align);
    root.style.setProperty('--reader-indent', settings.indent ? '1.5em' : '0');
    const widths = { compact: ['44rem', '64rem'], comfortable: ['54rem', '80rem'], wide: ['68rem', '96rem'] };
    root.style.setProperty('--reader-width', widths[settings.width][0]!);
    root.style.setProperty('--site-width', widths[settings.width][1]!);
    try { localStorage.setItem(settingsStorageKey, JSON.stringify(settings)); } catch { /* Preferences still work for this session. */ }
    return () => media.removeEventListener('change', applyTheme);
  }, [settings, ready]);

  useEffect(() => {
    if (!ready) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== 'd' || event.altKey || event.ctrlKey || event.metaKey || event.repeat || event.isComposing || event.defaultPrevented) return;
      if (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable], [role="textbox"], [role="combobox"], [role="listbox"], [role="option"]')) return;
      event.preventDefault();
      setSettings((current) => {
        const index = readerThemes.findIndex(({ value }) => value === current.theme);
        return { ...current, theme: readerThemes[(index + 1) % readerThemes.length]!.value };
      });
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [ready]);

  return <SettingsContext.Provider value={{ settings, update: (changes) => setSettings((current) => readerSettingsSchema.parse({ ...current, ...changes })), reset: () => setSettings(defaultReaderSettings) }}>{children}</SettingsContext.Provider>;
}

export function useReaderSettings() {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('Reader settings provider is missing');
  return context;
}
