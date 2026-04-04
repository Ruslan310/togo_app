import { Ionicons } from '@expo/vector-icons';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  LayoutChangeEvent,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FlatList } from 'react-native-gesture-handler';
import DraggableFlatList, {
  ScaleDecorator,
} from 'react-native-draggable-flatlist';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { useApp } from '../context/AppContext';
import { TodoRow } from '../components/TodoRow';
import { formatHeaderDate, todayKey } from '../utils/dateKey';
import type { Todo } from '../context/AppContext';

export function TodoScreen() {
  const {
    todos,
    colors,
    locale,
    activeDayKey,
    setSelectedDate,
    addTodo,
    updateTodo,
    removeTodo,
    reorderDay,
    t,
  } = useApp();
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const listRef = useRef<FlatList<Todo>>(null);
  const listViewportHeightRef = useRef(0);
  const pendingScrollToEndRef = useRef(false);
  const scrollY = useSharedValue(0);
  const contentHeight = useSharedValue(0);
  const layoutHeight = useSharedValue(0);
  const [flyInId, setFlyInId] = useState<string | null>(null);
  const [editing, setEditing] = useState<Todo | null>(null);
  const [editText, setEditText] = useState('');
  const [adding, setAdding] = useState(false);
  const [addText, setAddText] = useState('');

  const itemsForDay = useMemo(() => {
    return todos
      .filter((t) => t.date === activeDayKey)
      .sort((a, b) => a.order - b.order);
  }, [todos, activeDayKey]);

  const headerTitle = useMemo(
    () => formatHeaderDate(activeDayKey, locale),
    [activeDayKey, locale],
  );

  const showBackToToday = activeDayKey !== todayKey();

  const listBottomPad = useMemo(
    () => tabBarHeight + 24,
    [tabBarHeight],
  );

  /** Match `colors.bg` (page base), not `bgGradient[2]` — that stop is almost black in dark mode. */
  const fadeTopColors = useMemo(
    () => [`${colors.bg}EE`, `${colors.bg}00`] as const,
    [colors.bg],
  );
  const fadeBottomColors = useMemo(
    () => [`${colors.bg}00`, `${colors.bg}EE`] as const,
    [colors.bg],
  );

  const topFadeStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      scrollY.value,
      [0, 36],
      [0, 1],
      Extrapolation.CLAMP,
    );
    return { opacity };
  });

  const bottomFadeStyle = useAnimatedStyle(() => {
    const maxScroll = Math.max(0, contentHeight.value - layoutHeight.value);
    if (maxScroll <= 2) {
      return { opacity: 0 };
    }
    const opacity = interpolate(
      scrollY.value,
      [maxScroll - 40, maxScroll - 6],
      [1, 0],
      Extrapolation.CLAMP,
    );
    return { opacity };
  });

  const saveAdd = useCallback(() => {
    const trimmed = addText.trim();
    if (!trimmed) {
      setAdding(false);
      return;
    }
    const id = addTodo(trimmed, activeDayKey);
    setAddText('');
    setAdding(false);
    if (id) {
      setFlyInId(id);
      pendingScrollToEndRef.current = true;
      setTimeout(() => setFlyInId(null), 750);
    }
  }, [addTodo, addText, activeDayKey]);

  const scrollListToBottom = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    list.scrollToOffset({ offset: 1e7, animated: true });
  }, []);

  const onListLayout = useCallback((e: LayoutChangeEvent) => {
    const h = e.nativeEvent.layout.height;
    listViewportHeightRef.current = h;
    layoutHeight.value = h;
  }, [layoutHeight]);

  const onListContentSizeChange = useCallback(
    (contentWidth: number, ch: number) => {
      contentHeight.value = ch;
      if (!pendingScrollToEndRef.current) return;
      pendingScrollToEndRef.current = false;
      const list = listRef.current;
      if (!list) return;
      const vh = listViewportHeightRef.current;
      requestAnimationFrame(() => {
        if (vh > 0 && ch > vh) {
          const offset = Math.max(0, ch - vh + 8);
          list.scrollToOffset({ offset, animated: true });
        } else {
          list.scrollToOffset({ offset: 1e7, animated: true });
        }
      });
    },
    [contentHeight],
  );

  const onScrollOffsetChange = useCallback(
    (offset: number) => {
      scrollY.value = offset;
    },
    [scrollY],
  );

  const swipeClosersRef = useRef<Set<() => void>>(new Set());

  const registerSwipeClose = useCallback((close: () => void) => {
    swipeClosersRef.current.add(close);
    return () => {
      swipeClosersRef.current.delete(close);
    };
  }, []);

  const closeAllSwipeables = useCallback(() => {
    swipeClosersRef.current.forEach((close) => close());
  }, []);

  useEffect(() => {
    if (!pendingScrollToEndRef.current) return;
    const timer = setTimeout(() => {
      if (!pendingScrollToEndRef.current) return;
      pendingScrollToEndRef.current = false;
      scrollListToBottom();
    }, 450);
    return () => clearTimeout(timer);
  }, [itemsForDay.length, scrollListToBottom]);

  const openEdit = useCallback((todo: Todo) => {
    setAdding(false);
    setEditing(todo);
    setEditText(todo.text);
  }, []);

  const saveEdit = useCallback(() => {
    if (!editing) return;
    const trimmed = editText.trim();
    if (trimmed) updateTodo(editing.id, { text: trimmed });
    setEditing(null);
  }, [editing, editText, updateTodo]);

  const closeModal = useCallback(() => {
    setEditing(null);
    setAdding(false);
  }, []);

  const modalOpen = adding || editing !== null;

  const openAdd = useCallback(() => {
    setEditing(null);
    setAddText('');
    setAdding(true);
  }, []);

  const onModalPrimary = useCallback(() => {
    if (adding) saveAdd();
    else saveEdit();
  }, [adding, saveAdd, saveEdit]);

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={insets.top}
    >
      <View style={[styles.header, { paddingTop: 12 + insets.top }]}>
        <View style={styles.headerTopRow}>
          <Text
            key={activeDayKey}
            style={[styles.dateTitle, { color: colors.text, flex: 1 }]}
            numberOfLines={2}
          >
            {headerTitle}
          </Text>
          <Pressable
            onPress={openAdd}
            accessibilityRole="button"
            accessibilityLabel={t('todo_add')}
            hitSlop={12}
            style={({ pressed }) => [
              styles.headerAddBtn,
              { opacity: pressed ? 0.65 : 1 },
            ]}
          >
            <Ionicons name="add" size={32} color={colors.primary} />
          </Pressable>
        </View>
        {showBackToToday ? (
          <Pressable
            onPress={() => setSelectedDate(null)}
            style={({ pressed }) => [
              styles.resetDay,
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <Text style={[styles.resetDayText, { color: colors.primary }]}>
              {t('todo_reset_today')}
            </Text>
          </Pressable>
        ) : null}
      </View>

      <View style={styles.listWrapper}>
        <DraggableFlatList
          ref={listRef}
          data={itemsForDay}
          keyExtractor={(item) => item.id}
          onLayout={onListLayout}
          onContentSizeChange={onListContentSizeChange}
          onScrollOffsetChange={onScrollOffsetChange}
          onScrollBeginDrag={closeAllSwipeables}
          onMomentumScrollBegin={closeAllSwipeables}
          onDragEnd={({ data }) => reorderDay(activeDayKey, data.map((x) => x.id))}
          containerStyle={styles.list}
          contentContainerStyle={[
            styles.listContent,
            { paddingBottom: listBottomPad },
          ]}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={[styles.emptyText, { color: colors.textMuted }]}>
                {t('todo_empty')}
              </Text>
            </View>
          }
          renderItem={({ item, drag, isActive, getIndex }) => (
            <ScaleDecorator>
              <TodoRow
                item={item}
                index={getIndex() ?? 0}
                colors={colors}
                flyIn={item.id === flyInId}
                drag={drag}
                isActive={isActive}
                registerSwipeClose={registerSwipeClose}
                onToggleDone={() =>
                  updateTodo(item.id, { completed: !item.completed })
                }
                onEdit={() => openEdit(item)}
                onDelete={() => removeTodo(item.id)}
              />
            </ScaleDecorator>
          )}
        />
        <Animated.View
          pointerEvents="none"
          style={[styles.listFadeTop, topFadeStyle]}
        >
          <LinearGradient
            colors={[...fadeTopColors]}
            style={StyleSheet.absoluteFill}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
          />
        </Animated.View>
        <Animated.View
          pointerEvents="none"
          style={[styles.listFadeBottom, bottomFadeStyle]}
        >
          <LinearGradient
            colors={[...fadeBottomColors]}
            style={StyleSheet.absoluteFill}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
          />
        </Animated.View>
      </View>

      <Modal
        visible={modalOpen}
        transparent
        animationType="fade"
        onRequestClose={closeModal}
      >
        <View style={[styles.modalOverlay, { backgroundColor: colors.overlay }]}>
          <Pressable
            accessibilityRole="button"
            style={StyleSheet.absoluteFill}
            onPress={closeModal}
          />
          <View style={[styles.modalCard, { backgroundColor: colors.card }]}>
            <Text style={[styles.modalTitle, { color: colors.text }]}>
              {adding ? t('todo_add_title') : t('todo_edit_title')}
            </Text>
            <TextInput
              value={adding ? addText : editText}
              onChangeText={adding ? setAddText : setEditText}
              multiline
              autoFocus
              placeholder={t('todo_task_placeholder')}
              placeholderTextColor={colors.textMuted}
              style={[
                styles.modalInput,
                {
                  color: colors.text,
                  backgroundColor: colors.inputBg,
                  borderColor: colors.border,
                },
              ]}
            />
            <View style={styles.modalActions}>
              <Pressable
                onPress={closeModal}
                style={({ pressed }) => [
                  styles.modalBtn,
                  { opacity: pressed ? 0.7 : 1 },
                ]}
              >
                <Text style={{ color: colors.textMuted }}>{t('todo_cancel')}</Text>
              </Pressable>
              <Pressable
                onPress={onModalPrimary}
                style={({ pressed }) => [
                  styles.modalBtnPrimary,
                  {
                    backgroundColor: colors.primary,
                    opacity: pressed ? 0.9 : 1,
                  },
                ]}
              >
                <Text style={styles.modalBtnPrimaryText}>{t('todo_save')}</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: 'transparent' },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  dateTitle: {
    fontSize: 22,
    fontWeight: '700',
  },
  headerAddBtn: {
    marginTop: -2,
    padding: 2,
  },
  resetDay: {
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  resetDayText: {
    fontSize: 14,
    fontWeight: '600',
  },
  listWrapper: {
    flex: 1,
    position: 'relative',
  },
  listFadeTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 48,
    zIndex: 6,
  },
  listFadeBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 56,
    zIndex: 6,
  },
  list: { flex: 1 },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  empty: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 15,
    textAlign: 'center',
    maxWidth: 280,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    borderRadius: 16,
    padding: 20,
    zIndex: 2,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  modalInput: {
    borderWidth: StyleSheet.hairlineWidth,
    borderRadius: 12,
    padding: 12,
    minHeight: 100,
    textAlignVertical: 'top',
    fontSize: 16,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 16,
    marginTop: 16,
    alignItems: 'center',
  },
  modalBtn: {
    paddingVertical: 10,
    paddingHorizontal: 8,
  },
  modalBtnPrimary: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 10,
  },
  modalBtnPrimaryText: {
    color: '#fff',
    fontWeight: '700',
  },
});
