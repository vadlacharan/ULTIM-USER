import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { Appearance } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import {
  ThemeColors,
  ThemeMode,
  THEME_PALETTES,
  setActiveThemeMode,
} from './theme';

const THEME_STORE_KEY = 'ultim_theme_mode';

interface ThemeContextValue {
  mode: ThemeMode;
  colors: ThemeColors;
  isDark: boolean;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Arena Night remains the default until the stored preference is read.
  const [mode, setModeState] = useState<ThemeMode>('dark');

  // Keep the module-level palette in sync before children render. This is what
  // makes the COLORS Proxy and lazily-created StyleSheets resolve correctly.
  setActiveThemeMode(mode);

  useEffect(() => {
    // Align native surfaces (alerts, keyboards, sheets) with the app theme.
    Appearance.setColorScheme(mode);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let cancelled = false;
    SecureStore.getItemAsync(THEME_STORE_KEY)
      .then((stored) => {
        if (!cancelled && (stored === 'dark' || stored === 'light') && stored !== mode) {
          setActiveThemeMode(stored);
          Appearance.setColorScheme(stored);
          setModeState(stored);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
    // Only hydrate once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setMode = useCallback((next: ThemeMode) => {
    setActiveThemeMode(next);
    Appearance.setColorScheme(next);
    setModeState(next);
    SecureStore.setItemAsync(THEME_STORE_KEY, next).catch(() => {});
  }, []);

  const toggleMode = useCallback(() => {
    setModeState((current) => {
      const next: ThemeMode = current === 'dark' ? 'light' : 'dark';
      setActiveThemeMode(next);
      Appearance.setColorScheme(next);
      SecureStore.setItemAsync(THEME_STORE_KEY, next).catch(() => {});
      return next;
    });
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      mode,
      colors: THEME_PALETTES[mode],
      isDark: mode === 'dark',
      setMode,
      toggleMode,
    }),
    [mode, setMode, toggleMode]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
