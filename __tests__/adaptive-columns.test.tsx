import React from 'react';
import Renderer, { act } from 'react-test-renderer';
import { View } from 'react-native';
import { AdaptiveColumns } from '../src/components/AdaptiveColumns';
import {
  LayoutProvider,
  useResponsiveLayout,
} from '../src/hooks/useResponsiveLayout';
function Probe({ id }: { id: string }) {
  const layout = useResponsiveLayout();
  return <View testID={id} accessibilityLabel={String(layout.width)} />;
}
test('nested columns use measured width and stack inside a small Duo pane', async () => {
  let tree!: Renderer.ReactTestRenderer;
  await act(async () => {
    tree = Renderer.create(
      <LayoutProvider value={{ width: 800, height: 600 }}>
        <AdaptiveColumns wide>
          <Probe id="left" />
          <Probe id="right" />
        </AdaptiveColumns>
      </LayoutProvider>,
    );
  });
  expect(
    tree.root.findByProps({ testID: 'left' }).props.accessibilityLabel,
  ).toBe('388');
  const container = tree.root.findAll(
    node => typeof node.props.onLayout === 'function',
  )[0];
  await act(async () => {
    container.props.onLayout({ nativeEvent: { layout: { width: 280 } } });
  });
  expect(
    tree.root.findByProps({ testID: 'left' }).props.accessibilityLabel,
  ).toBe('280');
  expect(
    tree.root.findByProps({ testID: 'right' }).props.accessibilityLabel,
  ).toBe('280');
  await act(async () => {
    tree.unmount();
  });
});
