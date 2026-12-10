/**
 * ULTIM Design System — Arena Night / Arena Daylight
 *
 * The visual language is lifted from the Sports-Arena design handoff:
 * a near-black stage, charcoal surfaces, hairline structural borders, warm
 * paper typography and one functional arena orange. Arena Daylight maps each
 * token onto warm paper and white cards so the same components work in light.
 *
 * Typography is the identity: Barlow Condensed for oversized, tightly
 * tracked uppercase display type; Manrope for all functional body copy.
 * Corners are either gently rounded (10–22px) or fully pill-shaped.
 */

import { StyleSheet } from 'react-native';

// ─── Core tokens ─────────────────────────────────────────────────────────────
export type ThemeMode = 'dark' | 'light';

export type ThemeColors = {
  background: string;
  night: string;
  surface: string;
  surfaceDim: string;
  surfaceBright: string;
  surfaceLowest: string;
  surfaceLow: string;
  surfaceContainer: string;
  surfaceHigh: string;
  surfaceHighest: string;

  onSurface: string;
  onSurfaceVariant: string;
  onBackground: string;
  textMuted: string;
  muted: string;
  meta: string;
  paper: string;
  paperDim: string;

  primary: string;
  primaryHot: string;
  primaryContainer: string;
  primaryMuted: string;
  primaryBorder: string;
  onPrimary: string;
  onPrimaryMuted: string;

  secondary: string;
  secondaryContainer: string;
  onSecondary: string;
  gold: string;
  goldSoft: string;
  goldDeep: string;
  goldPanel: string;
  goldBorder: string;
  ink: string;
  inkSoft: string;
  inkFaint: string;

  tertiary: string;
  tertiaryContainer: string;
  onTertiary: string;

  error: string;
  errorContainer: string;
  errorMuted: string;
  errorBorder: string;
  success: string;
  successContainer: string;
  successBorder: string;
  info: string;
  outline: string;
  outlineVariant: string;
  border: string;
  line: string;
  lineSoft: string;

  glass: string;
  glassHigh: string;
  glassBorder: string;
  emberPanel: string;
  emberBorder: string;

  cardOverlayGradientStart: string;
  cardOverlayGradientEnd: string;
  /** Text/icons that sit on top of photos or dark scrims (never theme-flipped). */
  onImage: string;
};

/** Arena Night — the original near-black stage. */
export const DARK_COLORS: ThemeColors = {
  // Surfaces
  background: '#0A0B0D',
  night: '#0A0B0D',
  surface: '#121417',
  surfaceDim: '#0E0F11',
  surfaceBright: '#191B1F',
  surfaceLowest: '#0A0B0D',
  surfaceLow: '#191B1F',
  surfaceContainer: '#121417',
  surfaceHigh: '#1E2025',
  surfaceHighest: '#2B2D32',

  // Text
  onSurface: '#F6F2EA',
  onSurfaceVariant: '#D8D3CA',
  onBackground: '#F6F2EA',
  textMuted: '#AAA59D',
  muted: '#AAA59D',
  meta: '#8C8881',
  paper: '#F6F2EA',
  paperDim: '#D8D3CA',

  // Arena orange
  primary: '#FF6A1A',
  primaryHot: '#FF5100',
  primaryContainer: '#FF8A50',
  primaryMuted: 'rgba(255,106,26,0.12)',
  primaryBorder: 'rgba(255,106,26,0.42)',
  onPrimary: '#0A0B0D',
  onPrimaryMuted: 'rgba(10,11,13,0.65)',

  // Supporting accents (status only — orange remains the brand accent)
  secondary: '#FF8A50',
  secondaryContainer: 'rgba(255,138,80,0.12)',
  onSecondary: '#0A0B0D',
  gold: '#FF8A50',
  goldSoft: '#FFB27A',
  goldDeep: '#FF6A1A',
  goldPanel: 'rgba(255,106,26,0.12)',
  goldBorder: 'rgba(255,106,26,0.38)',
  ink: '#0A0B0D',
  inkSoft: 'rgba(10,11,13,0.62)',
  inkFaint: 'rgba(10,11,13,0.45)',

  tertiary: '#FFD2A8',
  tertiaryContainer: '#17110D',
  onTertiary: '#0A0B0D',

  // Utility & status
  error: '#F3727F',
  errorContainer: '#2B1214',
  errorMuted: 'rgba(243,114,127,0.12)',
  errorBorder: 'rgba(243,114,127,0.30)',
  success: '#7BD99A',
  successContainer: 'rgba(123,217,154,0.10)',
  successBorder: 'rgba(123,217,154,0.28)',
  info: '#7AA7FF',
  outline: '#2B2D32',
  outlineVariant: '#202227',
  border: '#2B2D32',
  line: '#2B2D32',
  lineSoft: '#202227',

  // Flat surface aliases (legacy components inherit the arena palette)
  glass: '#121417',
  glassHigh: '#191B1F',
  glassBorder: '#2B2D32',
  emberPanel: '#17110D',
  emberBorder: 'rgba(255,106,26,0.42)',

  // Imagery overlays (kept dark so photo captions stay legible)
  cardOverlayGradientStart: 'transparent',
  cardOverlayGradientEnd: 'rgba(10,11,13,0.94)',
  onImage: '#F6F2EA',
};

/** Arena Daylight — warm paper, white cards and a deeper orange for contrast. */
export const LIGHT_COLORS: ThemeColors = {
  // Surfaces
  background: '#F7F3EC',
  night: '#F7F3EC',
  surface: '#FFFFFF',
  surfaceDim: '#F1ECE3',
  surfaceBright: '#FBF8F2',
  surfaceLowest: '#F7F3EC',
  surfaceLow: '#F3EEE6',
  surfaceContainer: '#FFFFFF',
  surfaceHigh: '#EAE4D9',
  surfaceHighest: '#DDD6C9',

  // Text
  onSurface: '#191A1E',
  onSurfaceVariant: '#45413B',
  onBackground: '#191A1E',
  textMuted: '#6B665E',
  muted: '#6B665E',
  meta: '#756F65',
  paper: '#191A1E',
  paperDim: '#45413B',

  // Arena orange (deeper on paper so small labels keep their contrast)
  primary: '#C24400',
  primaryHot: '#B23B00',
  primaryContainer: '#FF8A50',
  primaryMuted: 'rgba(194,68,0,0.10)',
  primaryBorder: 'rgba(194,68,0,0.35)',
  onPrimary: '#FFFFFF',
  onPrimaryMuted: 'rgba(255,255,255,0.72)',

  // Supporting accents
  secondary: '#C24400',
  secondaryContainer: 'rgba(194,68,0,0.10)',
  onSecondary: '#FFFFFF',
  gold: '#C24400',
  goldSoft: '#FF8A50',
  goldDeep: '#C24400',
  goldPanel: 'rgba(194,68,0,0.10)',
  goldBorder: 'rgba(194,68,0,0.30)',
  ink: '#191A1E',
  inkSoft: 'rgba(25,26,30,0.62)',
  inkFaint: 'rgba(25,26,30,0.45)',

  tertiary: '#8A4B1E',
  tertiaryContainer: '#FFF0E3',
  onTertiary: '#FFFFFF',

  // Utility & status
  error: '#C93A4A',
  errorContainer: '#FBE7E9',
  errorMuted: 'rgba(201,58,74,0.10)',
  errorBorder: 'rgba(201,58,74,0.28)',
  success: '#1F8A4C',
  successContainer: 'rgba(31,138,76,0.10)',
  successBorder: 'rgba(31,138,76,0.28)',
  info: '#2F6FDB',
  outline: '#DCD5C8',
  outlineVariant: '#E7E1D6',
  border: '#DCD5C8',
  line: '#DCD5C8',
  lineSoft: '#EBE5DA',

  // Flat surface aliases
  glass: '#FFFFFF',
  glassHigh: '#FFFFFF',
  glassBorder: '#E7E1D6',
  emberPanel: '#FFF1E7',
  emberBorder: 'rgba(194,68,0,0.35)',

  // Imagery overlays (kept dark so photo captions stay legible)
  cardOverlayGradientStart: 'transparent',
  cardOverlayGradientEnd: 'rgba(10,11,13,0.94)',
  onImage: '#F6F2EA',
};

export const THEME_PALETTES: Record<ThemeMode, ThemeColors> = {
  dark: DARK_COLORS,
  light: LIGHT_COLORS,
};

let activeThemeMode: ThemeMode = 'dark';

export const setActiveThemeMode = (mode: ThemeMode) => {
  activeThemeMode = mode;
};

export const getActiveThemeMode = (): ThemeMode => activeThemeMode;

export const getActiveColors = (): ThemeColors => THEME_PALETTES[activeThemeMode];

/**
 * COLORS is a Proxy over the active palette. Reading it during render always
 * returns the current theme, so screens can stay concise while still being
 * theme-aware. Pair it with `createThemedStyles` for StyleSheet objects.
 */
export const COLORS: ThemeColors = new Proxy({} as ThemeColors, {
  get: (_target, prop: string) => (getActiveColors() as any)[prop],
});

/**
 * Lazy, per-theme StyleSheet cache. The factory runs the first time a style
 * is accessed in a given theme; switching themes swaps to that theme's sheet.
 * This lets existing module-level `styles.xyz` call sites stay unchanged.
 */
export const createThemedStyles = <T extends Record<string, any>>(factory: () => T): T => {
  const cache = new Map<ThemeMode, T>();
  const resolve = (): T => {
    let sheet = cache.get(activeThemeMode);
    if (!sheet) {
      sheet = StyleSheet.create(factory() as any) as T;
      cache.set(activeThemeMode, sheet);
    }
    return sheet;
  };

  return new Proxy({} as T, {
    get: (_target, prop) => (resolve() as any)[prop],
    has: (_target, prop) => prop in (resolve() as any),
    ownKeys: () => Reflect.ownKeys(resolve() as any),
    getOwnPropertyDescriptor: (_target, prop) => {
      const descriptor = Object.getOwnPropertyDescriptor(resolve() as any, prop);
      return descriptor ? { ...descriptor, configurable: true } : undefined;
    },
  });
};

// ─── Gradients ───────────────────────────────────────────────────────────────
// The reference design is intentionally flat; gradients are reserved for image
// legibility scrims. CTA gradients resolve to a solid arena orange.
export const GRADIENTS = {
  screen: ['#0A0B0D', '#0A0B0D', '#0A0B0D'] as const,
  ember: '#FF6A1A',
  primaryButton: ['#FF6A1A', '#FF6A1A'] as const,
  dangerButton: ['#F3727F', '#F3727F'] as const,
  darkButton: ['#191B1F', '#191B1F'] as const,
  successButton: ['#7BD99A', '#7BD99A'] as const,
};

// ─── Shadows ─────────────────────────────────────────────────────────────────
export const SHADOWS = {
  card: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 10,
    elevation: 3,
  },
  float: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.42,
    shadowRadius: 22,
    elevation: 14,
  },
  ember: {
    shadowColor: '#FF6A1A',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.22,
    shadowRadius: 12,
    elevation: 6,
  },
  gold: {
    shadowColor: '#FF6A1A',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 5,
  },
};

export const RADIUS = {
  sm: 10,
  default: 14,
  md: 12,
  lg: 16,
  xl: 20,
  card: 16,
  panel: 22,
  full: 9999,
  pill: 9999,
};

// ─── Motion ──────────────────────────────────────────────────────────────────
export const MOTION = {
  springSoft: { damping: 24, stiffness: 220, mass: 0.9 },
  springSnappy: { damping: 28, stiffness: 320, mass: 0.8 },
  durationFast: 160,
  durationMed: 240,
  durationSlow: 340,
} as const;

export const SPACING = {
  base: 4,
  xs: 8,
  sm: 16,
  md: 24,
  lg: 32,
  xl: 48,
  containerPadding: 20,
  cardGap: 12,
};

// ─── Fonts ───────────────────────────────────────────────────────────────────
// Barlow Condensed = display voice. Manrope = functional voice.
export const FONTS = {
  // Barlow Condensed
  display: 'BarlowCondensed_600SemiBold',
  displayMedium: 'BarlowCondensed_500Medium',
  displayBold: 'BarlowCondensed_700Bold',
  // Manrope
  regular: 'Manrope_400Regular',
  medium: 'Manrope_500Medium',
  semiBold: 'Manrope_600SemiBold',
  bold: 'Manrope_700Bold',
  extraBold: 'Manrope_800ExtraBold',
  black: 'Manrope_800ExtraBold',
};

// ─── Typography scale ────────────────────────────────────────────────────────
export const TYPOGRAPHY = {
  hero: {
    fontFamily: FONTS.display,
    fontSize: 52,
    lineHeight: 47,
    letterSpacing: 0.5,
    textTransform: 'uppercase' as const,
  },
  pageTitle: {
    fontFamily: FONTS.display,
    fontSize: 42,
    lineHeight: 38,
    letterSpacing: 0.6,
    textTransform: 'uppercase' as const,
  },
  sectionTitle: {
    fontFamily: FONTS.display,
    fontSize: 30,
    lineHeight: 29,
    letterSpacing: 0.4,
    textTransform: 'uppercase' as const,
  },
  cardTitle: {
    fontFamily: FONTS.display,
    fontSize: 24,
    lineHeight: 24,
    letterSpacing: 0.3,
    textTransform: 'uppercase' as const,
  },
  eyebrow: {
    fontFamily: FONTS.extraBold,
    fontSize: 10,
    lineHeight: 13,
    letterSpacing: 1.6,
    textTransform: 'uppercase' as const,
  },
  h1: {
    fontFamily: FONTS.extraBold,
    fontSize: 24,
    lineHeight: 30,
    letterSpacing: -0.5,
  },
  h2: {
    fontFamily: FONTS.bold,
    fontSize: 18,
    lineHeight: 24,
    letterSpacing: -0.3,
  },
  h3: {
    fontFamily: FONTS.bold,
    fontSize: 16,
    lineHeight: 21,
    letterSpacing: -0.2,
  },
  label: {
    fontFamily: FONTS.extraBold,
    fontSize: 10,
    lineHeight: 13,
    letterSpacing: 1.1,
    textTransform: 'uppercase' as const,
  },
  body: {
    fontFamily: FONTS.regular,
    fontSize: 14,
    lineHeight: 21,
  },
  bodyStrong: {
    fontFamily: FONTS.bold,
    fontSize: 14,
    lineHeight: 20,
  },
  caption: {
    fontFamily: FONTS.regular,
    fontSize: 12,
    lineHeight: 17,
  },
  button: {
    fontFamily: FONTS.extraBold,
    fontSize: 12,
    lineHeight: 15,
    letterSpacing: 0.5,
    textTransform: 'uppercase' as const,
  },
  number: {
    fontFamily: FONTS.display,
    fontSize: 32,
    lineHeight: 32,
    letterSpacing: 0.3,
  },
};
