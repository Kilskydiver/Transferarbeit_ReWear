import { useWindowDimensions } from 'react-native';

import { MaxContentWidth, Spacing } from '@/constants/theme';

export const GRID_PADDING = Spacing.four - 4;
export const GRID_GAP = Spacing.three;

/** Spaltenzahl und Kachelbreite für Produktraster abhängig von der Bildschirmbreite. */
export function useProductGrid() {
  const { width } = useWindowDimensions();
  const contentWidth = Math.min(width, MaxContentWidth) - GRID_PADDING * 2;
  const columns = contentWidth >= 560 ? 3 : 2;
  const itemWidth = (contentWidth - GRID_GAP * (columns - 1)) / columns;
  return { columns, itemWidth };
}
