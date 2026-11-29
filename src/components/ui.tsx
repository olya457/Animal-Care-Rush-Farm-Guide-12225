import { useViewportSafeArea } from '../hooks/useViewportSafeArea';
import React, { useState, useEffect, useRef } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Animated,
  Image,
  ImageSourcePropType,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useIsFocused } from '@react-navigation/native';
import { ScreenBackground } from './ScreenBackground';
import { colors as c, gradients } from '../theme';
import { animals } from '../data/catalog';
import {
  useResponsiveLayout,
  LayoutProvider,
} from '../hooks/useResponsiveLayout';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Reveal, MotionPressable, FarmBreeze } from './Motion';
import type { AppNavigation } from '../navigation/types';
export function Label({
  children,
  muted = false,
  style,
}: {
  children: React.ReactNode;
  muted?: boolean;
  style?: object;
}) {
  return <Text style={[s.text, muted && s.muted, style]}>{children}</Text>;
}
export function Heading({ children }: { children: React.ReactNode }) {
  return <Text style={s.section}>{children}</Text>;
}
export function Button({
  title,
  onPress,
  secondary = false,
  disabled = false,
}: {
  title: string;
  onPress: () => void;
  secondary?: boolean;
  disabled?: boolean;
}) {
  return (
    <MotionPressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        s.button,
        secondary && s.secondary,
        { opacity: disabled ? 0.4 : pressed ? 0.75 : 1 },
      ]}
    >
      {secondary ? (
        <Text style={s.buttonText}>{title}</Text>
      ) : (
        <View style={s.gradient}>
          <LinearGradient
            colors={gradients.button}
            style={StyleSheet.absoluteFill}
            pointerEvents="none"
          />
          <Text style={[s.buttonText, s.primaryButtonText]}>{title}</Text>
        </View>
      )}
    </MotionPressable>
  );
}
export function Screen({
  title,
  subtitle,
  children,
  back = true,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  back?: boolean;
}) {
  const nav = useNavigation<AppNavigation>();
  const safeArea = useViewportSafeArea();
  const layout = useResponsiveLayout();
  const focused = useIsFocused();
  const [measured, setMeasured] = useState<number>();
  const contentWidth =
    Math.min(measured ?? layout.width, layout.maxContentWidth) -
    layout.padding * 2;
  const twoColumns = Boolean(layout.division) || (!back && layout.wide);
  const columnGap = layout.division
    ? layout.division.width + layout.padding * 2
    : 24;
  const firstWidth = layout.division
    ? layout.division.x - layout.padding
    : (contentWidth - columnGap) / 2;
  const secondWidth = Math.max(0, contentWidth - firstWidth - columnGap);
  const items = React.Children.toArray(children);
  const renderItems = (nodes: React.ReactNode[]) =>
    nodes.map((child, index) => (
      <Reveal
        key={React.isValidElement(child) ? child.key ?? index : index}
        active={focused}
        delay={index * 28}
      >
        {child}
      </Reveal>
    ));
  const header = (
    <>
      <View style={s.top}>
        <MotionPressable
          accessibilityLabel={back ? 'Go back' : 'FarmCare Companion'}
          onPress={() => back && nav.canGoBack() && nav.goBack()}
          style={s.icon}
        >
          <Text style={s.blue}>{back ? '‹' : '✣'}</Text>
        </MotionPressable>
        <MotionPressable
          accessibilityLabel="Settings"
          style={s.icon}
          onPress={() => nav.navigate('Settings')}
        >
          <Text style={s.blue}>⚙</Text>
        </MotionPressable>
      </View>
      <Reveal active={focused}>
        <View style={s.titleRow}>
          <Text style={[s.title, s.flex, layout.compact && s.compactTitle]}>
            {title}
          </Text>
          <FarmBreeze active={focused} />
        </View>
      </Reveal>
      {subtitle && <Text style={s.subtitle}>{subtitle}</Text>}
    </>
  );
  return (
    <View style={s.screen}>
      <ScreenBackground />
      <SafeAreaView
        edges={safeArea.edges(['top', 'left', 'right'])}
        style={s.flex}
      >
        <KeyboardAvoidingView
          style={s.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            onLayout={event => setMeasured(event.nativeEvent.layout.width)}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={[
              s.content,
              { maxWidth: layout.maxContentWidth, padding: layout.padding },
            ]}
          >
            {twoColumns ? (
              <View style={[s.twoColumns, { gap: columnGap }]}>
                <View style={{ width: firstWidth }}>
                  <View style={s.columnContent}>{header}</View>
                  <LayoutProvider
                    value={{ width: firstWidth, height: layout.height }}
                  >
                    <View style={s.columnContent}>
                      {renderItems(items.slice(0, 2))}
                    </View>
                  </LayoutProvider>
                </View>
                <LayoutProvider
                  value={{ width: secondWidth, height: layout.height }}
                >
                  <View style={[s.columnContent, { width: secondWidth }]}>
                    {renderItems(items.slice(2))}
                  </View>
                </LayoutProvider>
              </View>
            ) : (
              <>
                {header}
                <LayoutProvider
                  value={{ width: contentWidth, height: layout.height }}
                >
                  {renderItems(items)}
                </LayoutProvider>
              </>
            )}
            <View style={layout.navigationRail ? s.railBottom : s.bottom} />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}
export function Card({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: ViewStyle;
}) {
  return <View style={[s.card, style]}>{children}</View>;
}
export function Row({
  title,
  subtitle,
  onPress,
  icon = '◇',
  tone = c.accent,
  image,
}: {
  title: string;
  subtitle?: string;
  onPress: () => void;
  icon?: string;
  tone?: string;
  image?: ImageSourcePropType;
}) {
  return (
    <MotionPressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [s.row, { opacity: pressed ? 0.7 : 1 }]}
    >
      {image ? (
        <Image source={image} style={s.rowImage} />
      ) : (
        <View style={[s.rowIcon, { backgroundColor: tone + '20' }]}>
          <Text style={[s.rowGlyph, { color: tone }]}>{icon}</Text>
        </View>
      )}
      <View style={s.flex}>
        <Text style={s.rowTitle}>{title}</Text>
        {subtitle && <Text style={s.small}>{subtitle}</Text>}
      </View>
      <Text style={s.muted}>›</Text>
    </MotionPressable>
  );
}
export function Accordion({
  title,
  children,
  open = false,
}: {
  title: string;
  children: React.ReactNode;
  open?: boolean;
}) {
  const [expanded, setExpanded] = useState(open);
  return (
    <View style={s.accordion}>
      <MotionPressable
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        onPress={() => setExpanded(!expanded)}
        style={s.accordionHead}
      >
        <Text style={s.rowTitle}>{title}</Text>
        <Text style={s.muted}>{expanded ? '⌄' : '›'}</Text>
      </MotionPressable>
      {expanded && (
        <Reveal style={s.accordionBody}>
          {typeof children === 'string' ? (
            <Label muted>{children}</Label>
          ) : (
            children
          )}
        </Reveal>
      )}
    </View>
  );
}
export function Hero({
  image,
  title,
  tag,
  height = 180,
}: {
  image: ImageSourcePropType;
  title: string;
  tag?: string;
  height?: number;
}) {
  return (
    <View style={s.hero}>
      <Image
        source={image}
        style={[s.heroImage, { height }]}
        resizeMode="cover"
      />
      <View style={s.heroOverlay}>
        {tag && <Text style={s.tag}>{tag.toUpperCase()}</Text>}
        <Text style={s.heroTitle}>{title}</Text>
      </View>
    </View>
  );
}
export function Field({
  value,
  onChangeText,
  placeholder,
  multiline = false,
  phone = false,
}: {
  value: string;
  onChangeText: (v: string) => void;
  placeholder: string;
  multiline?: boolean;
  phone?: boolean;
}) {
  return (
    <TextInput
      accessibilityLabel={placeholder}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={c.muted}
      multiline={multiline}
      keyboardType={phone ? 'phone-pad' : 'default'}
      style={[s.input, multiline && s.multiline]}
    />
  );
}
export function Chips({
  items,
  value,
  onChange,
}: {
  items: string[];
  value?: string;
  onChange: (v: string) => void;
}) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={s.chips}
    >
      {items.map(item => (
        <MotionPressable
          accessibilityRole="button"
          accessibilityState={{ selected: value === item }}
          key={item}
          onPress={() => onChange(item)}
          style={[s.chip, value === item && s.selected]}
        >
          <Text
            numberOfLines={1}
            style={[s.chipText, value === item && s.chipActive]}
          >
            {item}
          </Text>
        </MotionPressable>
      ))}
    </ScrollView>
  );
}
export function AnimalGrid({
  onSelect,
  selected,
  housing = false,
  search = '',
  order = [],
}: {
  onSelect: (id: string) => void;
  selected?: string;
  housing?: boolean;
  search?: string;
  order?: string[];
}) {
  const layout = useResponsiveLayout();
  const columns = layout.columns;
  const tileWidth = Math.floor((layout.width - (columns - 1) * 10) / columns);
  const orderedAnimals = [
    ...order.flatMap(id => animals.filter(animal => animal.id === id)),
    ...animals.filter(animal => !order.includes(animal.id)),
  ];
  const list = orderedAnimals.filter(a =>
    (a.name + ' ' + a.housing).toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <View style={s.grid}>
      {list.map(a => (
        <MotionPressable
          accessibilityRole="button"
          accessibilityLabel={housing ? a.housing : a.name}
          accessibilityState={{ selected: selected === a.id }}
          key={a.id}
          onPress={() => onSelect(a.id)}
          style={[
            s.tile,
            { width: tileWidth },
            selected === a.id && s.tileSelected,
          ]}
        >
          <Image
            source={a.image}
            style={[s.tileImage, columns === 1 && s.tallTile]}
            resizeMode="cover"
          />
          <View style={s.tileOverlay}>
            <Text style={s.rowTitle}>{housing ? a.housing : a.name}</Text>
            <Text style={s.small}>
              {housing ? 'View environment ›' : a.category + '  ›'}
            </Text>
          </View>
        </MotionPressable>
      ))}
      {!list.length && <Label muted>No animals match your search.</Label>}
    </View>
  );
}
export function Progress({ value }: { value: number }) {
  const reduced = useReducedMotion();
  const progress = useRef(
    new Animated.Value(Math.max(0, Math.min(1, value))),
  ).current;
  useEffect(() => {
    const animation = Animated.timing(progress, {
      toValue: Math.max(0, Math.min(1, value)),
      duration: reduced ? 0 : 350,
      useNativeDriver: false,
      isInteraction: false,
    });
    animation.start();
    return () => animation.stop();
  }, [value, progress, reduced]);
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(value * 100) }}
      style={s.progress}
    >
      <Animated.View
        style={[
          s.progressFill,
          {
            width: progress.interpolate({
              inputRange: [0, 1],
              outputRange: ['0%', '100%'],
            }),
          },
        ]}
      >
        <LinearGradient
          colors={[c.accent, c.pink, c.gold]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={s.flex}
        />
      </Animated.View>
    </View>
  );
}
export function Choice({
  title,
  subtitle,
  selected,
  onPress,
}: {
  title: string;
  subtitle?: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <MotionPressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      onPress={onPress}
      style={[s.choice, selected && s.selected]}
    >
      <Text style={[s.choiceDot, { color: selected ? c.accent : c.muted }]}>
        {selected ? '●' : '○'}
      </Text>
      <View style={s.flex}>
        <Label>{title}</Label>
        {subtitle && <Text style={s.small}>{subtitle}</Text>}
      </View>
    </MotionPressable>
  );
}
export const s = StyleSheet.create({
  rowImage: { width: 64, height: 64, borderRadius: 10 },
  rowGlyph: { fontSize: 19 },
  progressFill: { height: 4 },
  screen: { flex: 1, backgroundColor: c.background },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  compactTitle: { fontSize: 24, lineHeight: 29 },
  twoColumns: { flexDirection: 'row', alignItems: 'flex-start' },
  columnContent: { gap: 12, marginBottom: 12 },
  content: {
    padding: 20,
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
    gap: 12,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: c.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  blue: { color: c.accent, fontSize: 24 },
  title: {
    color: c.text,
    fontSize: 27,
    fontWeight: '600',
    letterSpacing: -0.8,
  },
  subtitle: {
    color: c.muted,
    fontSize: 13,
    lineHeight: 20,
    marginTop: -6,
    marginBottom: 4,
  },
  text: { color: c.text, fontSize: 14, lineHeight: 22 },
  muted: { color: c.muted },
  section: {
    color: c.text,
    fontSize: 17,
    fontWeight: '600',
    marginTop: 12,
    marginBottom: 2,
  },
  small: { color: c.muted, fontSize: 11, lineHeight: 17, marginTop: 4 },
  button: {
    flexShrink: 1,
    minWidth: 110,
    minHeight: 48,
    borderRadius: 13,
    overflow: 'hidden',
    flexGrow: 1,
  },
  gradient: {
    minHeight: 48,
    paddingHorizontal: 18,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: c.text,
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  primaryButtonText: { color: c.buttonText },
  secondary: {
    backgroundColor: c.card,
    borderWidth: 1,
    borderColor: c.border,
    padding: 14,
    justifyContent: 'center',
  },
  card: {
    backgroundColor: c.card,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: c.border,
    padding: 16,
    gap: 8,
  },
  row: {
    backgroundColor: c.card,
    borderWidth: 1,
    borderColor: c.border,
    borderRadius: 13,
    padding: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 65,
  },
  rowIcon: {
    width: 35,
    height: 35,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowTitle: {
    color: c.text,
    fontSize: 13,
    fontWeight: '600',
    flexShrink: 1,
    lineHeight: 19,
  },
  flex: { flex: 1 },
  accordion: {
    backgroundColor: c.card,
    borderWidth: 1,
    borderColor: c.border,
    borderRadius: 12,
    overflow: 'hidden',
  },
  accordionHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    gap: 12,
  },
  accordionBody: { paddingHorizontal: 15, paddingBottom: 15, gap: 10 },
  hero: { width: '100%', overflow: 'hidden', borderRadius: 15 },
  heroImage: { width: '100%' },
  heroOverlay: { padding: 16, backgroundColor: c.card },
  heroTitle: { color: c.text, fontSize: 18, fontWeight: '600', lineHeight: 24 },
  tag: {
    color: c.gold,
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 6,
  },
  input: {
    backgroundColor: c.card,
    borderColor: c.border,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 13,
    color: c.text,
    fontSize: 14,
    minHeight: 48,
  },
  multiline: { minHeight: 120, textAlignVertical: 'top' },
  chips: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  chip: {
    flexShrink: 0,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: c.card,
    borderWidth: 1,
    borderColor: c.border,
  },
  selected: { borderColor: c.accent, backgroundColor: c.selected },
  chipText: { fontSize: 12, color: c.muted },
  chipActive: { color: c.text },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  tile: {
    flexShrink: 0,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  tileSelected: { borderColor: c.accent },
  tileImage: { height: 140, width: '100%' },
  tallTile: { height: 180 },
  tileOverlay: { padding: 12, backgroundColor: c.card },
  progress: {
    height: 4,
    backgroundColor: c.border,
    borderRadius: 3,
    overflow: 'hidden',
    marginVertical: 12,
  },
  choice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    backgroundColor: c.card,
    borderColor: c.border,
    borderWidth: 1,
    borderRadius: 12,
    minHeight: 54,
  },
  choiceDot: { fontSize: 23 },
  count: { fontSize: 25, textAlign: 'center' },
  warningCard: { backgroundColor: '#3B1D30', borderColor: '#6C3044' },
  warningBorder: { borderColor: '#6C3044' },
  warningTitle: { color: c.red, fontWeight: '700' },
  warningSubtitle: { color: c.red, fontWeight: '600' },
  logo: { borderRadius: 32 },
  bottom: { height: 104 },
  railBottom: { height: 16 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  center: { alignItems: 'center', gap: 16, paddingVertical: 36 },
  largeIcon: { fontSize: 44, color: c.accent },
  badge: { color: c.gold, fontSize: 11, letterSpacing: 1.5, fontWeight: '700' },
  success: { color: c.green, fontSize: 60 },
});
