import { colors as c } from '../theme';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  Pressable,
  StyleSheet,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useReducedMotion } from '../hooks/useReducedMotion';
export function Reveal({
  children,
  delay = 0,
  active = true,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  active?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const reduced = useReducedMotion();
  const progress = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (reduced || !active) {
      progress.setValue(1);
      return;
    }
    progress.setValue(0);
    const animation = Animated.timing(progress, {
      toValue: 1,
      duration: 420,
      delay: Math.min(delay, 200),
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
      isInteraction: false,
    });
    animation.start();
    return () => animation.stop();
  }, [progress, reduced, active, delay]);
  return (
    <Animated.View
      style={[
        style,
        {
          opacity: progress,
          transform: [
            {
              translateY: progress.interpolate({
                inputRange: [0, 1],
                outputRange: [14, 0],
              }),
            },
          ],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
export function MotionPressable({
  style,
  onPressIn,
  onPressOut,
  ...props
}: PressableProps) {
  const reduced = useReducedMotion();
  const scale = useRef(new Animated.Value(1)).current;
  const [pressed, setPressed] = useState(false);
  const animate = (value: number) => {
    Animated.spring(scale, {
      toValue: value,
      useNativeDriver: true,
      speed: 36,
      bounciness: 3,
      isInteraction: false,
    }).start();
  };
  useEffect(() => () => scale.stopAnimation(), [scale]);
  return (
    <AnimatedPressable
      {...props}
      onPressIn={event => {
        setPressed(true);
        if (!reduced) {
          animate(0.975);
        }
        onPressIn?.(event);
      }}
      onPressOut={event => {
        setPressed(false);
        if (reduced) {
          scale.setValue(1);
        } else {
          animate(1);
        }
        onPressOut?.(event);
      }}
      style={[
        typeof style === 'function' ? style({ pressed }) : style,
        { transform: [{ scale }] },
      ]}
    />
  );
}
export function FarmBreeze({ active = true }: { active?: boolean }) {
  const reduced = useReducedMotion();
  const phase = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (reduced || !active) {
      phase.setValue(0);
      return;
    }
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(phase, {
          toValue: 1,
          duration: 2800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
          isInteraction: false,
        }),
        Animated.timing(phase, {
          toValue: 0,
          duration: 2800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
          isInteraction: false,
        }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [phase, reduced, active]);
  return (
    <Animated.View
      pointerEvents="none"
      accessible={false}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[
        styles.breeze,
        {
          opacity: phase.interpolate({
            inputRange: [0, 1],
            outputRange: [0.28, 0.55],
          }),
          transform: [
            {
              translateY: phase.interpolate({
                inputRange: [0, 1],
                outputRange: [0, -5],
              }),
            },
            {
              rotate: phase.interpolate({
                inputRange: [0, 1],
                outputRange: ['-8deg', '8deg'],
              }),
            },
          ],
        },
      ]}
    >
      <Animated.Text style={styles.leaf}>❧</Animated.Text>
      <Animated.Text style={styles.spark}>✧</Animated.Text>
    </Animated.View>
  );
}
export function FarmLoader() {
  const reduced = useReducedMotion();
  const phase = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (reduced) {
      phase.setValue(0);
      return;
    }
    const loop = Animated.loop(
      Animated.timing(phase, {
        toValue: 1,
        duration: 1400,
        easing: Easing.linear,
        useNativeDriver: true,
        isInteraction: false,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [phase, reduced]);
  return (
    <View accessibilityLabel="Loading farm guide" style={styles.loader}>
      {[c.accent, c.green, c.gold].map((color, index) => {
        const peak = 0.2 + index * 0.2;
        return (
          <Animated.View
            key={color}
            style={[
              styles.seed,
              {
                backgroundColor: color,
                transform: [
                  {
                    translateY: phase.interpolate({
                      inputRange: [0, peak, Math.min(1, peak + 0.2), 1],
                      outputRange: [0, -7, 0, 0],
                    }),
                  },
                ],
              },
            ]}
          />
        );
      })}
    </View>
  );
}
const styles = StyleSheet.create({
  loader: {
    flex: 1,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  seed: { width: 8, height: 8, borderRadius: 4 },
  breeze: { flexDirection: 'row', gap: 9, alignItems: 'center' },
  leaf: { color: c.green, fontSize: 30 },
  spark: { color: c.gold, fontSize: 18 },
});
