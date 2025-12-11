import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Button from '../../components/ui/Button';
import {useNavigation} from '@react-navigation/native';
import {useAuthStore} from '../../state/useAuthStore';
import {useMatchStore} from '../../state/useMatchStore';

const HomeScreen = () => {
  const navigation = useNavigation();
  const {user} = useAuthStore();
  const {setMatchType} = useMatchStore();

  const goRanked = () => {
    setMatchType('RANKED');
    navigation.navigate('Match' as never);
  };

  const goFriendly = () => {
    setMatchType('FRIENDLY');
    navigation.navigate('Match' as never);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome{user ? `, ${user.displayName}` : ''}</Text>
      <Text style={styles.subtitle}>Hızlı 15 sn turlarla 5 puana ulaş.</Text>
      <Button label="Play Ranked" onPress={goRanked} />
      <Button label="Play Friendly" onPress={goFriendly} variant="secondary" style={styles.spaced} />
      <Button
        label="Solo Career"
        onPress={() => navigation.navigate('Solo' as never)}
        variant="secondary"
        style={styles.spaced}
      />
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
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 8,
    color: '#0d47a1',
  },
  subtitle: {
    color: '#546e7a',
    marginBottom: 16,
  },
  spaced: {
    marginTop: 12,
  },
});

export default HomeScreen;
