import { createContext, useContext } from 'react';
import type { Edge, EdgeInsets } from 'react-native-safe-area-context';

export const ClearedEdgesContext = createContext<readonly Edge[]>([]);

export function useViewportSafeArea() {
  const cleared = useContext(ClearedEdgesContext);
  return {
    edges: (requested: readonly Edge[] = ['top', 'bottom', 'left', 'right']) =>
      requested.filter(edge => !cleared.includes(edge)),
    insets: (insets: EdgeInsets): EdgeInsets => ({
      top: cleared.includes('top') ? 0 : insets.top,
      bottom: cleared.includes('bottom') ? 0 : insets.bottom,
      left: cleared.includes('left') ? 0 : insets.left,
      right: cleared.includes('right') ? 0 : insets.right,
    }),
  };
}
