import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {MatchStackParamList} from '../../navigation/MatchStack';
import Button from '../../components/ui/Button';
import {useMatchStore} from '../../state/useMatchStore';

type Props = NativeStackScreenProps<MatchStackParamList, 'MatchLobby'>;

const MatchLobbyScreen = ({navigation}: Props) => {
  const {matchType, leagueId, setLeague, resetScores} = useMatchStore();

  const handleStart = () => {
    resetScores();
    navigation.navigate('MatchGame');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Match Lobby</Text>
      <Text style={styles.meta}>Type: {matchType}</Text>
      <Text style={styles.meta}>League: {leagueId ?? 'Select'}</Text>
      <Button label="Select League (stub)" variant="secondary" onPress={() => setLeague(1)} />
      <Button label="Start Match" onPress={handleStart} style={styles.spaced} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fafafa',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0d47a1',
    marginBottom: 8,
  },
  meta: {
    color: '#455a64',
    marginBottom: 8,
  },
  spaced: {
    marginTop: 12,
  },
});

export default MatchLobbyScreen;
