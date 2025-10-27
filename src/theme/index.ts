// Centralized theme configuration for MovieMate app
// Matches Figma design specifications

export const Colors = {
  // Primary colors (Figma exact)
  primary: '#E50914',
  primaryDark: '#B81D13',
  primaryLight: '#F56B2A',
  
  // Background colors (Figma exact)
  background: '#0D0D0D',
  backgroundSecondary: '#1C1C1E',
  backgroundTertiary: '#2A2A2A',
  
  // Text colors (Figma exact)
  text: '#FFFFFF',
  textSecondary: '#A0A0A0',
  textTertiary: '#666666',
  textInverse: '#000000',
  
  // Card colors (Figma exact)
  card: '#1C1C1E',
  cardBorder: '#2A2A2A',
  
  // Status colors
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',
  info: '#2196F3',
  
  // Seat colors
  seatAvailable: '#2A2A2A',
  seatSelected: '#E50914',
  seatVip: '#FFD700',
  seatUnavailable: '#666666',
  
  // Overlay colors
  overlay: 'rgba(0, 0, 0, 0.7)',
  overlayLight: 'rgba(0, 0, 0, 0.3)',
  
  // Gradient colors (Figma exact)
  gradientStart: '#E50914',
  gradientEnd: '#F56B2A',
  gradientOverlay: 'rgba(0, 0, 0, 0.6)',
  
  // Tab bar colors (Figma exact)
  tabBarBackground: '#1C1C1E',
  tabBarActive: '#E50914',
  tabBarInactive: '#A0A0A0',
};

export const Typography = {
  // Font families (Figma exact)
  fontFamily: {
    regular: 'Poppins-Regular',
    medium: 'Poppins-Medium',
    semiBold: 'Poppins-SemiBold',
    bold: 'Poppins-Bold',
  },
  
  // Font sizes
  fontSize: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 28,
    '4xl': 32,
    '5xl': 36,
  },
  
  // Font weights
  fontWeight: {
    normal: '400',
    medium: '500',
    semiBold: '600',
    bold: '700',
    extraBold: '800',
  },
  
  // Line heights
  lineHeight: {
    tight: 1.2,
    normal: 1.4,
    relaxed: 1.6,
    loose: 1.8,
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
  '6xl': 64,
};

export const BorderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 20,
  full: 9999,
};

export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 16,
  },
};

export const Layout = {
  // Screen dimensions
  screenPadding: Spacing.lg,
  cardPadding: Spacing.md,
  
  // Component dimensions
  buttonHeight: 48,
  inputHeight: 50,
  tabBarHeight: 60,
  headerHeight: 60,
  
  // Grid
  gridColumns: 2,
  gridGap: Spacing.md,
};

// Common styles
export const CommonStyles = {
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  
  card: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    ...Shadows.md,
  },
  
  button: {
    height: Layout.buttonHeight,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.sm,
  },
  
  input: {
    height: Layout.inputHeight,
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.lg,
    color: Colors.text,
    fontSize: Typography.fontSize.base,
  },
  
  text: {
    color: Colors.text,
    fontSize: Typography.fontSize.base,
    lineHeight: Typography.lineHeight.normal * Typography.fontSize.base,
  },
  
  textSecondary: {
    color: Colors.textSecondary,
    fontSize: Typography.fontSize.sm,
    lineHeight: Typography.lineHeight.normal * Typography.fontSize.sm,
  },
  
  textLarge: {
    color: Colors.text,
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    lineHeight: Typography.lineHeight.tight * Typography.fontSize.xl,
  },
  
  textTitle: {
    color: Colors.text,
    fontSize: Typography.fontSize['3xl'],
    fontWeight: Typography.fontWeight.bold,
    lineHeight: Typography.lineHeight.tight * Typography.fontSize['3xl'],
  },
};
