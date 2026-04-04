import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { ThemeColors } from '../theme/colors';
import type { Todo } from '../context/AppContext';

type Props = {
  item: Todo;
  index: number;
  colors: ThemeColors;
  flyIn?: boolean;
  /** Регистрация close для закрытия свайпа при скролле списка. */
  registerSwipeClose?: (close: () => void) => () => void;
  onToggleDone: () => void;
  onEdit: () => void;
  onDelete: () => void;
  drag: () => void;
  isActive: boolean;
};

const ACTION_W = 56;

/** Новая задача: лёгкий fade + чуть поднимается снизу (без полноэкранного SlideIn). */
const flyInEntering = FadeInDown.duration(380).springify().damping(18);

export function TodoRow({
  item,
  index,
  colors,
  flyIn,
  registerSwipeClose,
  onToggleDone,
  onEdit,
  onDelete,
  drag,
  isActive,
}: Props) {
  const swipeRef = useRef<Swipeable>(null);
  const [swipeOpen, setSwipeOpen] = useState(false);

  const close = () => swipeRef.current?.close();

  useEffect(() => {
    if (!registerSwipeClose) return;
    return registerSwipeClose(() => swipeRef.current?.close());
  }, [registerSwipeClose]);

  return (
    <Animated.View
      entering={
        flyIn
          ? flyInEntering
          : FadeIn.duration(280).delay(Math.min(index * 40, 200))
      }
    >
      <Swipeable
        ref={swipeRef}
        friction={2}
        overshootLeft={false}
        leftThreshold={48}
        failOffsetY={[-12, 12]}
        onSwipeableOpen={() => setSwipeOpen(true)}
        onSwipeableClose={() => setSwipeOpen(false)}
        renderLeftActions={() => (
          <View style={styles.leftActions}>
            <Pressable
              onPress={() => {
                close();
                onToggleDone();
              }}
              style={[styles.actionBtn, { backgroundColor: colors.success + '22' }]}
            >
              <Ionicons name="checkmark-circle" size={26} color={colors.success} />
            </Pressable>
            <Pressable
              onPress={() => {
                close();
                onEdit();
              }}
              style={[styles.actionBtn, { backgroundColor: colors.primary + '22' }]}
            >
              <Ionicons name="create-outline" size={26} color={colors.primary} />
            </Pressable>
            <Pressable
              onPress={() => {
                close();
                onDelete();
              }}
              style={[styles.actionBtn, { backgroundColor: colors.danger + '22' }]}
            >
              <Ionicons name="trash-outline" size={24} color={colors.danger} />
            </Pressable>
          </View>
        )}
      >
        <Pressable
          onLongPress={swipeOpen ? undefined : drag}
          delayLongPress={180}
          style={[
            styles.row,
            {
              backgroundColor: item.completed ? colors.inputBg : colors.card,
              borderColor: colors.border,
              opacity: isActive ? 0.92 : 1,
            },
          ]}
        >
          <Text
            style={[
              styles.text,
              { color: colors.text },
              item.completed && styles.textDone,
              item.completed && { color: colors.textMuted },
            ]}
            numberOfLines={4}
          >
            {item.text}
          </Text>
        </Pressable>
      </Swipeable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: {
    borderRadius: 14,
    borderWidth: StyleSheet.hairlineWidth,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    lineHeight: 22,
  },
  textDone: {
    textDecorationLine: 'line-through',
  },
  leftActions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    paddingRight: 6,
    gap: 6,
  },
  actionBtn: {
    width: ACTION_W,
    height: '100%',
    maxHeight: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
