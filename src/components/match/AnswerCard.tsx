import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

type Props = {
  playerName?: string;
  isCorrect?: boolean;
  answerTimeMs?: number;
};

const AnswerCard = ({playerName = '—', isCorrect, answerTimeMs}: Props) => {
  return (
    <View style={[styles.container, isCorrect === true ? styles.correct : null, isCorrect === false ? styles.incorrect : null]}>
      <Text style={styles.name}>{playerName}</Text>
      {answerTimeMs !== undefined ? (
        <Text style={styles.meta}>{(answerTimeMs / 1000).toFixed(2)}s</Text>
      ) : null}
      {isCorrect !== undefined ? (
        <Text style={styles.meta}>{isCorrect ? 'Correct' : 'Wrong'}</Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#eceff1',
    marginVertical: 8,
  },
  correct: {
    backgroundColor: '#c8e6c9',
  },
  incorrect: {
    backgroundColor: '#ffcdd2',
  },
  name: {
    fontWeight: '700',
    color: '#263238',
  },
  meta: {
    color: '#455a64',
  },
});

export default AnswerCard;
