export const i18n = {
  defaultLocale: 'en' as const,
  locales: ['en', 'bn'] as const,
};

export type Locale = (typeof i18n)['locales'][number];
