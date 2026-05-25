import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { BRAND_COLORS } from '../constants/colors';
import { SPACING, FONT_SIZES, FONT_WEIGHTS, BORDER_RADIUS, SHADOWS } from '../constants/theme';

interface CardProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  variant?: 'base' | 'elevated' | 'interactive';
  onPress?: () => void;
  headerAction?: React.ReactNode;
  footer?: React.ReactNode;
  style?: any;
  testID?: string;
}

export const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  children,
  variant = 'base',
  onPress,
  headerAction,
  footer,
  style,
  testID,
}) => {
  const getCardStyle = () => {
    const baseStyle = [styles.card];
    
    switch (variant) {
      case 'elevated':
        baseStyle.push(styles.elevated);
        break;
      case 'interactive':
        baseStyle.push(styles.interactive);
        break;
    }
    
    return baseStyle;
  };

  const cardContent = (
    <View style={[getCardStyle(), style]} testID={testID}>
      {(title || headerAction) && (
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            {title && <Text style={styles.title}>{title}</Text>}
            {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
          </View>
          {headerAction && <View>{headerAction}</View>}
        </View>
      )}
      
      <View style={styles.content}>{children}</View>
      
      {footer && <View style={styles.footer}>{footer}</View>}
    </View>
  );

  if (onPress && variant === 'interactive') {
    return (
      <View onTouchEnd={onPress} accessibilityRole="button">
        {cardContent}
      </View>
    );
  }

  return cardContent;
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: BRAND_COLORS.background,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    ...SHADOWS.sm,
  },
  elevated: {
    ...SHADOWS.md,
  },
  interactive: {
    ...SHADOWS.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    color: BRAND_COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  subtitle: {
    fontSize: FONT_SIZES.md,
    fontWeight: FONT_WEIGHTS.regular,
    color: BRAND_COLORS.textSecondary,
  },
  content: {
    flex: 1,
  },
  footer: {
    marginTop: SPACING.md,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: BRAND_COLORS.divider,
  },
});

export default Card;
