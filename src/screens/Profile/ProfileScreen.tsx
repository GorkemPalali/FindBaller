import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import Button from '../../components/ui/Button';
import {useAuthStore} from '../../state/useAuthStore';

const ProfileScreen = () => {
  const {user, signOut} = useAuthStore();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.meta}>Name: {user?.displayName ?? 'Unknown'}</Text>
      <Text style={styles.meta}>Type: {user?.isGuest ? 'Guest' : 'Registered'}</Text>
      <Button label="Logout" variant="secondary" onPress={signOut} style={styles.spaced} />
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

export default ProfileScreen;
