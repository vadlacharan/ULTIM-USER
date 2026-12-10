import React, { useEffect, useState, useCallback } from 'react';
import { View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { enableFreeze } from 'react-native-screens';
import { NavigationContainer, DarkTheme, DefaultTheme } from '@react-navigation/native';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import {
  BarlowCondensed_500Medium,
  BarlowCondensed_600SemiBold,
  BarlowCondensed_700Bold,
} from '@expo-google-fonts/barlow-condensed';
import {
  Manrope_400Regular,
  Manrope_500Medium,
  Manrope_600SemiBold,
  Manrope_700Bold,
  Manrope_800ExtraBold,
} from '@expo-google-fonts/manrope';
import { AppProvider, useApp } from './src/context/AppContext';
import { RootNavigator } from './src/navigation/RootNavigator';
import { AnimatedSplash } from './src/components/AnimatedSplash';
import { ForceUpdateScreen, OptionalUpdateSheet } from './src/components/AppUpdateGate';
import { useAppUpdate } from './src/hooks/useAppUpdate';
import { ThemeProvider, useTheme } from './src/theme/ThemeProvider';
import type { AppUpdateDecision } from './src/services/appUpdates';

// Keep native splash visible while JS bundle + fonts load
SplashScreen.preventAutoHideAsync();

// Suspends inactive screens (paired with freezeOnBlur) to cut render jank.
enableFreeze(true);

function MainAppContent({
  updateDecision,
  updateChecking,
  onDismissUpdate,
  onRetryUpdate,
}: {
  updateDecision: AppUpdateDecision | null;
  updateChecking: boolean;
  onDismissUpdate: () => void;
  onRetryUpdate: () => void;
}) {
  const [showAnimatedSplash, setShowAnimatedSplash] = useState(true);
  const [appReady, setAppReady] = useState(false);
  const { colors } = useApp();
  const { isDark } = useTheme();

  const baseTheme = isDark ? DarkTheme : DefaultTheme;
  const navTheme = {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      background: colors.background,
      card: colors.surfaceContainer,
      text: colors.onSurface,
      border: colors.surfaceHigh,
      primary: colors.primary,
    },
  };

  const onLayout = useCallback(async () => {
    if (!appReady) {
      await SplashScreen.hideAsync().catch(() => { });
      setAppReady(true);
    }
  }, [appReady]);

  return (
    <View style={[styles.rootView, { backgroundColor: colors.background }]} onLayout={onLayout}>
      {/* The brand splash is always dark, so keep light status icons over it. */}
      <StatusBar
        style={showAnimatedSplash || isDark ? 'light' : 'dark'}
        backgroundColor="transparent"
        translucent
      />
      <NavigationContainer theme={navTheme}>
        <RootNavigator />
      </NavigationContainer>

      {/* Animated splash sits on top until animation finishes */}
      {showAnimatedSplash && (
        <AnimatedSplash onFinish={() => setShowAnimatedSplash(false)} />
      )}

      {/* Optional update waits for the splash so the first frame stays clean */}
      {!showAnimatedSplash && updateDecision && !updateDecision.forceUpdate && (
        <OptionalUpdateSheet
          decision={updateDecision}
          checking={updateChecking}
          onRetry={onRetryUpdate}
          onDismiss={onDismissUpdate}
        />
      )}
    </View>
  );
}

/**
 * Boot gate: the release check runs before AppProvider (and therefore before
 * GPS, facilities, plans and session hydration). A mandatory update never
 * reaches the navigator; an optional one becomes a dismissible sheet.
 */
function AppBootstrap() {
  const update = useAppUpdate();

  useEffect(() => {
    if (!update.initializing) {
      SplashScreen.hideAsync().catch(() => { });
    }
  }, [update.initializing]);

  if (update.initializing) return null;

  if (update.decision?.forceUpdate) {
    return (
      <ForceUpdateScreen
        decision={update.decision}
        checking={update.checking}
        onRetry={update.recheck}
      />
    );
  }

  return (
    <AppProvider>
      <MainAppContent
        updateDecision={update.decision}
        updateChecking={update.checking}
        onDismissUpdate={update.dismiss}
        onRetryUpdate={update.recheck}
      />
    </AppProvider>
  );
}

function AppShell() {
  const { colors } = useTheme();

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: colors.background }}>
      <SafeAreaProvider>
        <AppBootstrap />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default function App() {
  const [fontsLoaded] = useFonts({
    BarlowCondensed_500Medium,
    BarlowCondensed_600SemiBold,
    BarlowCondensed_700Bold,
    Manrope_400Regular,
    Manrope_500Medium,
    Manrope_600SemiBold,
    Manrope_700Bold,
    Manrope_800ExtraBold,
  });

  // Don't render anything until fonts are ready — avoids FOUT
  if (!fontsLoaded) return null;

  return (
    <ThemeProvider>
      <AppShell />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  rootView: {
    flex: 1,
  },
});
