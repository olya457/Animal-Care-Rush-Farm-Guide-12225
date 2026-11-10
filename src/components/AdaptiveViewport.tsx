import { ClearedEdgesContext } from '../hooks/useViewportSafeArea';
import React, { createContext, useContext, useState } from 'react';
import {
  Platform,
  requireNativeComponent,
  StyleSheet,
  View,
  useWindowDimensions,
  type NativeSyntheticEvent,
  type ViewProps,
} from 'react-native';
import { LayoutProvider } from '../hooks/useResponsiveLayout';
import {
  usableFrame,
  expandedViewport,
  clearedOcclusionEdges,
  type ReservedRegion,
} from '../utils/layout';
import { colors } from '../theme';
const BackdropContext = createContext({ x: 0, y: 0, width: 0, height: 0 });

// Decorative backgrounds can extend behind reserved regions; controls cannot.
export function ViewportBackdrop({ children }: { children: React.ReactNode }) {
  const bounds = useContext(BackdropContext);
  return (
    <View
      pointerEvents="none"
      style={[
        styles.backdrop,
        {
          left: 0 - bounds.x,
          top: 0 - bounds.y,
          width: bounds.width,
          height: bounds.height,
        },
      ]}
    >
      {children}
    </View>
  );
}
type RegionEvent = { regions: ReservedRegion[]; width: number; height: number };
const RegionObserver =
  Platform.OS === 'ios'
    ? requireNativeComponent<
        ViewProps & {
          onRegionsChange: (event: NativeSyntheticEvent<RegionEvent>) => void;
        }
      >('FarmRegionObserver')
    : null;
export function AdaptiveViewport({
  children,
  preferSideForCorners = false,
}: {
  children: React.ReactNode;
  preferSideForCorners?: boolean;
}) {
  const window = useWindowDimensions();
  const [report, setReport] = useState<RegionEvent>({
    regions: [],
    width: 0,
    height: 0,
  });
  const [size, setSize] = useState({
    width: window.width,
    height: window.height,
  });
  const valid =
    Math.abs(report.width - size.width) < 1 &&
    Math.abs(report.height - size.height) < 1;
  const regions = valid ? report.regions : [];
  const expanded = preferSideForCorners
    ? expandedViewport(size.width, size.height, regions)
    : null;
  const frame =
    expanded?.frame ?? usableFrame(size.width, size.height, regions);

  return (
    <View
      style={styles.root}
      onLayout={event => {
        const { width, height } = event.nativeEvent.layout;
        setSize(previous =>
          previous.width === width && previous.height === height
            ? previous
            : { width, height },
        );
      }}
    >
      {RegionObserver && (
        <RegionObserver
          pointerEvents="none"
          style={StyleSheet.absoluteFill}
          onRegionsChange={event => setReport(event.nativeEvent)}
        />
      )}
      <View
        style={[
          styles.viewport,
          {
            left: frame.x,
            top: frame.y,
            width: frame.width,
            height: frame.height,
          },
        ]}
      >
        <BackdropContext.Provider value={{ ...size, x: frame.x, y: frame.y }}>
          <ClearedEdgesContext.Provider
            value={clearedOcclusionEdges(frame, valid ? report.regions : [])}
          >
            <LayoutProvider value={{ ...frame, division: expanded?.division }}>
              {children}
            </LayoutProvider>
          </ClearedEdgesContext.Provider>
        </BackdropContext.Provider>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  viewport: { position: 'absolute' },
  backdrop: { position: 'absolute' },
});
