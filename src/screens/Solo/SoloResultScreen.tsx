import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Button from '../../components/ui/Button';

const SoloResultScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Solo Result</Text>
      <Text style={styles.subtitle}>6+ doğru ile seviye geçilir.</Text>
      <Button label="Back to Map" onPress={() => {}} />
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
  subtitle: {
    textAlign: 'center',
    color: '#455a64',
    marginBottom: 16,
  },
});

export default SoloResultScreen;
