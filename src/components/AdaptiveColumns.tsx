import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  LayoutProvider,
  useResponsiveLayout,
} from '../hooks/useResponsiveLayout';
export function AdaptiveColumns({
  children,
  wide,
}: {
  children: React.ReactNode;
  wide?: boolean;
}) {
  const layout = useResponsiveLayout();
  const [measured, setMeasured] = useState<number>();
  const width = measured ?? layout.width;
  const columns = React.Children.toArray(children).filter(Boolean);
  const horizontal = (wide ?? layout.wide) && width >= 640;
  const columnWidth = horizontal
    ? (width - 24 * (columns.length - 1)) / Math.max(1, columns.length)
    : width;
  return (
    <View
      onLayout={event => setMeasured(event.nativeEvent.layout.width)}
      style={[styles.row, !horizontal && styles.stack]}
    >
      {columns.map((child, index) => (
        <View key={index} style={[styles.column, { width: columnWidth }]}>
          <LayoutProvider value={{ width: columnWidth, height: layout.height }}>
            {child}
          </LayoutProvider>
        </View>
      ))}
    </View>
  );
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 24, alignItems: 'flex-start' },
  stack: { flexDirection: 'column', alignItems: 'stretch' },
  column: { minWidth: 0, gap: 12 },
});
