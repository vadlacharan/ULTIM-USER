import React from 'react';
import { StyleSheet, View } from 'react-native';
import { createThemedStyles, COLORS } from '../theme/theme';
import { useTheme } from '../theme/ThemeProvider';

/**
 * Flat stage behind every screen. Warm paper in Arena Daylight, near-black in
 * Arena Night. Imagery and orange accents carry the depth in both themes.
 */
const AppBackgroundComponent: React.FC = () => {
  // Subscribe so the memoized backdrop repaints when the theme changes.
  useTheme();
  return <View pointerEvents="none" style={styles.base} />;
};

export const AppBackground = React.memo(AppBackgroundComponent);

const styles = createThemedStyles(() => StyleSheet.create({
  base: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.background,
  },
}));
