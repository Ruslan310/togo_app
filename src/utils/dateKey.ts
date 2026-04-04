export function toDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function todayKey(): string {
  return toDateKey(new Date());
}

import type { AppLocale } from '../i18n/types';
import { LOCALE_TO_INTL } from '../i18n/types';

/** Первая буква — заглавная, остальные — строчные (день недели / месяц во всех локалях). */
function titleCaseWord(word: string): string {
  if (!word) return word;
  return word.charAt(0).toLocaleUpperCase() + word.slice(1).toLocaleLowerCase();
}

export function formatHeaderDate(dateKey: string, locale: AppLocale): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  const tag = LOCALE_TO_INTL[locale];
  const formatter = new Intl.DateTimeFormat(tag, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const parts = formatter.formatToParts(date);
  return parts
    .map((p) =>
      p.type === 'weekday' || p.type === 'month' ? titleCaseWord(p.value) : p.value,
    )
    .join('');
}
