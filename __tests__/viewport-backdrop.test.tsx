import React from 'react';
import Renderer, { act } from 'react-test-renderer';
import { StyleSheet, View } from 'react-native';
import {
  AdaptiveViewport,
  ViewportBackdrop,
} from '../src/components/AdaptiveViewport';
import { useResponsiveLayout } from '../src/hooks/useResponsiveLayout';

let contentFrame: { width: number; height: number };
function Content() {
  contentFrame = useResponsiveLayout();
  return (
    <ViewportBackdrop>
      <View testID="background-image" />
    </ViewportBackdrop>
  );
}

test('Duo background covers the full screen while content avoids reserved regions', async () => {
  let tree!: Renderer.ReactTestRenderer;
  await act(async () => {
    tree = Renderer.create(
      <AdaptiveViewport>
        <Content />
      </AdaptiveViewport>,
    );
  });
  const root = tree.root.findByType(AdaptiveViewport);
  const layoutTarget = root.findAll(
    node => typeof node.props.onLayout === 'function',
  )[0];
  await act(async () => {
    layoutTarget.props.onLayout({
      nativeEvent: { layout: { width: 466, height: 678 } },
    });
  });
  const observer = root.findAll(
    node => typeof node.props.onRegionsChange === 'function',
  )[0];
  await act(async () => {
    observer.props.onRegionsChange({
      nativeEvent: {
        width: 466,
        height: 678,
        regions: [{ kind: 'occlusion', x: 380, y: 0, width: 86, height: 174 }],
      },
    });
  });
  const background = tree.root.findByType(ViewportBackdrop).findByType(View);
  const bounds = StyleSheet.flatten(background.props.style);
  expect(bounds).toMatchObject({ left: 0, top: -174, width: 466, height: 678 });
  expect(contentFrame!).toMatchObject({ width: 466, height: 504 });
  expect(background.props.pointerEvents).toBe('none');
  await act(async () => {
    observer.props.onRegionsChange({
      nativeEvent: { width: 466, height: 678, regions: [] },
    });
  });
  expect(StyleSheet.flatten(background.props.style).top).toBe(0);
  expect(contentFrame!).toMatchObject({ width: 466, height: 678 });
  await act(async () => {
    tree.unmount();
  });
});
