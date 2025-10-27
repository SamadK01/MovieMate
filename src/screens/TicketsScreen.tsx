import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Alert,
  ScrollView,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import {useRoute, RouteProp} from '@react-navigation/native';
import {Seat, SeatMap, MovieDetails, MainTabParamList} from '../types';
import {tmdbApi} from '../api/tmdb';
import SeatComponent from '../components/Seat';
import GradientButton from '../components/GradientButton';
import {generateSeatMap} from '../utils/helpers';

type TicketsScreenRouteProp = RouteProp<MainTabParamList, 'Tickets'>;

type Showtime = {
  time: string;
  hall: string;
  priceFrom: number;
  bonus?: number;
};

const DATES_TO_SHOW = 5;

const TicketsScreen: React.FC = () => {
  const route = useRoute<TicketsScreenRouteProp>();
  const {movieId} = route.params || {};

  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(true);

  const [selectedDateIndex, setSelectedDateIndex] = useState(0);
  const [selectedShowtimeIndex, setSelectedShowtimeIndex] = useState<number | null>(null);
  const [showSeatMap, setShowSeatMap] = useState(false);

  const [seatMap, setSeatMap] = useState<SeatMap>({
    rows: [],
    totalPrice: 0,
    selectedSeats: [],
  });

  const [zoomLevel, setZoomLevel] = useState(1);
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    (async () => {
      try {
        const idToUse = movieId || 550;
        const movieDetails = await tmdbApi.getMovieDetails(idToUse);
        setMovie(movieDetails);
      } catch {
        setMovie({
          id: 550,
          title: "The King's Man",
          overview: '',
          poster_path: '',
          backdrop_path: '',
          release_date: '2021-03-05',
          vote_average: 8.4,
          vote_count: 26280,
          adult: false,
          original_language: 'en',
          original_title: "The King's Man",
          popularity: 61.9,
          video: false,
          genre_ids: [18],
          genres: [{id: 18, name: 'Drama'}],
          runtime: 139,
          status: 'Released',
          tagline: '',
          budget: 0,
          revenue: 0,
          homepage: '',
          imdb_id: 'tt0137523',
          production_companies: [],
          production_countries: [],
          spoken_languages: [],
        });
      } finally {
        setLoading(false);
      }
    })();
    initSeatMap();
  }, [movieId]);

  const initSeatMap = () => {
    const rows = generateSeatMap(10, 15); // 10 rows x 15 seats
    // Mark last 2 rows as VIP
    const updatedRows = rows.map((row, idx) => {
      if (idx >= 8) {
        return row.map(seat => ({...seat, type: 'vip' as const, price: 150}));
      }
      return row;
    });
    setSeatMap({rows: updatedRows, totalPrice: 0, selectedSeats: []});
  };

  const dates = useMemo(() => {
    const today = new Date();
    return Array.from({length: DATES_TO_SHOW}).map((_, i) => {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const day = d.getDate();
      const monthShort = d.toLocaleString('en-US', {month: 'short'});
      return {label: `${day} ${monthShort}`, raw: d};
    });
  }, []);

  const showtimes: Showtime[] = useMemo(
    () => [
      {time: '12:30', hall: 'Cinetech • Hall 1', priceFrom: 50, bonus: 2500},
      {time: '13:30', hall: 'Cinetech • Hall 2', priceFrom: 75, bonus: 3000},
    ],
    [],
  );

  const handlePickShowtime = (index: number) => {
    setSelectedShowtimeIndex(index);
    setShowSeatMap(false);
  };

  const handleSeatSelect = (seat: Seat) => {
    if (seat.type === 'unavailable') return;
    
    setSeatMap(prev => {
      const updatedRows = prev.rows.map(row =>
        row.map(s => (s.id === seat.id ? {...s, isSelected: !s.isSelected} : s)),
      );
      const selectedSeats = updatedRows.flat().filter(s => s.isSelected);
      const totalPrice = selectedSeats.reduce((sum, s) => sum + s.price, 0);
      return {rows: updatedRows, totalPrice, selectedSeats};
    });
  };

  const proceed = () => {
    if (selectedShowtimeIndex == null) {
      Alert.alert('Pick a showtime', 'Please select a showtime.');
      return;
    }
    if (!showSeatMap) {
      setShowSeatMap(true);
      setTimeout(() => scrollRef.current?.scrollToEnd({animated: true}), 200);
      return;
    }
    if (seatMap.selectedSeats.length === 0) {
      Alert.alert('No Seats Selected', 'Please select at least one seat.');
      return;
    }
    Alert.alert(
      'Proceed to Payment',
      `You selected ${seatMap.selectedSeats.length} seat(s) • $${seatMap.totalPrice}`,
    );
  };

  const renderSeat = (seat: Seat) => {
    let t: 'available' | 'selected' | 'booked' | 'vip' = 'available';
    if (seat.isSelected) t = 'selected';
    else if (seat.type === 'vip') t = 'vip';
    else if (seat.type === 'unavailable') t = 'booked';
    
    return (
      <SeatComponent
        key={seat.id}
        id={seat.id}
        number={seat.number}
        type={t}
        onPress={() => handleSeatSelect(seat)}
      />
    );
  };

  const renderRow = (rowSeats: Seat[], rowIndex: number) => (
    <View key={`row-${rowIndex}`} style={styles.row}>
      <Text style={styles.rowLabel}>{rowSeats[0].row}</Text>
      <View style={styles.seatsContainer}>{rowSeats.map(renderSeat)}</View>
    </View>
  );

  const MiniSeatMap = () => (
    <View style={styles.miniSeatWrap}>
      {Array.from({length: 6}).map((_, r) => (
        <View key={`mrow-${r}`} style={styles.miniRow}>
          {Array.from({length: 12}).map((__, c) => {
            const isUnavailable = Math.random() > 0.8;
            const isVIP = r >= 4;
            let color = '#22d3ee'; // cyan for regular
            if (isUnavailable) color = '#64748b';
            else if (isVIP) color = '#7c3aed'; // purple for VIP
            
            return (
              <View
                key={`mcell-${r}-${c}`}
                style={[styles.miniDot, {backgroundColor: color}]}
              />
            );
          })}
        </View>
      ))}
    </View>
  );

  if (loading || !movie) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#22d3ee" />
        <Text style={styles.loadingText}>Loading…</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.movieTitle}>{movie.title}</Text>
        <Text style={styles.headerSub}>
          {showSeatMap
            ? `${new Date(movie.release_date).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })} • 12:30 Hall 1`
            : `In Theaters ${new Date(movie.release_date).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}`}
        </Text>
      </View>

      <ScrollView ref={scrollRef} style={styles.scroll} showsVerticalScrollIndicator={false}>
        {!showSeatMap ? (
          <>
            {/* Dates */}
            <View style={styles.block}>
              <Text style={styles.blockTitle}>Date</Text>
              <FlatList
                horizontal
                data={dates}
                keyExtractor={(_, i) => `d-${i}`}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{paddingHorizontal: 20}}
                renderItem={({item, index}) => {
                  const selected = index === selectedDateIndex;
                  return (
                    <TouchableOpacity
                      onPress={() => {
                        setSelectedDateIndex(index);
                        setSelectedShowtimeIndex(null);
                        setShowSeatMap(false);
                      }}
                      style={[styles.dateChip, selected && styles.dateChipSelected]}>
                      <Text style={[styles.dateChipTxt, selected && styles.dateChipTxtSelected]}>
                        {item.label}
                      </Text>
                    </TouchableOpacity>
                  );
                }}
              />
            </View>

            {/* Showtimes */}
            <FlatList
              horizontal
              data={showtimes}
              keyExtractor={(_, i) => `s-${i}`}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{paddingHorizontal: 20, paddingBottom: 100}}
              renderItem={({item, index}) => {
                const selected = index === selectedShowtimeIndex;
                return (
                  <TouchableOpacity
                    activeOpacity={0.9}
                    onPress={() => handlePickShowtime(index)}
                    style={[styles.showCard, selected && styles.showCardSelected]}>
                    <Text style={styles.showTime}>{item.time}</Text>
                    <Text style={styles.showHall}>{item.hall}</Text>
                    <View style={styles.miniSeatCard}>
                      <MiniSeatMap />
                    </View>
                    <Text style={styles.priceRow}>
                      From <Text style={styles.priceBold}>{item.priceFrom}$</Text>
                      {item.bonus && (
                        <Text style={styles.bonusTxt}> or {item.bonus} bonus</Text>
                      )}
                    </Text>
                  </TouchableOpacity>
                );
              }}
            />
          </>
        ) : (
          <>
            {/* Screen */}
            <View style={styles.screenContainer}>
              <View style={styles.screenBar} />
              <Text style={styles.screenLabel}>SCREEN</Text>
            </View>

            {/* Seat Map */}
            <View style={[styles.seatMap, {transform: [{scale: zoomLevel}]}]}>
              {seatMap.rows.map((row, idx) => renderRow(row, idx))}
            </View>

            {/* Zoom Controls */}
            <View style={styles.zoomControls}>
              <TouchableOpacity
                onPress={() => setZoomLevel(Math.max(0.7, zoomLevel - 0.1))}
                style={styles.zoomButton}>
                <Text style={styles.zoomButtonText}>−</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setZoomLevel(Math.min(1.3, zoomLevel + 0.1))}
                style={styles.zoomButton}>
                <Text style={styles.zoomButtonText}>+</Text>
              </TouchableOpacity>
            </View>

            {/* Legend */}
            <View style={styles.legend}>
              <View style={styles.legendRow}>
                <LegendSwatch label="Selected" color="#fbbf24" />
                <LegendSwatch label="Not available" color="#64748b" />
              </View>
              <View style={styles.legendRow}>
                <LegendSwatch label="VIP (150$)" color="#7c3aed" />
                <LegendSwatch label="Regular (50 $)" color="#22d3ee" />
              </View>
            </View>

            {/* Selected Info */}
            {seatMap.selectedSeats.length > 0 && (
              <View style={styles.selectedInfo}>
                <Text style={styles.selectedInfoText}>
                  {seatMap.selectedSeats.length} / {seatMap.selectedSeats.length} row
                </Text>
                <TouchableOpacity onPress={() => setSeatMap(prev => ({
                  ...prev,
                  rows: prev.rows.map(r => r.map(s => ({...s, isSelected: false}))),
                  selectedSeats: [],
                  totalPrice: 0
                }))}>
                  <Text style={styles.selectedInfoClose}>×</Text>
                </TouchableOpacity>
              </View>
            )}
          </>
        )}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.priceContainer}>
          <Text style={styles.priceLabel}>Total Price</Text>
          <Text style={styles.priceValue}>$ {seatMap.totalPrice}</Text>
        </View>
        <GradientButton
          title={showSeatMap ? 'Proceed to pay' : 'Select Seats'}
          onPress={proceed}
          disabled={selectedShowtimeIndex == null}
        />
      </View>
    </View>
  );
};

const LegendSwatch = ({label, color}: {label: string; color: string}) => (
  <View style={styles.legendItem}>
    <View style={[styles.legendSeat, {backgroundColor: color}]} />
    <Text style={styles.legendText}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#0f172a'},

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0f172a',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#94a3b8',
    fontWeight: '500',
  },

  header: {
    paddingTop: 60,
    paddingBottom: 20,
    alignItems: 'center',
    backgroundColor: '#0f172a',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#1e293b',
  },
  movieTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#f1f5f9',
    marginBottom: 8,
  },
  headerSub: {
    fontSize: 14,
    color: '#22d3ee',
    fontWeight: '500',
  },

  scroll: {flex: 1},
  block: {paddingVertical: 20},
  blockTitle: {
    marginLeft: 20,
    marginBottom: 12,
    fontSize: 16,
    fontWeight: '600',
    color: '#f1f5f9',
  },

  // Date chips
  dateChip: {
    marginRight: 8,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
    backgroundColor: '#1e293b',
  },
  dateChipSelected: {
    backgroundColor: '#22d3ee',
  },
  dateChipTxt: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f1f5f9',
  },
  dateChipTxtSelected: {
    color: '#0f172a',
  },

  // Showtime card
  showCard: {
    width: 280,
    marginRight: 12,
    padding: 16,
    borderRadius: 16,
    backgroundColor: '#1e293b',
    borderWidth: 2,
    borderColor: '#1e293b',
  },
  showCardSelected: {
    borderColor: '#22d3ee',
  },
  showTime: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f1f5f9',
    marginBottom: 4,
  },
  showHall: {
    fontSize: 13,
    color: '#94a3b8',
    fontWeight: '500',
    marginBottom: 12,
  },
  miniSeatCard: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#334155',
    padding: 8,
    backgroundColor: '#0f172a',
    marginBottom: 12,
  },
  miniSeatWrap: {gap: 3},
  miniRow: {flexDirection: 'row', gap: 4, justifyContent: 'center'},
  miniDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  priceRow: {
    fontSize: 13,
    color: '#94a3b8',
    fontWeight: '500',
  },
  priceBold: {
    color: '#f1f5f9',
    fontWeight: '600',
  },
  bonusTxt: {color: '#94a3b8'},

  // Seat area
  screenContainer: {
    alignItems: 'center',
    marginTop: 30,
    marginBottom: 30,
  },
  screenBar: {
    width: '80%',
    height: 4,
    backgroundColor: '#22d3ee',
    borderRadius: 2,
    marginBottom: 8,
  },
  screenLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#94a3b8',
    letterSpacing: 2,
  },
  seatMap: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    justifyContent: 'center',
  },
  rowLabel: {
    width: 30,
    textAlign: 'center',
    fontSize: 12,
    color: '#94a3b8',
    fontWeight: '600',
  },
  seatsContainer: {
    flexDirection: 'row',
    gap: 6,
  },

  // Zoom controls
  zoomControls: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 40,
    marginVertical: 20,
  },
  zoomButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#334155',
    backgroundColor: '#1e293b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  zoomButtonText: {
    fontSize: 24,
    color: '#f1f5f9',
    fontWeight: '400',
  },

  // Legend
  legend: {
    padding: 20,
    backgroundColor: '#1e293b',
    borderRadius: 16,
    marginHorizontal: 20,
    marginBottom: 20,
  },
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  legendSeat: {
    width: 20,
    height: 20,
    borderRadius: 4,
    marginRight: 8,
  },
  legendText: {
    fontSize: 13,
    color: '#94a3b8',
    fontWeight: '500',
  },

  // Selected info
  selectedInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 100,
    padding: 12,
    backgroundColor: '#1e293b',
    borderRadius: 12,
  },
  selectedInfoText: {
    fontSize: 14,
    color: '#f1f5f9',
    fontWeight: '500',
  },
  selectedInfoClose: {
    fontSize: 24,
    color: '#f1f5f9',
    fontWeight: '300',
  },

  // Footer
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: '#0f172a',
    borderTopWidth: 1,
    borderTopColor: '#1e293b',
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  priceLabel: {
    fontSize: 13,
    color: '#94a3b8',
    fontWeight: '500',
  },
  priceValue: {
    fontSize: 24,
    color: '#f1f5f9',
    fontWeight: '700',
  },
});

export default TicketsScreen;