import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer, Theme } from '@react-navigation/native';
import React, { useMemo } from 'react';
import { Easing, Platform, StyleSheet, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { TodoScreen } from '../screens/TodoScreen';
import { CalendarScreen } from '../screens/CalendarScreen';
import { SettingsScreen } from '../screens/SettingsScreen';


export type RootTabParamList = {
  Todos: undefined;
  Calendar: undefined;
  Settings: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

type TabIconProps = {
  focused: boolean;
  color: string;
  outline: keyof typeof Ionicons.glyphMap;
  filled: keyof typeof Ionicons.glyphMap;
};

function TabBarIcon({ focused, color, outline, filled }: TabIconProps) {
  const iconSize = focused ? 26 : 23;
  return (
    <View style={styles.iconSlot}>
      <Ionicons name={focused ? filled : outline} size={iconSize} color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  iconSlot: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 48,
    minHeight: 48,
  },
});

export function AppNavigator() {
  const { colors, theme, t } = useApp();

  const navTheme = useMemo<Theme>(
    () => ({
      dark: theme === 'dark',
      colors: {
        primary: colors.primary,
        background: colors.bgGradient[2],
        card: 'transparent',
        text: colors.text,
        border: colors.glassBorder,
        notification: colors.primary,
      },
      fonts: {
        regular: {
          fontFamily: Platform.select({ ios: 'System', default: 'sans-serif' }),
          fontWeight: '400',
        },
        medium: {
          fontFamily: Platform.select({ ios: 'System', default: 'sans-serif' }),
          fontWeight: '500',
        },
        bold: {
          fontFamily: Platform.select({ ios: 'System', default: 'sans-serif' }),
          fontWeight: '700',
        },
        heavy: {
          fontFamily: Platform.select({ ios: 'System', default: 'sans-serif' }),
          fontWeight: '900',
        },
      },
    }),
    [colors, theme],
  );

  return (
    <NavigationContainer theme={navTheme}>
      <Tab.Navigator
        /**
         * detachInactiveScreens=false убирает пустые экраны при смене таба (native screens).
         * Кроссфейд снова включён: без detach opacity на сцене стабильнее.
         */
        detachInactiveScreens={false}
        screenOptions={{
          headerShown: false,
          animation: 'fade',
          transitionSpec: {
            animation: 'timing',
            config: {
              duration: 280,
              easing: Easing.inOut(Easing.ease),
            },
          },
          lazy: false,
          tabBarShowLabel: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarStyle: {
            backgroundColor: 'transparent',
            borderTopWidth: 0,
            height: 84,
            paddingTop: 0,
            paddingBottom: 0,
            elevation: 0,
          },
          tabBarItemStyle: {
            paddingVertical: 14,
          },
        }}
      >
        <Tab.Screen
          name="Todos"
          component={TodoScreen}
          options={{
            title: t('tab_tasks'),
            tabBarIcon: ({ color, focused }) => (
              <TabBarIcon
                focused={focused}
                color={color}
                outline="list-outline"
                filled="list"
              />
            ),
          }}
        />
        <Tab.Screen
          name="Calendar"
          component={CalendarScreen}
          options={{
            title: t('tab_calendar'),
            tabBarIcon: ({ color, focused }) => (
              <TabBarIcon
                focused={focused}
                color={color}
                outline="calendar-outline"
                filled="calendar"
              />
            ),
          }}
        />
        <Tab.Screen
          name="Settings"
          component={SettingsScreen}
          options={{
            title: t('tab_profile'),
            tabBarIcon: ({ color, focused }) => (
              <TabBarIcon
                focused={focused}
                color={color}
                outline="person-outline"
                filled="person"
              />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
