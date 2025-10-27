import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import LinearGradient from 'react-native-linear-gradient';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../theme';

export interface CategoryCardProps {
  title: string;
  imageUrl?: string;
  onPress: () => void;
}

const { width } = Dimensions.get('window');
const cardWidth = (width - (Spacing.lg * 2) - Spacing.md) / 2;

const CategoryCard: React.FC<CategoryCardProps> = ({ title, imageUrl, onPress }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    // Preload images when component mounts
    if (imageUrl) {
      FastImage.preload([{ uri: imageUrl }]);
    }
  }, [imageUrl]);

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.imageContainer}>
        {imageUrl ? (
          <>
            <FastImage
              source={{ uri: imageUrl }}
              style={styles.image}
              resizeMode={FastImage.resizeMode.cover}
              onLoadStart={() => setImageLoaded(false)}
              onLoadEnd={() => setImageLoaded(true)}
              onError={() => setImageLoaded(true)} // Show placeholder on error
            />
            {!imageLoaded && (
              <View style={[styles.image, styles.placeholderImage]}>
                <Text style={styles.placeholderText}>{title}</Text>
              </View>
            )}
          </>
        ) : (
          <View style={styles.placeholderImage} />
        )}
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.8)']}
          style={styles.gradient}
        />
        <Text style={styles.title}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: cardWidth,
    height: 120,
    marginBottom: Spacing.md,
    ...Shadows.md,
  },
  imageContainer: {
    flex: 1,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholderImage: {
    width: '100%',
    height: '100%',
    backgroundColor: Colors.backgroundSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: Typography.fontSize.base,
    color: Colors.textSecondary,
    fontWeight: '600',
    textAlign: 'center',
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
  },
  title: {
    position: 'absolute',
    bottom: Spacing.md,
    left: Spacing.md,
    right: Spacing.md,
    fontSize: Typography.fontSize.base,
    fontWeight: '600',
    color: Colors.text,
    textAlign: 'center',
  },
});

export default CategoryCard;
