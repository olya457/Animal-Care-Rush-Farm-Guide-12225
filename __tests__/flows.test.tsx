import React from 'react';
import Renderer, { act } from 'react-test-renderer';
import { careTasks } from '../src/data/catalog';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StorageProvider } from '../src/storage/AppStorage';
import { ChecklistScreen } from '../src/screens/CareScreens';
import { InspectionScreen } from '../src/screens/ComfortScreens';
import { Button, Choice, Heading } from '../src/components/ui';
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

beforeEach(async () => {
  await AsyncStorage.clear();
});

test('care checklist only finishes after seven user checks and can restart', async () => {
  const props = {
    route: { params: { kind: 'care', id: 'cow' } },
    navigation: { goBack: jest.fn() },
  } as unknown as Props<'Checklist'>;
  let tree!: Renderer.ReactTestRenderer;
  await act(async () => {
    tree = Renderer.create(
      <StorageProvider>
        <ChecklistScreen {...props} />
      </StorageProvider>,
    );
  });
  const button = (title: string) =>
    tree.root.findAllByType(Button).find(node => node.props.title === title)!;
  expect(button('Finish checklist').props.disabled).toBe(true);
  for (let i = 0; i < 7; i++) {
    await act(async () => {
      tree.root
        .findAllByProps({ accessibilityLabel: careTasks[i][0] })
        .find(node => typeof node.props.onPress === 'function')!
        .props.onPress();
    });
  }
  expect(button('Finish checklist').props.disabled).toBe(false);
  await act(async () => {
    button('Restart').props.onPress();
  });
  expect(button('Finish checklist').props.disabled).toBe(true);
  expect(
    tree.root
      .findAll(node => node.props.accessibilityRole === 'checkbox')
      .every(node => !node.props.accessibilityState.checked),
  ).toBe(true);
  await act(async () => tree.unmount());
});

test('inspection requires answers and results reflect an identified problem', async () => {
  const props = { route: { params: { id: 'duck' } } } as Props<'Inspection'>;
  let tree!: Renderer.ReactTestRenderer;
  await act(async () => {
    tree = Renderer.create(
      <StorageProvider>
        <InspectionScreen {...props} />
      </StorageProvider>,
    );
  });
  const next = () =>
    tree.root
      .findAllByType(Button)
      .find(node => ['Next', 'View results'].includes(node.props.title))!;
  expect(next().props.disabled).toBe(true);
  for (let i = 0; i < 5; i++) {
    await act(async () => {
      tree.root.findAllByType(Choice)[i === 1 ? 2 : 0].props.onPress();
    });
    expect(next().props.disabled).toBe(false);
    await act(async () => next().props.onPress());
  }
  expect(
    tree.root
      .findAllByType(Heading)
      .some(node => String(node.props.children).includes('Problems detected')),
  ).toBe(true);
  await act(async () => tree.unmount());
});
