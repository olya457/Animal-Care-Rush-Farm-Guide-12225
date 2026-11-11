import { useViewportSafeArea } from '../hooks/useViewportSafeArea';
import React, { useEffect, useState } from 'react';
import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { assets } from '../data/assets';
import { Button, s } from '../components/ui';
import { Reveal, FarmBreeze, FarmLoader } from '../components/Motion';
import { useResponsiveLayout } from '../hooks/useResponsiveLayout';
import { useStorage } from '../storage/AppStorage';
import { ViewportBackdrop } from '../components/AdaptiveViewport';
export function SplashScreen({ onDone }: { onDone: () => void }) {
  const { width, height, landscape } = useResponsiveLayout();
  const safeArea = useViewportSafeArea();
  useEffect(() => {
    const timer = setTimeout(onDone, 4000);
    return () => clearTimeout(timer);
  }, [onDone]);
  return (
    <View style={styles.fill}>
      <ViewportBackdrop>
        <ImageBackground source={assets.splash} style={styles.fill}>
          <LinearGradient
            colors={['#40083EAA', '#27102F80', '#46073EEE']}
            style={styles.fill}
          />
        </ImageBackground>
      </ViewportBackdrop>
      <SafeAreaView edges={safeArea.edges()} style={styles.fill}>
        <ScrollView
          contentContainerStyle={[
            styles.splash,
            landscape && styles.landscapeSplash,
          ]}
        >
          <Reveal style={[styles.logoArea, landscape && styles.landscapeLogo]}>
            <Image
              source={assets.logo}
              style={[
                s.logo,
                {
                  width: Math.min(
                    width * (landscape ? 0.36 : 0.8),
                    height * (landscape ? 0.65 : 0.38),
                    340,
                  ),
                  height: Math.min(
                    width * (landscape ? 0.36 : 0.8),
                    height * (landscape ? 0.65 : 0.38),
                    340,
                  ),
                },
              ]}
            />
          </Reveal>
          <View style={[styles.splashCopy, landscape && styles.landscapeCopy]}>
            <Text style={[styles.brand, landscape && styles.smallBrand]}>
              Animal Care Rush{'\n'}Farm
            </Text>
            <Text style={styles.tagline}>
              Practical care, right in your pocket.
            </Text>
            <View style={styles.loader}>
              <FarmLoader />
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}
const pages = [
  [
    'Care for Every Farm Animal',
    'Explore practical care guides, daily routines, and interactive profiles.',
  ],
  [
    'Understand Better Feeding',
    'Discover feed types, life-stage needs, and important food safety guidance.',
  ],
  [
    'Understand Animal Behavior',
    'Explore sounds, body language, and behavioral signals through visual examples.',
  ],
  [
    'Create Better Living Conditions',
    'Inspect housing and discover practical ways to improve animal comfort.',
  ],
  [
    'Be Prepared to Help',
    'Access safety guidance, preparation checklists, and signs that need a veterinarian.',
  ],
];
export function OnboardingScreen() {
  const [index, setIndex] = useState(0);
  const { update } = useStorage();
  const layout = useResponsiveLayout();
  const safeArea = useViewportSafeArea();
  const finish = () => {
    update({ onboarded: true });
  };
  return (
    <View style={styles.fill}>
      <ViewportBackdrop>
        <ImageBackground
          source={assets.onboarding[index]}
          resizeMode="cover"
          style={[styles.backdrop, layout.wide && styles.halfBackdrop]}
        >
          <LinearGradient
            colors={
              layout.wide
                ? ['#0B102000', '#0B102044']
                : ['#0B102000', '#0B102025', '#0B1020F5', '#0B1020']
            }
            locations={layout.wide ? undefined : [0, 0.3, 0.65, 1]}
            style={styles.fill}
          />
        </ImageBackground>
      </ViewportBackdrop>
      <SafeAreaView
        edges={safeArea.edges()}
        style={[styles.fill, layout.wide && styles.wideContent]}
      >
        <View style={styles.skipRow}>
          <FarmBreeze />
          <Pressable
            accessibilityRole="button"
            onPress={finish}
            style={styles.skip}
          >
            <Text style={s.buttonText}>Skip</Text>
          </Pressable>
        </View>
        <ScrollView
          style={styles.fill}
          contentContainerStyle={[
            styles.onboardingContent,
            {
              padding: layout.padding,
            },
          ]}
        >
          <Reveal key={index}>
            <Text style={s.badge}>0{index + 1} / 05</Text>
            <Text
              style={[
                styles.onboardingTitle,
                layout.compact && styles.smallTitle,
              ]}
            >
              {pages[index][0]}
            </Text>
            <Text style={styles.description}>{pages[index][1]}</Text>
          </Reveal>
          <View style={styles.dots}>
            {pages.map((_, i) => (
              <View
                key={i}
                style={[styles.dot, i === index && styles.activeDot]}
              />
            ))}
          </View>
        </ScrollView>
        <View
          style={[
            s.actions,
            styles.onboardingActions,
            { paddingHorizontal: layout.padding },
          ]}
        >
          {index > 0 && (
            <Button
              title="Back"
              secondary
              onPress={() => setIndex(index - 1)}
            />
          )}
          <Button
            title={index === 4 ? 'Get Started  ›' : 'Continue  ›'}
            onPress={() => (index === 4 ? finish() : setIndex(index + 1))}
          />
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  backdrop: { ...StyleSheet.absoluteFill },
  halfBackdrop: { width: '48%' },
  wideContent: { marginLeft: '48%' },
  smallTitle: { fontSize: 26, lineHeight: 30 },
  smallBrand: { fontSize: 26, lineHeight: 30 },
  splash: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 24,
    gap: 24,
  },
  landscapeSplash: { flexDirection: 'row', gap: 24 },
  splashCopy: { alignItems: 'center', width: '100%' },
  landscapeCopy: { flex: 1, width: 'auto' },
  landscapeLogo: { flex: 1 },
  logoArea: { alignItems: 'center', justifyContent: 'center' },
  brand: {
    fontSize: 34,
    lineHeight: 39,
    color: 'white',
    textAlign: 'center',
    fontWeight: '400',
  },
  tagline: {
    color: '#CBB5CD',
    fontSize: 15,
    marginTop: 12,
    textAlign: 'center',
  },
  loader: { height: 55, width: 100, marginTop: 26, marginBottom: 14 },
  skipRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 12,
  },
  skip: {
    backgroundColor: '#253755CC',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  onboardingContent: {
    padding: 24,
    paddingBottom: 26,
    flexGrow: 1,
    justifyContent: 'flex-end',
    maxWidth: 640,
    width: '100%',
    alignSelf: 'center',
  },
  onboardingActions: {
    flexShrink: 0,
    paddingTop: 8,
    paddingBottom: 16,
    maxWidth: 640,
    width: '100%',
    alignSelf: 'center',
  },
  onboardingTitle: {
    fontSize: 31,
    lineHeight: 35,
    color: 'white',
    letterSpacing: -1,
    marginTop: 12,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
    color: '#AEB5C6',
    marginTop: 14,
    minHeight: 48,
  },
  dots: { flexDirection: 'row', gap: 5, marginVertical: 24 },
  dot: { width: 6, height: 6, borderRadius: 4, backgroundColor: '#626D86' },
  activeDot: { width: 24, backgroundColor: '#3884FF' },
});
