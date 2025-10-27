import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList, Seat, SeatMap } from '../types';
import { tmdbApi } from '../api/tmdb';
import { MovieDetails } from '../types';
import SeatMapComponent from '../components/SeatMap';
import Header from '../components/Header';
import { generateSeatMap } from '../utils/helpers';
import { Colors, Typography, Spacing } from '../theme';

type SeatMappingScreenNavigationProp = StackNavigationProp<RootStackParamList, 'SeatMapping'>;
type SeatMappingScreenRouteProp = RouteProp<RootStackParamList, 'SeatMapping'>;

const SeatMappingScreen: React.FC = () => {
  const navigation = useNavigation<SeatMappingScreenNavigationProp>();
  const route = useRoute<SeatMappingScreenRouteProp>();
  const { movieId } = route.params;

  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [seatMap, setSeatMap] = useState<SeatMap>({
    rows: [],
    totalPrice: 0,
    selectedSeats: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMovieDetails();
    initializeSeatMap();
  }, [loadMovieDetails]);

  const loadMovieDetails = useCallback(async () => {
    try {
      const movieDetails = await tmdbApi.getMovieDetails(movieId);
      setMovie(movieDetails);
    } catch (error) {
      console.error('Error loading movie details:', error);
    } finally {
      setLoading(false);
    }
  }, [movieId]);

  const initializeSeatMap = () => {
    const seatRows = generateSeatMap(10, 12);
    
    setSeatMap({
      rows: seatRows,
      totalPrice: 0,
      selectedSeats: [],
    });
  };

  const handleSeatSelect = (seat: Seat) => {
    setSeatMap(prevSeatMap => {
      const updatedRows = prevSeatMap.rows.map(row =>
        row.map(s => {
          if (s.id === seat.id) {
            return { ...s, isSelected: !s.isSelected };
          }
          return s;
        })
      );
      
      const selectedSeats = updatedRows
        .flat()
        .filter(s => s.isSelected);
      
      const totalPrice = selectedSeats.reduce((sum, s) => sum + s.price, 0);
      
      return {
        rows: updatedRows,
        totalPrice,
        selectedSeats,
      };
    });
  };

  const handleProceedToPay = () => {
    if (seatMap.selectedSeats.length === 0) {
      Alert.alert('No Seats Selected', 'Please select at least one seat to continue.');
      return;
    }
    
    Alert.alert(
      'Proceed to Payment',
      `You have selected ${seatMap.selectedSeats.length} seat(s) for a total of $${seatMap.totalPrice.toFixed(2)}. This is a demo - no actual payment will be processed.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Continue', 
          onPress: () => {
            // In a real app, this would navigate to payment screen
            Alert.alert('Success', 'Booking completed! (Demo)');
          }
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#E50914" />
        <Text style={styles.loadingText}>Loading seat map...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header
        title="Select Seats"
        subtitle={movie ? `${movie.title} • ${new Date(movie.release_date).getFullYear()}` : ''}
        showBackButton
        onBackPress={() => navigation.goBack()}
        variant="gradient"
      />
      
      <SeatMapComponent
        seats={seatMap}
        onSeatSelect={handleSeatSelect}
        onProceedToPay={handleProceedToPay}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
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
  },
});

export default SeatMappingScreen;
