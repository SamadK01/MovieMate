import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Colors, Typography, Spacing } from '../theme';

export interface TabBarIconProps {
  name: string;
  focused: boolean;
  label: string;
}

const TabBarIcon: React.FC<TabBarIconProps> = ({ name, focused, label }) => {
  return (
    <View style={styles.container}>
      <Icon
        name={name}
        size={24}
        color={focused ? Colors.tabBarActive : Colors.tabBarInactive}
      />
      <Text
        style={[
          styles.label,
          {
            color: focused ? Colors.tabBarActive : Colors.tabBarInactive,
            fontFamily: focused ? Typography.fontFamily.medium : Typography.fontFamily.regular,
          },
        ]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xs,
    flex: 1,
  },
  label: {
    fontSize: Typography.fontSize.xs,
    marginTop: Spacing.xs,
    textAlign: 'center',
    lineHeight: Typography.fontSize.xs * 1.2,
    width: '100%',
  },
});

export default TabBarIcon;
