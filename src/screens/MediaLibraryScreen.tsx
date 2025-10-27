import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import { tmdbApi } from '../api/tmdb';
import { Movie } from '../types';
import SearchBar from '../components/SearchBar';
import CategoryCard from '../components/CategoryCard';
import MovieCard from '../components/MovieCard';
import { Colors, Typography, Spacing } from '../theme';

type MediaLibraryScreenNavigationProp = StackNavigationProp<RootStackParamList, 'MovieDetail'>;

const categories = [
  { id: 1, title: 'Comedies', imageUrl: 'https://picsum.photos/400/300?random=1' },
  { id: 2, title: 'Crime', imageUrl: 'https://picsum.photos/400/300?random=2' },
  { id: 3, title: 'Family', imageUrl: 'https://picsum.photos/400/300?random=3' },
  { id: 4, title: 'Dramas', imageUrl: 'https://picsum.photos/400/300?random=4' },
  { id: 5, title: 'Action', imageUrl: 'https://picsum.photos/400/300?random=5' },
  { id: 6, title: 'Thriller', imageUrl: 'https://picsum.photos/400/300?random=6' },
  { id: 7, title: 'Horror', imageUrl: 'https://picsum.photos/400/300?random=7' },
  { id: 8, title: 'Romance', imageUrl: 'https://picsum.photos/400/300?random=8' },
];

const MediaLibraryScreen: React.FC = () => {
  const navigation = useNavigation<MediaLibraryScreenNavigationProp>();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    // Preload all category images when screen mounts
    const imagesToPreload = categories
      .filter(category => category.imageUrl)
      .map(category => ({ uri: category.imageUrl! }));

    if (imagesToPreload.length > 0) {
      import('react-native-fast-image').then(({ default: FastImage }) => {
        FastImage.preload(imagesToPreload);
      });
    }
  }, []);

  const handleSearch = async (query: string) => {
    if (!query.trim()) {
      setMovies([]);
      setHasSearched(false);
      return;
    }

    try {
      setLoading(true);
      setHasSearched(true);
      
      const response = await tmdbApi.searchMovies({ query });
      setMovies(response.results);
    } catch (error) {
      console.error('Error searching movies:', error);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const handleMoviePress = (movieId: number) => {
    navigation.navigate('MovieDetail', { movieId });
  };

  const handleCategoryPress = (category: string) => {
    // Navigate to category screen or filter movies
    console.log('Category pressed:', category);
  };

  const renderCategory = ({ item }: { item: typeof categories[0] }) => (
    <CategoryCard
      title={item.title}
      imageUrl={item.imageUrl}
      onPress={() => handleCategoryPress(item.title)}
    />
  );

  const renderMovie = ({ item }: { item: Movie }) => (
    <MovieCard movie={item} onPress={handleMoviePress} />
  );

  const renderEmptyState = () => {
    if (loading) {
      return (
        <View style={styles.emptyContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.emptyText}>Searching movies...</Text>
        </View>
      );
    }

    if (hasSearched && movies.length === 0) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No movies found</Text>
          <Text style={styles.emptySubtext}>Try a different search term</Text>
        </View>
      );
    }

    return null;
  };

  return (
    <View style={styles.container}>
      <SearchBar onSearch={handleSearch} />
      
      {hasSearched ? (
        <FlatList
          data={movies}
          renderItem={renderMovie}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={styles.movieRow}
          contentContainerStyle={styles.movieList}
          ListEmptyComponent={renderEmptyState}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <FlatList
          data={categories}
          renderItem={renderCategory}
          keyExtractor={(item) => item.id.toString()}
          numColumns={2}
          columnWrapperStyle={styles.categoryRow}
          contentContainerStyle={styles.categoryList}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  categoryList: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  categoryRow: {
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xs,
  },
  movieList: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    flexGrow: 1,
  },
  movieRow: {
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xs,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing['4xl'],
  },
  emptyText: {
    fontSize: Typography.fontSize.lg,
    fontWeight: '600' as const,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  emptySubtext: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textTertiary,
    textAlign: 'center',
  },
});

export default MediaLibraryScreen;
