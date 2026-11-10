import { createContext, useContext } from 'react';
import { useWindowDimensions } from 'react-native';
import { layoutMetrics } from '../utils/layout';
const FrameContext = createContext<{
  width: number;
  height: number;
  division?: { x: number; width: number };
} | null>(null);
export const LayoutProvider = FrameContext.Provider;
export function useResponsiveLayout() {
  const window = useWindowDimensions();
  const frame = useContext(FrameContext);
  return {
    ...layoutMetrics(
      frame?.width ?? window.width,
      frame?.height ?? window.height,
      window.fontScale,
    ),
    division: frame?.division,
  };
}
