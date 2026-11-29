import React, { useCallback, useState } from 'react';
import { StatusBar, View, ActivityIndicator, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StorageProvider, useStorage } from './src/storage/AppStorage';
import { AppNavigator } from './src/navigation/AppNavigator';
import { OnboardingScreen, SplashScreen } from './src/screens/WelcomeScreens';
import { MotionPreferencesProvider } from './src/hooks/useReducedMotion';
import { AdaptiveViewport } from './src/components/AdaptiveViewport';
import { ScreenBackground } from './src/components/ScreenBackground';
import { colors } from './src/theme';
function AppContent() {
  const [loading, setLoading] = useState(true);
  const { state, ready } = useStorage();
  const finish = useCallback(() => setLoading(false), []);
  const content = loading ? (
    <SplashScreen onDone={finish} />
  ) : !ready ? (
    <View style={styles.loading}>
      <ScreenBackground />
      <ActivityIndicator color={colors.accent} />
    </View>
  ) : state.onboarded ? (
    <AppNavigator />
  ) : (
    <OnboardingScreen />
  );
  return (
    <AdaptiveViewport
      preferSideForCorners={!loading && ready && state.onboarded}
    >
      <SafeAreaProvider>
        <StatusBar
          barStyle="light-content"
          backgroundColor={colors.background}
        />
        {content}
      </SafeAreaProvider>
    </AdaptiveViewport>
  );
}
export default function App() {
  return (
    <MotionPreferencesProvider>
      <StorageProvider>
        <AppContent />
      </StorageProvider>
    </MotionPreferencesProvider>
  );
}
const styles = StyleSheet.create({
  loading: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
