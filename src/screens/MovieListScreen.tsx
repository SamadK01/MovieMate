import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { HomeStackParamList } from '../types';
import { tmdbApi } from '../api/tmdb';
import { Movie } from '../types';
import MovieCard from '../components/MovieCard';
import Header from '../components/Header';
import { Colors, Typography, Spacing } from '../theme';

type MovieListScreenNavigationProp = StackNavigationProp<HomeStackParamList, 'MovieList'>;

const MovieListScreen: React.FC = () => {
  const navigation = useNavigation<MovieListScreenNavigationProp>();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async (pageNum: number = 1, isRefresh: boolean = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      console.log('Loading movies for page:', pageNum);
      const response = await tmdbApi.getUpcomingMovies(pageNum);
      console.log('Movies response:', response);

      if (isRefresh || pageNum === 1) {
        setMovies(response.results);
      } else {
        setMovies(prev => [...prev, ...response.results]);
      }

      setPage(pageNum);
      setHasMore(pageNum < response.total_pages);
    } catch (error) {
      console.error('Error loading movies:', error);
      // Add fallback data for testing
      if (pageNum === 1) {
        setMovies([
          {
            id: 1,
            title: 'Test Movie',
            poster_path: '/test.jpg',
            release_date: '2024-01-01',
            vote_average: 7.5,
            overview: 'Test movie description',
            adult: false,
            backdrop_path: null,
            genre_ids: [28],
            original_language: 'en',
            original_title: 'Test Movie',
            popularity: 100,
            video: false,
            vote_count: 100,
          }
        ]);
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleRefresh = () => {
    loadMovies(1, true);
  };

  const handleLoadMore = () => {
    if (!loading && hasMore) {
      loadMovies(page + 1);
    }
  };

  const handleMoviePress = (movieId: number) => {
    navigation.navigate('MovieDetail', { movieId });
  };

  const renderMovie = ({ item }: { item: Movie }) => (
    <MovieCard movie={item} onPress={handleMoviePress} />
  );

  const renderFooter = () => {
    if (!loading || page === 1) return null;
    
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color="#E50914" />
      </View>
    );
  };

  if (loading && page === 1) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#E50914" />
        <Text style={styles.loadingText}>Loading movies...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header
        title="Upcoming Movies"
        subtitle="Discover your next favorite film"
        variant="gradient"
      />
      
      <FlatList
        data={movies}
        renderItem={renderMovie}
        keyExtractor={(item) => item.id.toString()}
        numColumns={3}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={Colors.text}
            colors={[Colors.primary]}
          />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  list: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
  },
  row: {
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xs,
  },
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
    fontWeight: '500' as const,
  },
  footerLoader: {
    paddingVertical: Spacing.xl,
    alignItems: 'center',
  },
});

export default MovieListScreen;
