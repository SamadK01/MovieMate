import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { GenreTagProps } from '../types';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../theme';

const GenreTag: React.FC<GenreTagProps> = ({ genre }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{genre.name}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    marginRight: Spacing.sm,
    marginBottom: Spacing.sm,
    ...Shadows.sm,
  },
  text: {
    color: Colors.text,
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.semiBold,
  },
});

export default GenreTag;
