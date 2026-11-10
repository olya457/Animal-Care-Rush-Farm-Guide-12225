import React from 'react';
import Renderer, { act } from 'react-test-renderer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StorageProvider, useStorage } from '../src/storage/AppStorage';
import { LearningDetailScreen } from '../src/screens/LearningScreens';
import { LayoutProvider } from '../src/hooks/useResponsiveLayout';
import { Button } from '../src/components/ui';
import type { Props } from '../src/navigation/types';
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest'),
);
jest.mock('@react-navigation/native', () => ({
  useIsFocused: () => true,
  useNavigation: () => ({
    navigate: jest.fn(),
    canGoBack: () => true,
    goBack: jest.fn(),
  }),
}));
jest.mock('react-native-safe-area-context', () => ({
  SafeAreaView: require('react-native').View,
}));
jest.mock('react-native-linear-gradient', () => require('react-native').View);
jest.setTimeout(60000);
let data: ReturnType<typeof useStorage>;
function Probe() {
  data = useStorage();
  return null;
}
test('reading and saved state survive changing between compact and expanded layouts', async () => {
  await AsyncStorage.clear();
  const props = {
    route: { params: { id: 'daily-observation' } },
  } as Props<'LearningDetail'>;
  const render = (width: number) => (
    <StorageProvider>
      <LayoutProvider value={{ width, height: 900 }}>
        <LearningDetailScreen {...props} />
        <Probe />
      </LayoutProvider>
    </StorageProvider>
  );
  let tree!: Renderer.ReactTestRenderer;
  await act(async () => {
    tree = Renderer.create(render(320));
  });
  const button = (title: string) =>
    tree.root.findAllByType(Button).find(v => v.props.title === title)!;
  await act(async () => {
    await button('☆ Save for later').props.onPress();
  });
  await act(async () => {
    await button('Mark reviewed').props.onPress();
  });
  await act(async () => tree.update(render(800)));
  expect(button('★ Saved')).toBeTruthy();
  expect(button('✓ Reviewed')).toBeTruthy();
  expect(data.state.learningSaved).toEqual(['daily-observation']);
  await act(async () => tree.unmount());
  await act(async () => {
    tree = Renderer.create(render(320));
  });
  expect(data.state.learningRead).toEqual(['daily-observation']);
  await act(async () => tree.unmount());
});
