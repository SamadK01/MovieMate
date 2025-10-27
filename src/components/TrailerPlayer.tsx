import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  ActivityIndicator,
  SafeAreaView,
  Platform,
  StatusBar,
} from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';
import Icon from 'react-native-vector-icons/Ionicons';
import { TrailerPlayerProps } from '../types';
import { tmdbApi } from '../api/tmdb';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../theme';

const TrailerPlayer: React.FC<TrailerPlayerProps> = ({ movieId, onClose }) => {
  const [videoKey, setVideoKey] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTrailer = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const videos = await tmdbApi.getMovieVideos(movieId);

      // Find the first official trailer
      const trailer = videos.results.find(
        video => video.type === 'Trailer' && video.official && video.site === 'YouTube'
      );

      if (trailer) {
        setVideoKey(trailer.key);
      } else {
        setError('No trailer available for this movie');
      }
    } catch (err) {
      console.error('Error fetching trailer:', err);
      setError('Failed to load trailer');
    } finally {
      setLoading(false);
    }
  }, [movieId]);

  useEffect(() => {
    fetchTrailer();
  }, [fetchTrailer]);

  const handleStateChange = (state: string) => {
    // Auto-close when video ends
    if (state === 'ended') {
      onClose();
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeButtonText}>✕</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#E50914" />
          <Text style={styles.loadingText}>Loading trailer...</Text>
        </View>
      </View>
    );
  }

  if (error || !videoKey) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeButtonText}>✕</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error || 'No trailer available'}</Text>
          <TouchableOpacity onPress={onClose} style={styles.retryButton}>
            <Text style={styles.retryButtonText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Icon name="close" size={24} color={Colors.text} />
          </TouchableOpacity>
        </View>

        <YoutubePlayer
          height={300}
          videoId={videoKey}
          play={true}
          onChangeState={handleStateChange}
          webViewStyle={styles.player}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    position: 'absolute',
    top: StatusBar.currentHeight ? StatusBar.currentHeight + 20 : (Platform.OS === 'ios' ? 120 : 80),
    right: Spacing.lg,
    zIndex: 1000,
  },
  closeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.md,
  },
  closeButtonText: {
    color: Colors.text,
    fontSize: Typography.fontSize.lg,
    fontWeight: '700' as const,
  },
  player: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  loadingText: {
    color: Colors.text,
    fontSize: Typography.fontSize.base,
    marginTop: Spacing.lg,
    fontWeight: '500' as const,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing['4xl'],
    backgroundColor: Colors.background,
  },
  errorText: {
    color: Colors.text,
    fontSize: Typography.fontSize.base,
    textAlign: 'center',
    marginBottom: Spacing.xl,
    fontWeight: '500' as const,
  },
  retryButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing['2xl'],
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
    ...Shadows.sm,
  },
  retryButtonText: {
    color: Colors.text,
    fontSize: Typography.fontSize.base,
    fontWeight: '600' as const,
  },
});

export default TrailerPlayer;
