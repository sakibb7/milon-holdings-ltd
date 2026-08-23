import 'server-only';
import type { Locale } from '@/i18n';

const dictionaries = {
  en: () => import('@/dictionaries/en').then((m) => m.en),
  bn: () => import('@/dictionaries/bn').then((m) => m.bn),
};

export const getDictionary = async (locale: Locale) => dictionaries[locale]();
