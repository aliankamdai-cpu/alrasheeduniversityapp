import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BRAND_COLORS } from '../constants/colors';
import { SPACING, FONT_SIZES, FONT_WEIGHTS, BORDER_RADIUS } from '../constants/theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'accent' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  fullWidth?: boolean;
  style?: any;
  testID?: string;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  fullWidth = false,
  style,
  testID,
}) => {
  const getButtonStyle = () => {
    const baseStyle = [styles.button];
    
    // Variant styles
    switch (variant) {
      case 'primary':
        baseStyle.push(styles.primary);
        break;
      case 'secondary':
        baseStyle.push(styles.secondary);
        break;
      case 'outline':
        baseStyle.push(styles.outline);
        break;
      case 'accent':
        baseStyle.push(styles.accent);
        break;
      case 'ghost':
        baseStyle.push(styles.ghost);
        break;
    }
    
    // Size styles
    switch (size) {
      case 'sm':
        baseStyle.push(styles.sm);
        break;
      case 'lg':
        baseStyle.push(styles.lg);
        break;
    }
    
    // Disabled state
    if (disabled || loading) {
      baseStyle.push(styles.disabled);
    }
    
    // Full width
    if (fullWidth) {
      baseStyle.push(styles.fullWidth);
    }
    
    return baseStyle;
  };

  const getTextStyle = () => {
    const baseTextStyle = [styles.buttonText];
    
    // Variant text styles
    switch (variant) {
      case 'primary':
      case 'secondary':
      case 'accent':
        baseTextStyle.push(styles.buttonTextLight);
        break;
      case 'outline':
        baseTextStyle.push([styles.buttonText, { color: BRAND_COLORS.primary }]);
        break;
      case 'ghost':
        baseTextStyle.push([styles.buttonText, { color: BRAND_COLORS.secondary }]);
        break;
    }
    
    // Size text styles
    switch (size) {
      case 'sm':
        baseTextStyle.push(styles.smText);
        break;
      case 'lg':
        baseTextStyle.push(styles.lgText);
        break;
    }
    
    // Disabled state
    if (disabled || loading) {
      baseTextStyle.push(styles.disabledText);
    }
    
    return baseTextStyle;
  };

  return (
    <View
      style={[getButtonStyle(), style]}
      onTouchEnd={disabled || loading ? undefined : onPress}
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading }}
    >
      {loading ? (
        <Text style={getTextStyle}>Loading...</Text>
      ) : (
        <>
          {icon && <View style={styles.iconContainer}>{icon}</View>}
          <Text style={getTextStyle}>{title}</Text>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BORDER_RADIUS.md,
  },
  primary: {
    backgroundColor: BRAND_COLORS.primary,
  },
  secondary: {
    backgroundColor: BRAND_COLORS.secondary,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: BRAND_COLORS.primary,
  },
  accent: {
    backgroundColor: BRAND_COLORS.accent,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  sm: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
  },
  md: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
  },
  lg: {
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xl,
  },
  disabled: {
    backgroundColor: BRAND_COLORS.surfaceVariant,
  },
  fullWidth: {
    width: '100%',
  },
  buttonText: {
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.semibold,
  },
  buttonTextLight: {
    color: BRAND_COLORS.textInverse,
  },
  smText: {
    fontSize: FONT_SIZES.sm,
  },
  lgText: {
    fontSize: FONT_SIZES.lg,
  },
  disabledText: {
    color: BRAND_COLORS.textTertiary,
  },
  iconContainer: {
    marginRight: SPACING.sm,
  },
});

export default Button;
