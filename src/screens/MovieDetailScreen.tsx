import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

import { RootStackParamList } from '../types';
import { MovieDetails } from '../types';
import { tmdbApi, getBackdropUrl } from '../api/tmdb';
import GenreTag from '../components/GenreTag';
import Header from '../components/Header';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../theme';
import { formatRuntime, formatYear } from '../utils/helpers';

type MovieDetailScreenNavigationProp = StackNavigationProp<RootStackParamList, 'MovieDetail'>;
type MovieDetailScreenRouteProp = RouteProp<RootStackParamList, 'MovieDetail'>;



const MovieDetailScreen: React.FC = () => {
  const navigation = useNavigation<MovieDetailScreenNavigationProp>();
  const route = useRoute<MovieDetailScreenRouteProp>();
  const { movieId } = route.params;

  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMovieDetails();
  }, [loadMovieDetails]);

  const loadMovieDetails = useCallback(async () => {
    try {
      setLoading(true);
      const movieDetails = await tmdbApi.getMovieDetails(movieId);
      setMovie(movieDetails);
    } catch (error) {
      console.error('Error loading movie details:', error);
    } finally {
      setLoading(false);
    }
  }, [movieId]);

  const handleGetTickets = () => {
    const parentNavigation = navigation.getParent();
    if (parentNavigation) parentNavigation.navigate('Tickets', { movieId });
  };

  const handleWatchTrailer = () => {
    navigation.navigate('TrailerPlayer', { movieId });
  };

  const longDate = useMemo(() => {
    if (!movie?.release_date) return '';
    const d = new Date(movie.release_date);
    return d.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }, [movie?.release_date]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>Loading movie details...</Text>
      </View>
    );
  }

  if (!movie) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Movie not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header
        title=""
        showBackButton
        onBackPress={() => navigation.goBack()}
        variant="transparent"
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* HERO */}
        <View style={styles.heroSection}>
          <Image
            source={{ uri: getBackdropUrl(movie.backdrop_path) }}
            style={styles.backdrop}
            resizeMode="cover"
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.4)', 'rgba(0,0,0,0.85)']}
            style={styles.gradient}
          />

          {/* Title + meta */}
          <View style={styles.heroTop}>
            <Text style={styles.heroTitle} numberOfLines={2}>
              {movie.title}
            </Text>
            <Text style={styles.heroSubtitle} numberOfLines={1}>
              In Theaters {longDate || formatYear(movie.release_date)}
            </Text>
          </View>

          {/* Buttons on hero */}
          <View style={styles.heroButtons}>
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={handleGetTickets}
              style={[styles.ctaBtn, styles.primaryBtn]}
            >
              <Text style={styles.primaryBtnText}>Get Tickets</Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.9}
              onPress={handleWatchTrailer}
              style={[styles.ctaBtn, styles.outlineBtn]}
            >
              <Icon name="play" size={18} color={Colors.text} style={{ marginRight: 8 }} />
              <Text style={styles.outlineBtnText}>Watch Trailer</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* CONTENT CARD */}
        <View style={styles.contentCard}>
          {/* Genres */}
          <Text style={styles.sectionTitle}>Genres</Text>
          <View style={styles.genresContainer}>
            {movie.genres.map(g => (
              <GenreTag key={g.id} genre={g} />
            ))}
          </View>

          {/* Meta row under content (rating • runtime • year) */}
          <View style={styles.metaRow}>
            <View style={styles.metaPill}>
              <Icon name="star" size={14} color={Colors.primary} />
              <Text style={styles.metaPillText}>{movie.vote_average.toFixed(1)}</Text>
            </View>
            <View style={styles.dot} />
            <Text style={styles.metaText}>{formatRuntime(movie.runtime)}</Text>
            <View style={styles.dot} />
            <Text style={styles.metaText}>{formatYear(movie.release_date)}</Text>
          </View>

          {/* Overview */}
          <Text style={[styles.sectionTitle, { marginTop: Spacing.lg }]}>Overview</Text>
          <Text style={styles.overview}>{movie.overview}</Text>

          {/* Optional Tagline */}
          {!!movie.tagline && (
            <Text style={styles.tagline}>"{movie.tagline}"</Text>
          )}

          {/* Details */}
          <View style={[styles.detailsContainer, Shadows.sm]}>
            <View style={styles.detailsRow}>
              <Text style={styles.detailLabel}>Status</Text>
              <Text style={styles.detailValue}>{movie.status}</Text>
            </View>
            <View style={styles.detailsRow}>
              <Text style={styles.detailLabel}>Language</Text>
              <Text style={styles.detailValue}>
                {movie.spoken_languages[0]?.english_name || 'N/A'}
              </Text>
            </View>
            <View style={styles.detailsRow}>
              <Text style={styles.detailLabel}>Budget</Text>
              <Text style={styles.detailValue}>
                ${movie.budget.toLocaleString()}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const HERO_HEIGHT = 480;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },

  // Loading / Error
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  loadingText: {
    marginTop: Spacing.lg,
    fontSize: Typography.fontSize.base,
    color: Colors.textSecondary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  errorText: {
    fontSize: Typography.fontSize.base,
    color: Colors.textSecondary,
  },

  // Hero
  heroSection: {
    height: HERO_HEIGHT,
    position: 'relative',
  },
  backdrop: {
    width: '100%',
    height: '100%',
  },
  gradient: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  heroTop: {
    position: 'absolute',
    left: Spacing.lg,
    right: Spacing.lg,
    bottom: 140,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: Typography.fontSize['2xl'],
    fontWeight: Typography.fontWeight.bold,
    color: Colors.text,
    lineHeight: Typography.lineHeight.tight * Typography.fontSize['2xl'],
    marginBottom: Spacing.xs,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: Typography.fontSize.sm,
    color: Colors.text,
    opacity: 0.9,
  },
  heroButtons: {
    position: 'absolute',
    left: Spacing.lg,
    right: Spacing.lg,
    bottom: 32,
  },
  ctaBtn: {
    height: 38,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  primaryBtn: {
    backgroundColor: Colors.primary, // screenshot shows solid primary
    ...Shadows.md,
  },
  primaryBtnText: {
    color: Colors.text,
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.semiBold,
  },
  outlineBtn: {
    borderWidth: 1,
    borderColor: Colors.text,
    backgroundColor: 'transparent',
  },
  outlineBtnText: {
    color: Colors.text,
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.semiBold,
  },

  // Content card
  contentCard: {
    marginTop: -BorderRadius['2xl'], // pull up for rounded card feel
    backgroundColor: Colors.background,
    borderTopLeftRadius: BorderRadius['2xl'],
    borderTopRightRadius: BorderRadius['2xl'],
    padding: Spacing.lg,
    minHeight: 400,
  },

  // Genres
  genresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
    marginBottom: Spacing.md,
  },

  // Meta row
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  metaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.backgroundSecondary,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 6,
    borderRadius: BorderRadius.round,
  },
  metaPillText: {
    marginLeft: 6,
    color: Colors.text,
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.semiBold,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.textSecondary,
    marginHorizontal: Spacing.md,
  },
  metaText: {
    color: Colors.text,
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
  },

  // Sections
  sectionTitle: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  overview: {
    fontSize: Typography.fontSize.base,
    lineHeight: Typography.lineHeight.relaxed * Typography.fontSize.base,
    color: Colors.textSecondary,
  },
  tagline: {
    textAlign: 'center',
    marginTop: Spacing.xl,
    fontSize: Typography.fontSize.lg,
    color: Colors.textSecondary,
    fontStyle: 'italic',
    fontWeight: Typography.fontWeight.medium,
  },

  detailsContainer: {
    marginTop: Spacing['2xl'],
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.xs,
  },
  detailLabel: {
    color: Colors.text,
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.semiBold,
    width: 110,
  },
  detailValue: {
    color: Colors.textSecondary,
    fontSize: Typography.fontSize.base,
    flex: 1,
    textAlign: 'right',
  },
});

export default MovieDetailScreen;
