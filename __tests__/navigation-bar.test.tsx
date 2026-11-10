import { ClearedEdgesContext } from '../src/hooks/useViewportSafeArea';
import React from 'react';
import { StyleSheet } from 'react-native';
import { LayoutProvider } from '../src/hooks/useResponsiveLayout';
import Renderer, { act } from 'react-test-renderer';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { renderFloatingTabBar } from '../src/navigation/FloatingTabBar';

test('tab bar callback is safe outside React rendering and tabs navigate', async () => {
  const names = ['Care', 'Feeding', 'Behavior', 'Comfort', 'First Aid'];
  const navigate = jest.fn();
  const emit = jest.fn(() => ({ defaultPrevented: false }));
  const props = {
    state: { index: 0, routes: names.map(name => ({ name, key: name })) },
    descriptors: Object.fromEntries(names.map(name => [name, { options: {} }])),
    navigation: { navigate, emit },
    insets: { top: 0, right: 0, bottom: 0, left: 0 },
  } as unknown as BottomTabBarProps;
  // This is how the navigator calls tabBar: it must create an element, not call hooks.
  const element = renderFloatingTabBar(props);
  expect(React.isValidElement(element)).toBe(true);
  let tree!: Renderer.ReactTestRenderer;
  await act(async () => {
    tree = Renderer.create(element);
  });
  const tabs = tree.root.findAll(
    node =>
      typeof node.props.onPress === 'function' &&
      node.props.accessibilityRole === 'tab',
  );
  expect(tabs).toHaveLength(5);
  expect(tabs[0].props.accessibilityState.selected).toBe(true);
  await act(async () => {
    tabs[1].props.onPress();
  });
  expect(navigate).toHaveBeenCalledWith('Feeding', undefined);
  await act(async () => {
    tree.unmount();
  });
});

test('navigation switches between bottom bar and rail as the usable display changes', async () => {
  const props = {
    state: { index: 0, routes: [{ name: 'Care', key: 'Care' }] },
    descriptors: { Care: { options: {} } },
    navigation: { navigate: jest.fn(), emit: jest.fn() },
    insets: { top: 24, right: 40, bottom: 34, left: 0 },
  } as unknown as BottomTabBarProps;
  const renderAt = (width: number, height: number) => (
    <LayoutProvider value={{ width, height }}>
      {renderFloatingTabBar(props)}
    </LayoutProvider>
  );
  let tree!: Renderer.ReactTestRenderer;
  await act(async () => {
    tree = Renderer.create(renderAt(402, 874));
  });
  const style = () =>
    StyleSheet.flatten(
      tree.root.findByProps({ testID: 'adaptive-tab-bar' }).props.style,
    );
  expect(style().flexDirection).toBe('row');
  expect(style().bottom).toBe(34);
  await act(async () => {
    tree.update(renderAt(874, 402));
  });
  expect(style().flexDirection).toBe('column');
  expect(style().width).toBe(64);
  expect(style().right).toBe(40);
  expect(style().top).toBe(24);
  await act(async () => {
    tree.update(renderAt(800, 900));
  });
  expect(style().flexDirection).toBe('column');
  // A fold can leave a narrow usable pane even when the full display is wide.
  await act(async () => {
    tree.update(renderAt(390, 900));
  });
  expect(style().flexDirection).toBe('row');
  await act(async () => {
    tree.update(
      <ClearedEdgesContext.Provider value={['right']}>
        {renderAt(466, 504)}
      </ClearedEdgesContext.Provider>,
    );
  });
  expect(style().left).toBe(20);
  expect(style().right).toBe(20);
  await act(async () => {
    tree.unmount();
  });
});
