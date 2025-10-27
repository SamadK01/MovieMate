import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  type ViewStyle,
  type TextStyle,
} from 'react-native';
import { Colors, Typography, Spacing } from '../theme';

type Styles = {
  container: ViewStyle;
  content: ViewStyle;
  title: TextStyle;
  subtitle: TextStyle;
  description: TextStyle;
};

const DashboardScreen = (): JSX.Element => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Dashboard</Text>
        <Text style={styles.subtitle}>Coming Soon</Text>
        <Text style={styles.description}>
          This screen will contain your personalized dashboard with recommendations and quick access to your favorite content.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create<Styles>({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  title: {
    fontSize: Typography.fontSize['3xl'] as number,
    fontWeight: Typography.fontWeight.bold as TextStyle['fontWeight'],
    color: Colors.text,
    marginBottom: Spacing.md,
    fontFamily: Typography.fontFamily.bold as string,
  },
  subtitle: {
    fontSize: Typography.fontSize.lg as number,
    fontWeight: Typography.fontWeight.medium as TextStyle['fontWeight'],
    color: Colors.textSecondary,
    marginBottom: Spacing.lg,
    fontFamily: Typography.fontFamily.medium as string,
  },
  description: {
    fontSize: Typography.fontSize.base as number,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight:
      (Typography.lineHeight.relaxed as number) *
      (Typography.fontSize.base as number),
    fontFamily: Typography.fontFamily.regular as string,
  },
});

export default DashboardScreen;
