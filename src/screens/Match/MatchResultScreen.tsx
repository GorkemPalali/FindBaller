import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {MatchStackParamList} from '../../navigation/MatchStack';
import Button from '../../components/ui/Button';
import {useMatchStore} from '../../state/useMatchStore';

type Props = NativeStackScreenProps<MatchStackParamList, 'MatchResult'>;

const MatchResultScreen = ({navigation}: Props) => {
  const {p1Score, p2Score, resetScores} = useMatchStore();

  const handlePlayAgain = () => {
    navigation.popToTop();
  };

  const handleExit = () => {
    resetScores();
    navigation.navigate('MatchLobby');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Match Result</Text>
      <Text style={styles.score}>You: {p1Score}</Text>
      <Text style={styles.score}>Opponent: {p2Score}</Text>
      <Button label="Play Again" onPress={handlePlayAgain} />
      <Button label="Back to Lobby" variant="secondary" onPress={handleExit} style={styles.spaced} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fafafa',
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0d47a1',
    marginBottom: 8,
    textAlign: 'center',
  },
  score: {
    textAlign: 'center',
    color: '#455a64',
    marginBottom: 4,
  },
  spaced: {
    marginTop: 12,
  },
});

export default MatchResultScreen;
