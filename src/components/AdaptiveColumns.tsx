import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useResponsiveLayout } from '../hooks/useResponsiveLayout';
export function AdaptiveColumns({
  children,
  wide,
}: {
  children: React.ReactNode;
  wide?: boolean;
}) {
  const layout = useResponsiveLayout();
  return (
    <View style={[styles.row, !(wide ?? layout.wide) && styles.stack]}>
      {React.Children.toArray(children)
        .filter(Boolean)
        .map((child, index) => (
          <View key={index} style={styles.column}>
            {child}
          </View>
        ))}
    </View>
  );
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 24, alignItems: 'flex-start' },
  stack: { flexDirection: 'column', alignItems: 'stretch' },
  column: { flex: 1, minWidth: 0, gap: 12 },
});
