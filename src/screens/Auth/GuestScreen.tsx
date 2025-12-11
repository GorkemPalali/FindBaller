import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Button from '../../components/ui/Button';
import {useAuthStore} from '../../state/useAuthStore';

const GuestScreen = () => {
  const {signInAsGuest} = useAuthStore();

  const handleGuest = () => {
    const nickname = `user${Math.floor(Math.random() * 900) + 100}vs`;
    signInAsGuest(nickname);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Play as Guest</Text>
      <Text style={styles.subtitle}>Hesap oluşturmadan hemen oyna.</Text>
      <Button label="Continue" onPress={handleGuest} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#fafafa',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 8,
    color: '#0d47a1',
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 16,
    color: '#546e7a',
  },
});

export default GuestScreen;
