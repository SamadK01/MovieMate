import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Colors, Typography, Spacing, Layout } from '../theme';

export interface HeaderProps {
  title: string;
  subtitle?: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
  rightComponent?: React.ReactNode;
  variant?: 'default' | 'transparent' | 'gradient';
}

const Header: React.FC<HeaderProps> = ({
  title,
  subtitle,
  showBackButton = false,
  onBackPress,
  rightComponent,
  variant = 'default',
}) => {
  const getHeaderStyle = () => {
    const baseStyle = [styles.header];
    
    if (variant === 'transparent') {
      baseStyle.push(styles.transparent);
    } else if (variant === 'gradient') {
      baseStyle.push(styles.gradient);
    }
    
    return baseStyle;
  };

  return (
    <>
      <StatusBar
        barStyle="light-content"
        backgroundColor={variant === 'transparent' ? 'transparent' : Colors.background}
        translucent={variant === 'transparent'}
      />
      <View style={getHeaderStyle()}>
        <View style={styles.content}>
          {showBackButton && (
            <TouchableOpacity
              style={styles.backButton}
              onPress={onBackPress}
              activeOpacity={0.7}
            >
              <Icon name="arrow-back" size={24} color={Colors.text} />
            </TouchableOpacity>
          )}
          
          <View style={styles.titleContainer}>
            <Text style={styles.title}>{title}</Text>
            {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
          </View>
          
          {rightComponent && (
            <View style={styles.rightComponent}>
              {rightComponent}
            </View>
          )}
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: Colors.background,
    paddingTop: Platform.OS === 'ios' ? 44 : StatusBar.currentHeight || 0,
    paddingBottom: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.cardBorder,
  },
  
  transparent: {
    backgroundColor: 'transparent',
    borderBottomWidth: 0,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
  },
  
  gradient: {
    backgroundColor: Colors.primary,
  },
  
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: Layout.headerHeight - (Platform.OS === 'ios' ? 44 : StatusBar.currentHeight || 0) - Spacing.md,
  },
  
  backButton: {
    marginRight: Spacing.md,
    padding: Spacing.sm,
  },
  
  titleContainer: {
    flex: 1,
  },
  
  title: {
    fontSize: Typography.fontSize.xl,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.text,
    lineHeight: Typography.lineHeight.tight * Typography.fontSize.xl,
  },
  
  subtitle: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  
  rightComponent: {
    marginLeft: Spacing.md,
  },
});

export default Header;
