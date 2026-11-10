import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StorageProvider, useStorage } from '../src/storage/AppStorage';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest'),
);

let context: ReturnType<typeof useStorage>;
function Probe() {
  context = useStorage();
  return null;
}

beforeEach(async () => {
  await AsyncStorage.clear();
});

test('starts without fictional user information and restores saved changes', async () => {
  let tree: ReactTestRenderer.ReactTestRenderer;
  await act(async () => {
    tree = ReactTestRenderer.create(
      <StorageProvider>
        <Probe />
      </StorageProvider>,
    );
  });
  expect(context.ready).toBe(true);
  expect(context.state.vetPhone).toBe('');
  expect(context.state.checks).toEqual({});
  await act(async () => {
    await context.update({
      vetName: 'My veterinary practice',
      vetPhone: '+380123456789',
      checks: { 'care:cow': [0, 2] },
      notes: { cow: 'Observed today' },
    });
  });
  await act(async () => {
    tree.unmount();
  });
  await act(async () => {
    tree = ReactTestRenderer.create(
      <StorageProvider>
        <Probe />
      </StorageProvider>,
    );
  });
  expect(context.state.vetPhone).toBe('+380123456789');
  expect(context.state.checks['care:cow']).toEqual([0, 2]);
  expect(context.state.notes.cow).toBe('Observed today');
  await act(async () => {
    tree.unmount();
  });
});
