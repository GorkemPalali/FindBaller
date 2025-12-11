import React from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import Button from '../../components/ui/Button';

const mockEmojis = [
  {id: 1, name: 'Fire', price: 100},
  {id: 2, name: 'Clap', price: 80},
];

const StoreScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Emoji Store</Text>
      <FlatList
        data={mockEmojis}
        keyExtractor={item => String(item.id)}
        renderItem={({item}) => (
          <View style={styles.card}>
            <Text style={styles.emoji}>{item.name}</Text>
            <Text style={styles.price}>{item.price} coin</Text>
            <Button label="Buy" onPress={() => {}} />
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fafafa',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0d47a1',
    marginBottom: 8,
  },
  card: {
    backgroundColor: '#eceff1',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  emoji: {
    fontWeight: '700',
    color: '#263238',
  },
  price: {
    color: '#455a64',
    marginBottom: 8,
  },
});

export default StoreScreen;
