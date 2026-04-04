import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { APP_LOCALES } from '../i18n/types';
import type { AppLocale } from '../i18n/types';

const LANG_LABEL: Record<AppLocale, 'lang_en' | 'lang_fr' | 'lang_uk' | 'lang_es' | 'lang_de' | 'lang_pt'> = {
  en: 'lang_en',
  fr: 'lang_fr',
  uk: 'lang_uk',
  es: 'lang_es',
  de: 'lang_de',
  pt: 'lang_pt',
};

export function SettingsScreen() {
  const { theme, setTheme, colors, locale, setLocale, t } = useApp();
  const insets = useSafeAreaInsets();
  const dark = theme === 'dark';

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: 24 + insets.bottom }]}
        showsVerticalScrollIndicator={false}
      >
        <View>
          <Text style={[styles.title, { color: colors.text }]}>{t('settings_title')}</Text>

          <View
            style={[
              styles.row,
              {
                backgroundColor: colors.glassCard,
                borderColor: colors.glassBorder,
              },
            ]}
          >
            <View style={styles.rowText}>
              <Text style={[styles.label, { color: colors.text }]}>{t('settings_dark')}</Text>
              <Text style={[styles.hint, { color: colors.textMuted }]}>
                {t('settings_dark_hint')}
              </Text>
            </View>
            <Switch
              value={dark}
              onValueChange={(v) => setTheme(v ? 'dark' : 'light')}
              trackColor={{ false: colors.border, true: colors.primary + '88' }}
              thumbColor={dark ? colors.primary : '#f4f4f5'}
            />
          </View>

          <Text style={[styles.sectionLabel, { color: colors.textMuted }]}>
            {t('settings_language')}
          </Text>
          <Text style={[styles.sectionHint, { color: colors.textMuted }]}>
            {t('settings_language_hint')}
          </Text>

          <View
            style={[
              styles.langCard,
              {
                backgroundColor: colors.glassCard,
                borderColor: colors.glassBorder,
              },
            ]}
          >
            {APP_LOCALES.map((code, i) => {
              const selected = locale === code;
              const last = i === APP_LOCALES.length - 1;
              return (
                <Pressable
                  key={code}
                  onPress={() => setLocale(code)}
                  style={({ pressed }) => [
                    styles.langRow,
                    {
                      opacity: pressed ? 0.75 : 1,
                      borderBottomWidth: last ? 0 : StyleSheet.hairlineWidth,
                      borderBottomColor: colors.glassBorder,
                    },
                  ]}
                >
                  <Text style={[styles.langLabel, { color: colors.text }]}>
                    {t(LANG_LABEL[code])}
                  </Text>
                  {selected ? (
                    <Ionicons name="checkmark-circle" size={22} color={colors.primary} />
                  ) : (
                    <View style={{ width: 22 }} />
                  )}
                </Pressable>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1},
  scroll: {
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 20,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: 24,
    marginBottom: 4,
  },
  sectionHint: {
    fontSize: 13,
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 16,
    gap: 12,
  },
  rowText: { flex: 1 },
  label: {
    fontSize: 17,
    fontWeight: '600',
  },
  hint: {
    fontSize: 13,
    marginTop: 4,
  },
  langCard: {
    borderRadius: 16,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
  },
  langRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  langLabel: {
    fontSize: 16,
    fontWeight: '500',
  },
});
