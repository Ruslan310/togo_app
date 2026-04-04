import { LocaleConfig } from 'react-native-calendars';
import type { AppLocale } from './types';
import { LOCALE_TO_INTL } from './types';
import { translate } from './translations';

function monthNames(localeTag: string, short: boolean): string[] {
  return Array.from({ length: 12 }, (_, i) =>
    new Date(2000, i, 1).toLocaleDateString(localeTag, {
      month: short ? 'short' : 'long',
    }),
  );
}

function dayNames(localeTag: string, short: boolean): string[] {
  const sun = new Date(2023, 0, 1);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(sun);
    d.setDate(sun.getDate() + i);
    return d.toLocaleDateString(localeTag, { weekday: short ? 'short' : 'long' });
  });
}

export function registerCalendarLocale(locale: AppLocale): void {
  const tag = LOCALE_TO_INTL[locale];
  LocaleConfig.locales[locale] = {
    monthNames: monthNames(tag, false),
    monthNamesShort: monthNames(tag, true),
    dayNames: dayNames(tag, false),
    dayNamesShort: dayNames(tag, true),
    today: translate(locale, 'calendar_today'),
  };
  LocaleConfig.defaultLocale = locale;
}

export function ensureAllCalendarLocalesRegistered(): void {
  const locales: AppLocale[] = ['en', 'fr', 'uk', 'es', 'de', 'pt'];
  locales.forEach((loc) => {
    if (!LocaleConfig.locales[loc]) {
      registerCalendarLocale(loc);
    }
  });
}
