import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { tmdbApi } from '../api/tmdb';
import { MovieDetails } from '../types';
import Seat from '../components/Seat';
import GradientButton from '../components/GradientButton';
import { generateSeatMap } from '../utils/helpers';
import { Colors, Typography, Spacing, BorderRadius } from '../theme';
import Header from '../components/Header';

interface SeatSelectionScreenProps {
  movieId: number;
}



const SeatSelectionScreen: React.FC<SeatSelectionScreenProps> = ({ movieId }) => {
  const navigation = useNavigation();
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [seatMap, setSeatMap] = useState<any>({
    rows: [],
    totalPrice: 0,
    selectedSeats: [],
  });
  const [_loading, setLoading] = useState(true);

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
    const seatRows = generateSeatMap(7, 10);
    
    setSeatMap({
      rows: seatRows,
      totalPrice: 0,
      selectedSeats: [],
    });
  };

  const handleSeatSelect = (seat: any) => {
    setSeatMap((prevSeatMap: any) => {
      const updatedRows = prevSeatMap.rows.map((row: any[]) =>
        row.map((s: any) => {
          if (s.id === seat.id) {
            return { ...s, isSelected: !s.isSelected };
          }
          return s;
        })
      );
      
      const selectedSeats = updatedRows
        .flat()
        .filter((s: any) => s.isSelected);
      
      const totalPrice = selectedSeats.reduce((sum: number, s: any) => sum + s.price, 0);
      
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
            Alert.alert('Success', 'Booking completed! (Demo)');
            navigation.goBack();
          }
        },
      ]
    );
  };

  const renderSeat = (seat: any) => {
    let seatType: 'available' | 'selected' | 'booked' | 'vip' = 'available';
    
    if (seat.isSelected) {
      seatType = 'selected';
    } else if (seat.type === 'vip') {
      seatType = 'vip';
    } else if (seat.type === 'unavailable') {
      seatType = 'booked';
    }

    return (
      <Seat
        key={seat.id}
        id={seat.id}
        number={seat.number}
        type={seatType}
        onPress={() => handleSeatSelect(seat)}
      />
    );
  };

  const renderRow = (rowSeats: any[], rowIndex: number) => (
    <View key={`row-${rowIndex}`} style={styles.row}>
      <Text style={styles.rowLabel}>{rowSeats[0].row}</Text>
      <View style={styles.seatsContainer}>
        {rowSeats.map(renderSeat)}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Header
        title={movie?.title || 'Select Seats'}
        subtitle={movie ? `March 5, 2021 | 12:30 Hall 1` : ''}
        showBackButton
        onBackPress={() => navigation.goBack()}
        variant="gradient"
      />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.screenContainer}>
          <View style={styles.screen} />
          <Text style={styles.screenText}>SCREEN</Text>
        </View>
        
        <View style={styles.seatMap}>
          {seatMap.rows.map((row: any, index: number) => renderRow(row, index))}
        </View>
      </ScrollView>

      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendSeat, styles.availableSeat]} />
          <Text style={styles.legendText}>Available</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendSeat, styles.vipSeat]} />
          <Text style={styles.legendText}>VIP</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendSeat, styles.selectedSeat]} />
          <Text style={styles.legendText}>Selected</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendSeat, styles.bookedSeat]} />
          <Text style={styles.legendText}>Booked</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.priceContainer}>
          <Text style={styles.priceLabel}>Total Price:</Text>
          <Text style={styles.priceValue}>${seatMap.totalPrice.toFixed(2)}</Text>
        </View>
        <GradientButton
          title={`Proceed to Pay (${seatMap.selectedSeats.length} seats)`}
          onPress={handleProceedToPay}
          disabled={seatMap.selectedSeats.length === 0}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  screenContainer: {
    alignItems: 'center',
    marginVertical: Spacing.xl,
  },
  screen: {
    width: '80%',
    height: 6,
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.sm,
  },
  screenText: {
    marginTop: Spacing.sm,
    fontSize: Typography.fontSize.sm,
    fontWeight: '700',
    color: Colors.text,
    letterSpacing: 1,
    fontFamily: Typography.fontFamily.bold,
  },
  seatMap: {
    paddingHorizontal: Spacing.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  rowLabel: {
    width: 40,
    fontSize: Typography.fontSize.sm,
    fontWeight: '600',
    color: Colors.text,
    textAlign: 'center',
    fontFamily: Typography.fontFamily.semiBold,
  },
  seatsContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: Spacing.sm,
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    backgroundColor: Colors.backgroundSecondary,
    borderTopWidth: 1,
    borderTopColor: Colors.cardBorder,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendSeat: {
    width: 16,
    height: 16,
    borderRadius: BorderRadius.sm,
    marginRight: Spacing.sm,
  },
  availableSeat: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: Colors.cardBorder,
  },
  vipSeat: {
    backgroundColor: Colors.seatVip,
    borderWidth: 2,
    borderColor: Colors.seatVip,
  },
  selectedSeat: {
    backgroundColor: Colors.primary,
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  bookedSeat: {
    backgroundColor: Colors.seatUnavailable,
    borderWidth: 2,
    borderColor: Colors.seatUnavailable,
  },
  legendText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    fontWeight: '500',
    fontFamily: Typography.fontFamily.medium,
  },
  footer: {
    padding: Spacing.lg,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.cardBorder,
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  priceLabel: {
    fontSize: Typography.fontSize.base,
    fontWeight: '600',
    color: Colors.text,
    fontFamily: Typography.fontFamily.semiBold,
  },
  priceValue: {
    fontSize: Typography.fontSize.lg,
    fontWeight: '700',
    color: Colors.primary,
    fontFamily: Typography.fontFamily.bold,
  },
});

export default SeatSelectionScreen;
