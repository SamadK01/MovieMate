import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { SeatMapProps, Seat } from '../types';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../theme';

const SeatMap: React.FC<SeatMapProps> = ({ 
  seats, 
  onSeatSelect, 
  onProceedToPay 
}) => {
  const renderSeat = (seat: Seat) => {
    const getSeatStyle = () => {
      const baseStyle = [styles.seat];
      
      if (seat.isSelected) {
        baseStyle.push(styles.selectedSeat);
      } else if (seat.type === 'vip') {
        baseStyle.push(styles.vipSeat);
      } else if (seat.type === 'unavailable') {
        baseStyle.push(styles.unavailableSeat);
      } else {
        baseStyle.push(styles.regularSeat);
      }
      
      return baseStyle;
    };

    const getSeatTextStyle = () => {
      if (seat.isSelected || seat.type === 'unavailable') {
        return styles.seatTextSelected;
      }
      return styles.seatText;
    };

    return (
      <TouchableOpacity
        key={seat.id}
        style={getSeatStyle()}
        onPress={() => seat.type !== 'unavailable' && onSeatSelect(seat)}
        disabled={seat.type === 'unavailable'}
      >
        <Text style={getSeatTextStyle()}>{seat.number}</Text>
      </TouchableOpacity>
    );
  };

  const renderRow = (rowSeats: Seat[], rowIndex: number) => (
    <View key={`row-${rowIndex}`} style={styles.row}>
      <Text style={styles.rowLabel}>{rowSeats[0].row}</Text>
      <View style={styles.seatsContainer}>
        {rowSeats.map(renderSeat)}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.screenContainer}>
          <View style={styles.screen} />
          <Text style={styles.screenText}>SCREEN</Text>
        </View>
        
        <View style={styles.seatMap}>
          {seats.rows.map((row, index) => renderRow(row, index))}
        </View>
      </ScrollView>

      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendSeat, styles.regularSeat]} />
          <Text style={styles.legendText}>Regular</Text>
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
          <View style={[styles.legendSeat, styles.unavailableSeat]} />
          <Text style={styles.legendText}>Unavailable</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <View style={styles.priceContainer}>
          <Text style={styles.priceLabel}>Total Price:</Text>
          <Text style={styles.priceValue}>${seats.totalPrice.toFixed(2)}</Text>
        </View>
        <TouchableOpacity 
          style={[styles.proceedButton, seats.selectedSeats.length === 0 && styles.proceedButtonDisabled]} 
          onPress={onProceedToPay}
          disabled={seats.selectedSeats.length === 0}
          activeOpacity={0.8}
        >
          <Icon name="card" size={20} color={Colors.text} style={styles.proceedIcon} />
          <Text style={styles.proceedButtonText}>
            Book Now ({seats.selectedSeats.length} seats)
          </Text>
        </TouchableOpacity>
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
    ...Shadows.md,
  },
  screenText: {
    marginTop: Spacing.sm,
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.text,
    letterSpacing: 1,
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
    fontWeight: Typography.fontWeight.semiBold,
    color: Colors.text,
    textAlign: 'center',
  },
  seatsContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: Spacing.sm,
  },
  seat: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 2,
    ...Shadows.sm,
  },
  regularSeat: {
    backgroundColor: Colors.seatAvailable,
    borderWidth: 2,
    borderColor: Colors.cardBorder,
  },
  vipSeat: {
    backgroundColor: Colors.seatVip,
    borderWidth: 2,
    borderColor: Colors.seatVip,
  },
  selectedSeat: {
    backgroundColor: Colors.seatSelected,
    borderWidth: 2,
    borderColor: Colors.seatSelected,
  },
  unavailableSeat: {
    backgroundColor: Colors.seatUnavailable,
    borderWidth: 2,
    borderColor: Colors.seatUnavailable,
  },
  seatText: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.semiBold,
    color: Colors.text,
  },
  seatTextSelected: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.semiBold,
    color: Colors.text,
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
  legendText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.textSecondary,
    fontWeight: Typography.fontWeight.medium,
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
    fontWeight: Typography.fontWeight.semiBold,
    color: Colors.text,
  },
  priceValue: {
    fontSize: Typography.fontSize.lg,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.primary,
  },
  proceedButton: {
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    ...Shadows.md,
  },
  proceedButtonDisabled: {
    backgroundColor: Colors.seatUnavailable,
    opacity: 0.6,
  },
  proceedIcon: {
    marginRight: Spacing.sm,
  },
  proceedButtonText: {
    color: Colors.text,
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.bold,
  },
});

export default SeatMap;
