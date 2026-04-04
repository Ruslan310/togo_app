import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  ensureAllCalendarLocalesRegistered,
  registerCalendarLocale,
} from '../i18n/calendarLocales';
import type { AppLocale } from '../i18n/types';
import type { TranslationKey } from '../i18n/translations';
import { translate } from '../i18n/translations';
import { todayKey } from '../utils/dateKey';
import { darkColors, lightColors, ThemeColors, ThemeName } from '../theme/colors';

const STORAGE_KEY = '@todo_app_state_v1';

export type Todo = {
  id: string;
  text: string;
  date: string;
  completed: boolean;
  order: number;
};

type PersistedState = {
  todos: Todo[];
  theme: ThemeName;
  selectedDate: string | null;
  locale: AppLocale;
};

type AppContextValue = {
  todos: Todo[];
  theme: ThemeName;
  locale: AppLocale;
  colors: ThemeColors;
  selectedDate: string | null;
  activeDayKey: string;
  t: (key: TranslationKey) => string;
  setTheme: (t: ThemeName) => void;
  setLocale: (l: AppLocale) => void;
  setSelectedDate: (d: string | null) => void;
  addTodo: (text: string, dayKey: string) => string | undefined;
  updateTodo: (id: string, patch: Partial<Pick<Todo, 'text' | 'completed'>>) => void;
  removeTodo: (id: string) => void;
  reorderDay: (dayKey: string, orderedIds: string[]) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

function uid(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

function parsePersisted(raw: string | null): PersistedState | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const locales: AppLocale[] = ['en', 'fr', 'uk', 'es', 'de', 'pt'];
    const loc = parsed.locale;
    const locale: AppLocale =
      typeof loc === 'string' && locales.includes(loc as AppLocale)
        ? (loc as AppLocale)
        : 'en';
    return {
      todos: Array.isArray(parsed.todos) ? parsed.todos : [],
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      selectedDate:
        typeof parsed.selectedDate === 'string' || parsed.selectedDate === null
          ? parsed.selectedDate
          : null,
      locale,
    };
  } catch {
    return null;
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [theme, setThemeState] = useState<ThemeName>('light');
  const [locale, setLocaleState] = useState<AppLocale>('en');
  const [selectedDate, setSelectedDateState] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        const parsed = parsePersisted(raw);
        if (parsed && !cancelled) {
          setTodos(parsed.todos);
          setThemeState(parsed.theme);
          setSelectedDateState(parsed.selectedDate);
          setLocaleState(parsed.locale);
        }
      } catch {
        /* ignore */
      } finally {
        if (!cancelled) setHydrated(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const payload: PersistedState = { todos, theme, selectedDate, locale };
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(payload)).catch(() => {});
  }, [todos, theme, selectedDate, locale, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    ensureAllCalendarLocalesRegistered();
    registerCalendarLocale(locale);
  }, [hydrated, locale]);

  const setTheme = useCallback((t: ThemeName) => {
    setThemeState(t);
  }, []);

  const setLocale = useCallback((l: AppLocale) => {
    setLocaleState(l);
  }, []);

  const setSelectedDate = useCallback((d: string | null) => {
    setSelectedDateState(d);
  }, []);

  const activeDayKey = selectedDate ?? todayKey();

  const colors = useMemo(
    () => (theme === 'dark' ? darkColors : lightColors),
    [theme],
  );

  const t = useCallback(
    (key: TranslationKey) => translate(locale, key),
    [locale],
  );

  const addTodo = useCallback((text: string, dayKey: string): string | undefined => {
    const trimmed = text.trim();
    if (!trimmed) return undefined;
    const id = uid();
    setTodos((prev) => {
      const forDay = prev.filter((t) => t.date === dayKey);
      const maxOrder = forDay.reduce((m, t) => Math.max(m, t.order), -1);
      return [
        ...prev,
        {
          id,
          text: trimmed,
          date: dayKey,
          completed: false,
          order: maxOrder + 1,
        },
      ];
    });
    return id;
  }, []);

  const updateTodo = useCallback(
    (id: string, patch: Partial<Pick<Todo, 'text' | 'completed'>>) => {
      setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
    },
    [],
  );

  const removeTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const reorderDay = useCallback((dayKey: string, orderedIds: string[]) => {
    setTodos((prev) => {
      const others = prev.filter((t) => t.date !== dayKey);
      const idToTodo = new Map(prev.map((t) => [t.id, t] as const));
      const reordered = orderedIds
        .map((id, index) => {
          const t = idToTodo.get(id);
          if (!t || t.date !== dayKey) return null;
          return { ...t, order: index };
        })
        .filter(Boolean) as Todo[];
      return [...others, ...reordered];
    });
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      todos,
      theme,
      locale,
      colors,
      selectedDate,
      activeDayKey,
      t,
      setTheme,
      setLocale,
      setSelectedDate,
      addTodo,
      updateTodo,
      removeTodo,
      reorderDay,
    }),
    [
      todos,
      theme,
      locale,
      colors,
      selectedDate,
      activeDayKey,
      t,
      setTheme,
      setLocale,
      setSelectedDate,
      addTodo,
      updateTodo,
      removeTodo,
      reorderDay,
    ],
  );

  if (!hydrated) {
    return null;
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp outside AppProvider');
  return ctx;
}
