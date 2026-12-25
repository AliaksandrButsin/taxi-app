import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { loadJson, saveJson, StorageKeys } from '../storage';
import { isLanguageCode } from './languages';
import { translate, type MessageKey } from './catalog';
import { loadAllLocales } from './loadLocales';

type I18nValue = {
  language: string;
  ready: boolean;
  setLanguage: (code: string) => Promise<void>;
  t: (key: MessageKey, vars?: Record<string, string | number>) => string;
};

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState('en');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      loadAllLocales();
      const stored = await loadJson<string>(StorageKeys.language, 'en');
      if (mounted) {
        setLanguageState(isLanguageCode(stored) ? stored : 'en');
        setReady(true);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const setLanguage = useCallback(async (code: string) => {
    const next = isLanguageCode(code) ? code : 'en';
    setLanguageState(next);
    await saveJson(StorageKeys.language, next);
  }, []);

  const t = useCallback(
    (key: MessageKey, vars?: Record<string, string | number>) => translate(language, key, vars),
    [language],
  );

  const value = useMemo(
    () => ({ language, ready, setLanguage, t }),
    [language, ready, setLanguage, t],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
