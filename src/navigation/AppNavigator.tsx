import { useViewportSafeArea } from '../hooks/useViewportSafeArea';
import React from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { renderFloatingTabBar } from './FloatingTabBar';
import { useResponsiveLayout } from '../hooks/useResponsiveLayout';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors as c } from '../theme';
import type { Routes } from './types';
import {
  AnimalScreen,
  ArticleScreen,
  BodyMapScreen,
  CareHome,
  ChecklistScreen,
} from '../screens/CareScreens';
import {
  FeedBuilderScreen,
  FeedDetailScreen,
  FeedLibraryScreen,
  FeedResultScreen,
  FeedingHome,
} from '../screens/FeedingScreens';
import {
  BehaviorHome,
  BehaviorScreen,
  CompareScreen,
  QuickCheckScreen,
  SignalDetailScreen,
  SignalsScreen,
  SoundsScreen,
} from '../screens/BehaviorScreens';
import {
  ComfortHome,
  HousingMapScreen,
  HousingScreen,
  ImprovementsScreen,
  InspectionScreen,
} from '../screens/ComfortScreens';
import {
  EmergencyScreen,
  EmergencySelectScreen,
  FirstAidHome,
  KitScreen,
  SafetyGuideScreen,
  SettingsScreen,
} from '../screens/FirstAidScreens';
import {
  LearningLibraryScreen,
  LearningDetailScreen,
} from '../screens/LearningScreens';
import { useReducedMotion } from '../hooks/useReducedMotion';
const Stack = createNativeStackNavigator<Routes>();
const Tab = createBottomTabNavigator();
type Section = 'Care' | 'Feeding' | 'Behavior' | 'Comfort' | 'First Aid';
const homes = {
  Care: CareHome,
  Feeding: FeedingHome,
  Behavior: BehaviorHome,
  Comfort: ComfortHome,
  'First Aid': FirstAidHome,
};
function SectionStack({ section }: { section: Section }) {
  const reduced = useReducedMotion();
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: c.background },
        animation: reduced ? 'none' : 'slide_from_right',
      }}
    >
      <Stack.Screen name="Home" component={homes[section]} />
      <Stack.Screen name="LearningLibrary" component={LearningLibraryScreen} />
      <Stack.Screen name="LearningDetail" component={LearningDetailScreen} />
      <Stack.Screen name="Animal" component={AnimalScreen} />
      <Stack.Screen name="BodyMap" component={BodyMapScreen} />
      <Stack.Screen name="Checklist" component={ChecklistScreen} />
      <Stack.Screen name="Article" component={ArticleScreen} />
      <Stack.Screen name="FeedLibrary" component={FeedLibraryScreen} />
      <Stack.Screen name="FeedDetail" component={FeedDetailScreen} />
      <Stack.Screen name="FeedBuilder" component={FeedBuilderScreen} />
      <Stack.Screen name="FeedResult" component={FeedResultScreen} />
      <Stack.Screen name="Behavior" component={BehaviorScreen} />
      <Stack.Screen name="Signals" component={SignalsScreen} />
      <Stack.Screen name="SignalDetail" component={SignalDetailScreen} />
      <Stack.Screen name="QuickCheck" component={QuickCheckScreen} />
      <Stack.Screen name="Compare" component={CompareScreen} />
      <Stack.Screen name="Sounds" component={SoundsScreen} />
      <Stack.Screen name="Housing" component={HousingScreen} />
      <Stack.Screen name="HousingMap" component={HousingMapScreen} />
      <Stack.Screen name="Inspection" component={InspectionScreen} />
      <Stack.Screen name="Improvements" component={ImprovementsScreen} />
      <Stack.Screen name="EmergencySelect" component={EmergencySelectScreen} />
      <Stack.Screen name="Emergency" component={EmergencyScreen} />
      <Stack.Screen name="SafetyGuide" component={SafetyGuideScreen} />
      <Stack.Screen name="Kit" component={KitScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
  );
}
function CareStack() {
  return <SectionStack section="Care" />;
}
function FeedingStack() {
  return <SectionStack section="Feeding" />;
}
function BehaviorStack() {
  return <SectionStack section="Behavior" />;
}
function ComfortStack() {
  return <SectionStack section="Comfort" />;
}
function FirstAidStack() {
  return <SectionStack section="First Aid" />;
}
export function AppNavigator() {
  const { navigationRail } = useResponsiveLayout();
  const insets = useViewportSafeArea().insets(useSafeAreaInsets());
  return (
    <NavigationContainer
      theme={{
        ...DarkTheme,
        colors: {
          ...DarkTheme.colors,
          background: c.background,
          card: c.card,
          border: c.border,
          primary: c.accent,
          text: c.text,
        },
      }}
    >
      <Tab.Navigator
        tabBar={renderFloatingTabBar}
        screenOptions={{
          headerShown: false,
          sceneStyle: {
            marginRight: navigationRail ? 84 + Math.max(20, insets.right) : 0,
          },
        }}
      >
        <Tab.Screen name="Care" component={CareStack} />
        <Tab.Screen name="Feeding" component={FeedingStack} />
        <Tab.Screen name="Behavior" component={BehaviorStack} />
        <Tab.Screen name="Comfort" component={ComfortStack} />
        <Tab.Screen name="First Aid" component={FirstAidStack} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
