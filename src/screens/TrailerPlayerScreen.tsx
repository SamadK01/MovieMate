import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../types';
import TrailerPlayer from '../components/TrailerPlayer';

type TrailerPlayerScreenNavigationProp = StackNavigationProp<RootStackParamList, 'TrailerPlayer'>;
type TrailerPlayerScreenRouteProp = RouteProp<RootStackParamList, 'TrailerPlayer'>;

const TrailerPlayerScreen: React.FC = () => {
  const navigation = useNavigation<TrailerPlayerScreenNavigationProp>();
  const route = useRoute<TrailerPlayerScreenRouteProp>();
  const { movieId } = route.params;

  const handleClose = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TrailerPlayer movieId={movieId} onClose={handleClose} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
});

export default TrailerPlayerScreen;
