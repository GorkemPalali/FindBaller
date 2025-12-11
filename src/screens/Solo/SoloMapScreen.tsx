import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Button from '../../components/ui/Button';
import {useNavigation} from '@react-navigation/native';

const SoloMapScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Solo Career</Text>
      <Text style={styles.subtitle}>Seviyeleri sırayla tamamla.</Text>
      <Button label="Start Level (stub)" onPress={() => navigation.navigate('Match' as never)} />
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
  subtitle: {
    color: '#455a64',
    marginBottom: 16,
  },
});

export default SoloMapScreen;
