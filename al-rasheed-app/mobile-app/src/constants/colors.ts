/**
 * Al Rasheed University Brand Colors
 * Official university color palette extracted from the logo
 */

export const BRAND_COLORS = {
  // Primary Colors
  primary: '#1E3A8A',        // Dark Navy Blue - headers, primary buttons, navigation bars
  primaryLight: '#2549B8',   // Lighter navy for hover states
  primaryDark: '#152C6E',    // Darker navy for active states
  
  // Secondary Colors
  secondary: '#3B82F6',      // Light Blue - accents, secondary buttons, highlights
  secondaryLight: '#60A5FA', // Lighter blue for hover
  secondaryDark: '#2563EB',  // Darker blue for active
  
  // Accent Colors
  accent: '#FDB4A2',         // Soft Peach/Pink - notifications, badges, CTAs
  accentLight: '#FED7AA',    // Lighter peach for backgrounds
  accentDark: '#FDB4A2',     // Darker peach for borders
  
  // Background Colors
  background: '#FFFFFF',     // White - main background
  surface: '#F1F5F9',        // Light blue-gray - card backgrounds, sections
  surfaceVariant: '#E2E8F0', // Slightly darker surface for elevation
  
  // Text Colors
  textPrimary: '#1E293B',    // Dark blue-gray - primary text
  textSecondary: '#64748B',  // Medium gray - secondary text
  textTertiary: '#94A3B8',   // Light gray - tertiary text, placeholders
  textInverse: '#FFFFFF',    // White text on dark backgrounds
  
  // Status Colors
  success: '#10B981',        // Green - success states, completed tasks
  successLight: '#D1FAE5',   // Light green backgrounds
  warning: '#F59E0B',        // Amber - warnings, pending items
  warningLight: '#FEF3C7',   // Light amber backgrounds
  error: '#EF4444',          // Red - errors, alerts
  errorLight: '#FEE2E2',     // Light red backgrounds
  info: '#3B82F6',           // Blue - informational messages
  infoLight: '#DBEAFE',      // Light blue backgrounds
  
  // Border Colors
  border: '#E2E8F0',         // Default border color
  borderFocus: '#3B82F6',    // Focus state border (secondary color)
  borderError: '#EF4444',    // Error state border
  
  // Shadow Colors
  shadow: 'rgba(30, 41, 59, 0.1)',      // Default shadow
  shadowDark: 'rgba(30, 41, 59, 0.2)',  // Darker shadow for elevation
  
  // Special Purpose
  qrCode: '#1E3A8A',         // QR code color (primary)
  divider: '#E2E8F0',        // Divider lines
  skeleton: '#E2E8F0',       // Skeleton loading backgrounds
  overlay: 'rgba(30, 41, 59, 0.5)', // Modal/overlay backgrounds
  
  // Message Bubbles (Chat)
  chatSent: '#1E3A8A',       // Navy blue - sent messages
  chatReceived: '#DBEAFE',   // Light blue - received messages
  chatSentText: '#FFFFFF',   // White text on sent messages
  chatReceivedText: '#1E293B', // Dark text on received messages
} as const;

/**
 * Dark Mode Color Variations
 */
export const DARK_MODE_COLORS = {
  background: '#0F172A',     // Very dark navy - main background
  surface: '#1E293B',        // Dark blue-gray - card backgrounds
  surfaceVariant: '#334155', // Lighter surface for elevation
  textPrimary: '#F1F5F9',    // Light text - primary
  textSecondary: '#94A3B8',  // Medium light text - secondary
  textTertiary: '#64748B',   // Dimmer text - tertiary
  border: '#334155',         // Darker borders
  surface: '#1E293B',
} as const;

/**
 * Semantic Color Mapping
 * Use these for consistent theming across components
 */
export const SEMANTIC_COLORS = {
  // Brand
  brand: BRAND_COLORS.primary,
  brandLight: BRAND_COLORS.primaryLight,
  brandDark: BRAND_COLORS.primaryDark,
  
  // Interactive
  interactive: BRAND_COLORS.secondary,
  interactiveHover: BRAND_COLORS.secondaryLight,
  interactiveActive: BRAND_COLORS.secondaryDark,
  
  // Notifications
  notification: BRAND_COLORS.accent,
  notificationBadge: BRAND_COLORS.accent,
  
  // Status
  positive: BRAND_COLORS.success,
  caution: BRAND_COLORS.warning,
  negative: BRAND_COLORS.error,
  neutral: BRAND_COLORS.textSecondary,
} as const;

export type BrandColor = keyof typeof BRAND_COLORS;
export type SemanticColor = keyof typeof SEMANTIC_COLORS;
