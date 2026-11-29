import { MotionPressable } from '../components/Motion';
import { useViewportSafeArea } from '../hooks/useViewportSafeArea';
import React, { useEffect, useState } from 'react';
import { Image, Keyboard, StyleSheet, View } from 'react-native';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { colors as c } from '../theme';
import { useResponsiveLayout } from '../hooks/useResponsiveLayout';
const icons = {
  Care: require('../assets/farm-nav-care.png'),
  Feeding: require('../assets/farm-nav-feeding.png'),
  Behavior: require('../assets/farm-nav-behavior.png'),
  Comfort: require('../assets/farm-nav-comfort.png'),
  'First Aid': require('../assets/farm-nav-first-aid.png'),
};
function TabIcon({ name, color }: { name: string; color: string }) {
  return (
    <Image
      source={icons[name as keyof typeof icons]}
      style={[styles.icon, { tintColor: color }]}
    />
  );
}
function FloatingTabBar({
  state,
  descriptors,
  navigation,
  insets,
}: BottomTabBarProps) {
  const { navigationRail } = useResponsiveLayout();
  const safeInsets = useViewportSafeArea().insets(insets);
  const [keyboardVisible, setKeyboardVisible] = useState(false);
  useEffect(() => {
    const show = Keyboard.addListener('keyboardDidShow', () =>
      setKeyboardVisible(true),
    );
    const hide = Keyboard.addListener('keyboardDidHide', () =>
      setKeyboardVisible(false),
    );
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);
  if (keyboardVisible) return null;
  return (
    <View
      testID="adaptive-tab-bar"
      style={[
        styles.bar,
        navigationRail ? styles.rail : styles.bottomBar,
        {
          right: Math.max(20, safeInsets.right),
          bottom: Math.max(20, safeInsets.bottom),
        },
        navigationRail
          ? { top: Math.max(20, safeInsets.top) }
          : { left: Math.max(20, safeInsets.left) },
      ]}
    >
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const options = descriptors[route.key].options;
        return (
          <MotionPressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            accessibilityLabel={options.tabBarAccessibilityLabel ?? route.name}
            style={[
              styles.item,
              navigationRail ? styles.railItem : styles.bottomItem,
            ]}
            onPress={() => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });
              if (!focused && !event.defaultPrevented)
                navigation.navigate(route.name, route.params);
            }}
            onLongPress={() =>
              navigation.emit({ type: 'tabLongPress', target: route.key })
            }
          >
            <TabIcon name={route.name} color={focused ? c.accent : c.muted} />
          </MotionPressable>
        );
      })}
    </View>
  );
}

export function renderFloatingTabBar(props: BottomTabBarProps) {
  return <FloatingTabBar {...props} />;
}
const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    alignItems: 'center',
    borderRadius: 24,
    backgroundColor: c.card,
    borderWidth: 1,
    borderColor: c.border,
    borderTopWidth: 1,
    paddingTop: 0,
    paddingBottom: 0,
    paddingHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  bottomBar: { height: 64, flexDirection: 'row' },
  rail: {
    width: 64,
    flexDirection: 'column',
    paddingHorizontal: 0,
    paddingVertical: 8,
  },
  item: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomItem: { height: '100%' },
  railItem: { width: '100%', minHeight: 44 },
  icon: { width: 26, height: 26, resizeMode: 'contain' },
});
