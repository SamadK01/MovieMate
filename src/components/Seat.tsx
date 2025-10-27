import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';
import { Colors, Typography, BorderRadius, Shadows } from '../theme';

export interface SeatProps {
  id: string;
  number: number;
  type: 'available' | 'selected' | 'booked' | 'vip';
  onPress: () => void;
}

const Seat: React.FC<SeatProps> = ({ id: _id, number, type, onPress }) => {
  const getSeatStyle = () => {
    const baseStyle = [styles.seat];
    
    switch (type) {
      case 'selected':
        baseStyle.push(styles.selectedSeat);
        break;
      case 'booked':
        baseStyle.push(styles.bookedSeat);
        break;
      case 'vip':
        baseStyle.push(styles.vipSeat);
        break;
      default:
        baseStyle.push(styles.availableSeat);
    }
    
    return baseStyle;
  };

  const getTextStyle = () => {
    if (type === 'booked') {
      return styles.bookedText;
    }
    return styles.availableText;
  };

  return (
    <TouchableOpacity
      style={getSeatStyle()}
      onPress={onPress}
      disabled={type === 'booked'}
      activeOpacity={0.7}
    >
      <Text style={getTextStyle()}>{number}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  seat: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 2,
    ...Shadows.sm,
  },
  availableSeat: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: Colors.cardBorder,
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
  vipSeat: {
    backgroundColor: Colors.seatVip,
    borderWidth: 2,
    borderColor: Colors.seatVip,
  },
  availableText: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '600' as const,
    color: Colors.text,
  },
  bookedText: {
    fontSize: Typography.fontSize.sm,
    fontWeight: '600' as const,
    color: Colors.textSecondary,
  },
});

export default Seat;
