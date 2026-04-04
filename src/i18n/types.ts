export type AppLocale = 'en' | 'fr' | 'uk' | 'es' | 'de' | 'pt';

export const APP_LOCALES: AppLocale[] = ['en', 'fr', 'uk', 'es', 'de', 'pt'];

export const LOCALE_TO_INTL: Record<AppLocale, string> = {
  en: 'en-US',
  fr: 'fr-FR',
  uk: 'uk-UA',
  es: 'es-ES',
  de: 'de-DE',
  pt: 'pt-BR',
};
