import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Lang } from './translations';
import { translations } from './translations';

type DeepReadonlyAsString<T> = T extends string
  ? string
  : { [K in keyof T]: DeepReadonlyAsString<T[K]> };

type Translation = DeepReadonlyAsString<typeof translations['en']>;

type LangContextValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Translation;
};

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    if (typeof window === 'undefined') return 'en';
    const stored = localStorage.getItem('cayo-lang');
    return stored === 'es' || stored === 'en' ? stored : 'en';
  });

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem('cayo-lang', l);
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value: LangContextValue = {
    lang,
    setLang,
    t: translations[lang],
  };

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used within LangProvider');
  return ctx;
}
