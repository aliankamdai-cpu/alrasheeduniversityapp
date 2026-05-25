import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from 'react-native';
import { BRAND_COLORS } from '../constants/colors';
import { SPACING, BORDER_RADIUS, FONT_SIZES, FONT_WEIGHTS, SHADOWS } from '../constants/theme';

/**
 * Reusable Button Styles
 */
export const buttonStyles = {
  primary: {
    backgroundColor: BRAND_COLORS.primary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
  
  primaryText: {
    color: BRAND_COLORS.textInverse,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.semibold,
  } as TextStyle,
  
  secondary: {
    backgroundColor: BRAND_COLORS.secondary,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
  
  secondaryText: {
    color: BRAND_COLORS.textInverse,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.semibold,
  } as TextStyle,
  
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: BRAND_COLORS.primary,
    paddingVertical: SPACING.md - 2,
    paddingHorizontal: SPACING.lg - 2,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
  
  outlineText: {
    color: BRAND_COLORS.primary,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.semibold,
  } as TextStyle,
  
  accent: {
    backgroundColor: BRAND_COLORS.accent,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
  
  accentText: {
    color: BRAND_COLORS.textPrimary,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.semibold,
  } as TextStyle,
  
  disabled: {
    backgroundColor: BRAND_COLORS.surfaceVariant,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
  
  disabledText: {
    color: BRAND_COLORS.textTertiary,
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.regular,
  } as TextStyle,
};

/**
 * Card Styles
 */
export const cardStyles = {
  base: {
    backgroundColor: BRAND_COLORS.background,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    ...SHADOWS.sm,
  } as ViewStyle,
  
  elevated: {
    backgroundColor: BRAND_COLORS.background,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    ...SHADOWS.md,
  } as ViewStyle,
  
  interactive: {
    backgroundColor: BRAND_COLORS.background,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    ...SHADOWS.sm,
  } as ViewStyle,
  
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  } as ViewStyle,
  
  title: {
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    color: BRAND_COLORS.textPrimary,
    marginBottom: SPACING.xs,
  } as TextStyle,
  
  subtitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.regular,
    color: BRAND_COLORS.textSecondary,
  } as TextStyle,
};

/**
 * Input Field Styles
 */
export const inputStyles = {
  container: {
    marginBottom: SPACING.md,
  } as ViewStyle,
  
  label: {
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.medium,
    color: BRAND_COLORS.textPrimary,
    marginBottom: SPACING.xs,
  } as TextStyle,
  
  input: {
    backgroundColor: BRAND_COLORS.background,
    borderWidth: 1,
    borderColor: BRAND_COLORS.border,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    fontSize: FONT_SIZES.md,
    color: BRAND_COLORS.textPrimary,
  } as TextStyle,
  
  inputFocused: {
    borderColor: BRAND_COLORS.secondary,
    borderWidth: 2,
  } as ViewStyle,
  
  inputError: {
    borderColor: BRAND_COLORS.error,
  } as ViewStyle,
  
  errorText: {
    fontSize: FONT_SIZES.sm,
    color: BRAND_COLORS.error,
    marginTop: SPACING.xs,
  } as TextStyle,
  
  helperText: {
    fontSize: FONT_SIZES.sm,
    color: BRAND_COLORS.textSecondary,
    marginTop: SPACING.xs,
  } as TextStyle,
};

/**
 * Text Styles
 */
export const textStyles = {
  h1: {
    fontSize: FONT_SIZES['4xl'],
    fontWeight: FONT_WEIGHTS.bold,
    color: BRAND_COLORS.textPrimary,
  } as TextStyle,
  
  h2: {
    fontSize: FONT_SIZES['3xl'],
    fontWeight: FONT_WEIGHTS.bold,
    color: BRAND_COLORS.textPrimary,
  } as TextStyle,
  
  h3: {
    fontSize: FONT_SIZES['2xl'],
    fontWeight: FONT_WEIGHTS.semibold,
    color: BRAND_COLORS.textPrimary,
  } as TextStyle,
  
  body: {
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.regular,
    color: BRAND_COLORS.textPrimary,
  } as TextStyle,
  
  bodySecondary: {
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.regular,
    color: BRAND_COLORS.textSecondary,
  } as TextStyle,
  
  caption: {
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.regular,
    color: BRAND_COLORS.textSecondary,
  } as TextStyle,
  
  small: {
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.regular,
    color: BRAND_COLORS.textTertiary,
  } as TextStyle,
};

/**
 * Badge Styles
 */
export const badgeStyles = {
  container: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
  
  text: {
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.semibold,
  } as TextStyle,
  
  primary: {
    backgroundColor: BRAND_COLORS.primary,
  } as ViewStyle,
  
  success: {
    backgroundColor: BRAND_COLORS.success,
  } as ViewStyle,
  
  warning: {
    backgroundColor: BRAND_COLORS.warning,
  } as ViewStyle,
  
  error: {
    backgroundColor: BRAND_COLORS.error,
  } as ViewStyle,
  
  accent: {
    backgroundColor: BRAND_COLORS.accent,
  } as ViewStyle,
};

/**
 * Navigation Styles
 */
export const navigationStyles = {
  header: {
    backgroundColor: BRAND_COLORS.primary,
    borderBottomWidth: 0,
    elevation: 0,
    shadowOpacity: 0,
  } as ViewStyle,
  
  headerTitle: {
    color: BRAND_COLORS.textInverse,
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
  } as TextStyle,
  
  tabBar: {
    backgroundColor: BRAND_COLORS.background,
    borderTopWidth: 1,
    borderTopColor: BRAND_COLORS.border,
    paddingBottom: SPACING.sm,
  } as ViewStyle,
  
  tabBarActive: {
    color: BRAND_COLORS.primary,
  } as TextStyle,
  
  tabBarInactive: {
    color: BRAND_COLORS.textTertiary,
  } as TextStyle,
};

/**
 * Status Indicator Styles
 */
export const statusStyles = {
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: SPACING.xs,
  } as ViewStyle,
  
  success: {
    backgroundColor: BRAND_COLORS.success,
  } as ViewStyle,
  
  warning: {
    backgroundColor: BRAND_COLORS.warning,
  } as ViewStyle,
  
  error: {
    backgroundColor: BRAND_COLORS.error,
  } as ViewStyle,
  
  info: {
    backgroundColor: BRAND_COLORS.info,
  } as ViewStyle,
};

/**
 * Layout Utilities
 */
export const layoutStyles = {
  flex: {
    flex: 1,
  } as ViewStyle,
  
  row: {
    flexDirection: 'row',
  } as ViewStyle,
  
  column: {
    flexDirection: 'column',
  } as ViewStyle,
  
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
  
  between: {
    justifyContent: 'space-between',
  } as ViewStyle,
  
  around: {
    justifyContent: 'space-around',
  } as ViewStyle,
  
  start: {
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  } as ViewStyle,
  
  end: {
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  } as ViewStyle,
};
