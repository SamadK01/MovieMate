import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../theme';

export interface GradientBackgroundProps {
  children: React.ReactNode;
  variant?: 'primary' | 'overlay' | 'card' | 'custom';
  colors?: string[];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
  style?: ViewStyle;
}

const GradientBackground: React.FC<GradientBackgroundProps> = ({
  children,
  variant = 'primary',
  colors,
  start,
  end,
  style,
}) => {
  const getGradientConfig = () => {
    switch (variant) {
      case 'primary':
        return {
          colors: [Colors.gradientStart, Colors.gradientEnd],
          start: { x: 0, y: 0 },
          end: { x: 1, y: 0 },
        };
      case 'overlay':
        return {
          colors: ['transparent', Colors.gradientOverlay],
          start: { x: 0, y: 0 },
          end: { x: 0, y: 1 },
        };
      case 'card':
        return {
          colors: [Colors.card, Colors.backgroundSecondary],
          start: { x: 0, y: 0 },
          end: { x: 1, y: 1 },
        };
      case 'custom':
        return {
          colors: colors || [Colors.primary, Colors.primaryDark],
          start: start || { x: 0, y: 0 },
          end: end || { x: 1, y: 0 },
        };
      default:
        return {
          colors: [Colors.gradientStart, Colors.gradientEnd],
          start: { x: 0, y: 0 },
          end: { x: 1, y: 0 },
        };
    }
  };

  const config = getGradientConfig();

  return (
    <LinearGradient
      colors={config.colors}
      start={config.start}
      end={config.end}
      style={[styles.container, style]}
    >
      {children}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default GradientBackground;
