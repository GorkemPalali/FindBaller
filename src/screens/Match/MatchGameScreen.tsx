import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {MatchStackParamList} from '../../navigation/MatchStack';
import TeamLogos from '../../components/match/TeamLogos';
import TimerBar from '../../components/ui/TimerBar';
import TextInput from '../../components/ui/TextInput';
import Button from '../../components/ui/Button';
import {useMatchStore} from '../../state/useMatchStore';

type Props = NativeStackScreenProps<MatchStackParamList, 'MatchGame'>;

const MatchGameScreen = ({navigation}: Props) => {
  const {roundTimeMs, updateScore, p1Score, p2Score} = useMatchStore();
  const [answer, setAnswer] = useState('');
  const [running, setRunning] = useState(true);

  const handleSubmit = () => {
    // TODO: send to backend; stub scoring
    const newScores = {p1Score: p1Score + 1, p2Score};
    updateScore(newScores);
    setRunning(false);
    navigation.navigate('MatchResult');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Round</Text>
      <TimerBar durationMs={roundTimeMs} isRunning={running} />
      <TeamLogos team1="Team A" team2="Team B" />
      <TextInput placeholder="Player name" value={answer} onChangeText={setAnswer} />
      <Button label="Submit Answer" onPress={handleSubmit} />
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
});

export default MatchGameScreen;
