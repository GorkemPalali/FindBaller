import React, {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import TextInput from '../../components/ui/TextInput';
import Button from '../../components/ui/Button';
import TimerBar from '../../components/ui/TimerBar';
import TeamLogos from '../../components/match/TeamLogos';

const SoloGameScreen = () => {
  const [answer, setAnswer] = useState('');
  const [running, setRunning] = useState(true);

  const handleSubmit = () => {
    setRunning(false);
    // TODO: integrate solo answer API
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Solo Round</Text>
      <TimerBar durationMs={15000} isRunning={running} />
      <TeamLogos team1="Team A" team2="Team B" />
      <TextInput placeholder="Player name" value={answer} onChangeText={setAnswer} />
      <Button label="Submit" onPress={handleSubmit} />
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

export default SoloGameScreen;
