import 'server-only';

import en from './dictionaries/en.json' with { type: 'json' };

export const locales = ['en', 'pt-br'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale = 'en';

export type Dictionary = typeof en;

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import('./dictionaries/en.json').then((module) => module.default),
  'pt-br': () =>
    import('./dictionaries/pt-br.json').then((module) => module.default),
};

export const getDictionary = async (locale: string): Promise<Dictionary> => {
  // Check if the locale is valid by comparing against the locales array
  const validLocale = locales.find((l) => l === locale);

  if (!validLocale) {
    return dictionaries.en();
  }

  try {
    return await dictionaries[validLocale]();
  } catch (_error) {
    return dictionaries.en();
  }
};
