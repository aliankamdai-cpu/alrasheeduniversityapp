import { DefaultTheme, DarkTheme } from '@react-navigation/native';
import { BRAND_COLORS, DARK_MODE_COLORS } from './colors';
import { BORDER_RADIUS } from './theme';

/**
 * Light Theme Configuration
 */
export const AlRasheedLightTheme = {
  ...DefaultTheme,
  dark: false,
  colors: {
    ...DefaultTheme.colors,
    primary: BRAND_COLORS.primary,
    background: BRAND_COLORS.background,
    card: BRAND_COLORS.background,
    text: BRAND_COLORS.textPrimary,
    border: BRAND_COLORS.border,
    notification: BRAND_COLORS.accent,
    
    // Custom colors
    surface: BRAND_COLORS.surface,
    surfaceVariant: BRAND_COLORS.surfaceVariant,
    textSecondary: BRAND_COLORS.textSecondary,
    textTertiary: BRAND_COLORS.textTertiary,
    success: BRAND_COLORS.success,
    warning: BRAND_COLORS.warning,
    error: BRAND_COLORS.error,
    info: BRAND_COLORS.info,
    
    // Chat
    chatSent: BRAND_COLORS.chatSent,
    chatReceived: BRAND_COLORS.chatReceived,
    chatSentText: BRAND_COLORS.chatSentText,
    chatReceivedText: BRAND_COLORS.chatReceivedText,
  },
};

/**
 * Dark Theme Configuration
 */
export const AlRasheedDarkTheme = {
  ...DarkTheme,
  dark: true,
  colors: {
    ...DarkTheme.colors,
    primary: BRAND_COLORS.secondary, // Use secondary color in dark mode for better contrast
    background: DARK_MODE_COLORS.background,
    card: DARK_MODE_COLORS.surface,
    text: DARK_MODE_COLORS.textPrimary,
    border: DARK_MODE_COLORS.border,
    notification: BRAND_COLORS.accent,
    
    // Custom colors
    surface: DARK_MODE_COLORS.surface,
    surfaceVariant: DARK_MODE_COLORS.surfaceVariant,
    textSecondary: DARK_MODE_COLORS.textSecondary,
    textTertiary: DARK_MODE_COLORS.textTertiary,
    success: '#34D399', // Lighter green for dark mode
    warning: '#FBBF24', // Lighter amber for dark mode
    error: '#F87171',   // Lighter red for dark mode
    info: '#60A5FA',    // Lighter blue for dark mode
    
    // Chat
    chatSent: BRAND_COLORS.secondary,
    chatReceived: '#334155',
    chatSentText: '#FFFFFF',
    chatReceivedText: '#F1F5F9',
  },
};

/**
 * Theme Type for TypeScript
 */
export type AlRasheedTheme = typeof AlRasheedLightTheme | typeof AlRasheedDarkTheme;

/**
 * Border Radius Configuration
 */
export const themeBorderRadius = {
  sm: BORDER_RADIUS.sm,
  md: BORDER_RADIUS.md,
  lg: BORDER_RADIUS.lg,
  xl: BORDER_RADIUS.xl,
  '2xl': BORDER_RADIUS['2xl'],
  full: BORDER_RADIUS.full,
};
