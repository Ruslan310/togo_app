import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { RootTabParamList } from '../navigation/AppNavigator';
import React, { useCallback, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Calendar, DateData } from 'react-native-calendars';
import type { MarkedDates } from 'react-native-calendars/src/types';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';

export function CalendarScreen() {
  const { todos, colors, theme, locale, selectedDate, setSelectedDate } = useApp();
  const insets = useSafeAreaInsets();
  const navigation =
    useNavigation<BottomTabNavigationProp<RootTabParamList>>();

  const calendarTheme = useMemo(
    () => ({
      calendarBackground: 'transparent',
      backgroundColor: 'transparent',
      dayTextColor: colors.text,
      monthTextColor: colors.text,
      textSectionTitleColor: colors.textMuted,
      selectedDayBackgroundColor: colors.primary,
      selectedDayTextColor: '#ffffff',
      todayTextColor: colors.primary,
      todayBackgroundColor: 'transparent',
      arrowColor: colors.primary,
      dotColor: colors.primary,
      selectedDotColor: '#ffffff',
      textDisabledColor: colors.border,
      textInactiveColor: colors.textMuted,
      disabledArrowColor: colors.textMuted,
      indicatorColor: colors.primary,
    }),
    [colors],
  );

  const markedDates = useMemo((): MarkedDates => {
    const marks: MarkedDates = {};
    const days = new Set(todos.map((t) => t.date));
    days.forEach((d) => {
      marks[d] = { marked: true, dotColor: colors.primary };
    });
    const focus = selectedDate ?? undefined;
    if (focus) {
      marks[focus] = {
        ...(marks[focus] ?? {}),
        selected: true,
        selectedColor: colors.primary,
      };
    }
    return marks;
  }, [todos, colors.primary, selectedDate]);

  const onDayPress = useCallback(
    (day: DateData) => {
      setSelectedDate(day.dateString);
      navigation.navigate('Todos' as never);
    },
    [setSelectedDate, navigation],
  );

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.inner}>
        <Calendar
          key={`${theme}-${locale}`}
          markedDates={markedDates}
          onDayPress={onDayPress}
          theme={calendarTheme}
          style={styles.cal}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1},
  inner: { flex: 1, paddingHorizontal: 8 },
  cal: {
    marginTop: 20,
    backgroundColor: 'transparent',
  },
});
