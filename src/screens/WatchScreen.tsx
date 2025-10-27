import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { HomeStackParamList } from '../types';
import { tmdbApi } from '../api/tmdb';
import { Movie } from '../types';
import FeaturedMovieCard from '../components/FeaturedMovieCard';
import { Colors, Typography, Spacing, BorderRadius } from '../theme';

type WatchScreenNavigationProp = StackNavigationProp<HomeStackParamList, 'Watch'>;

const WatchScreen: React.FC = () => {
  const navigation = useNavigation<WatchScreenNavigationProp>();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [originalMovies, setOriginalMovies] = useState<Movie[]>([]);
  const [showSearchInput, setShowSearchInput] = useState(false);

  const loadMovies = useCallback(async (pageNum: number = 1, isRefresh: boolean = false) => {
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
        if (!isSearching) {
          setOriginalMovies(response.results);
        }
      } else {
        setMovies(prev => [...prev, ...response.results]);
        if (!isSearching) {
          setOriginalMovies(prev => [...prev, ...response.results]);
        }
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
            title: 'Free Guy',
            poster_path: '/xmbU4JTUm8rsdtn7Y3Fcm30GpeT.jpg',
            release_date: '2021-08-13',
            vote_average: 7.5,
            overview: 'A bank teller discovers he is actually an NPC inside a brutal, open world video game.',
            adult: false,
            backdrop_path: null,
            genre_ids: [28, 35, 12],
            original_language: 'en',
            original_title: 'Free Guy',
            popularity: 100,
            video: false,
            vote_count: 100,
          },
          {
            id: 2,
            title: 'The King\'s Man',
            poster_path: '/34OGjFEbHq0Fquc9dB2cdD5Jk8j.jpg',
            release_date: '2021-12-22',
            vote_average: 6.8,
            overview: 'As a collection of history\'s worst tyrants and criminal masterminds gather to plot a war to wipe out millions, one man must race against time to stop them.',
            adult: false,
            backdrop_path: null,
            genre_ids: [28, 12, 35],
            original_language: 'en',
            original_title: 'The King\'s Man',
            popularity: 100,
            video: false,
            vote_count: 100,
          },
          {
            id: 3,
            title: 'Jojo Rabbit',
            poster_path: '/7GsM4mtM0ogCt7e9Jh3Hj7t0caR.jpg',
            release_date: '2019-10-18',
            vote_average: 8.0,
            overview: 'A World War II satire that follows a lonely German boy whose world view is turned upside down when he discovers his single mother is hiding a young Jewish girl in their attic.',
            adult: false,
            backdrop_path: null,
            genre_ids: [35, 18, 10751],
            original_language: 'en',
            original_title: 'Jojo Rabbit',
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
  }, [isSearching]);

  useEffect(() => {
    loadMovies();
  }, [loadMovies]);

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

  const handleSearchIconPress = () => {
    setShowSearchInput(!showSearchInput);
    if (showSearchInput) {
      // Clear search when hiding input
      setSearchQuery('');
      setIsSearching(false);
      setMovies(originalMovies);
    }
  };

  const handleSearch = async (query: string) => {
    setSearchQuery(query);

    if (!query.trim()) {
      setIsSearching(false);
      setMovies(originalMovies);
      return;
    }

    try {
      setIsSearching(true);
      setLoading(true);

      const response = await tmdbApi.searchMovies({ query });
      setMovies(response.results);
    } catch (error) {
      console.error('Error searching movies:', error);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const renderMovie = ({ item }: { item: Movie }) => (
    <FeaturedMovieCard movie={item} onPress={handleMoviePress} />
  );

  const renderFooter = () => {
    if (!loading || page === 1) return null;

    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color={Colors.primary} />
      </View>
    );
  };

  if (loading && page === 1) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>Loading featured movies...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          {showSearchInput ? (
            <View style={styles.searchInputContainer}>
              <Icon name="search" size={20} color={Colors.textSecondary} style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder="TV shows, movies and more"
                placeholderTextColor={Colors.textSecondary}
                value={searchQuery}
                onChangeText={handleSearch}
                autoFocus={true}
              />
              <TouchableOpacity onPress={handleSearchIconPress} style={styles.closeButton}>
                <Icon name="close" size={20} color={Colors.textSecondary} />
              </TouchableOpacity>
            </View>
          ) : (
            <>
              <Text style={styles.title}>Watch</Text>
              <TouchableOpacity
                style={styles.searchIconContainer}
                onPress={handleSearchIconPress}
              >
                <Icon name="search" size={24} color={Colors.text} />
              </TouchableOpacity>
            </>
          )}
        </View>

        <FlatList
          data={movies}
          renderItem={renderMovie}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.list}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor={Colors.primary}
              colors={[Colors.primary]}
            />
          }
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={renderFooter}
          showsVerticalScrollIndicator={false}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
    backgroundColor: Colors.background,
  },
  title: {
    fontSize: Typography.fontSize['3xl'],
    fontWeight: '700',
    color: Colors.text,
    fontFamily: Typography.fontFamily.bold,
  },
  searchIconContainer: {
    padding: Spacing.sm,
  },
  list: {
    paddingBottom: Spacing.xl,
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
    fontFamily: Typography.fontFamily.medium,
  },
  footerLoader: {
    paddingVertical: Spacing.xl,
    alignItems: 'center',
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.lg,
    height: 50,
    flex: 1,
  },
  searchIcon: {
    marginRight: Spacing.md,
  },
  searchInput: {
    flex: 1,
    fontSize: Typography.fontSize.base,
    color: Colors.text,
    fontFamily: Typography.fontFamily.regular,
  },
  closeButton: {
    padding: Spacing.sm,
  },
});

export default WatchScreen;
