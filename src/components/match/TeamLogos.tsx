import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

type Props = {
  team1?: string;
  team2?: string;
};

const TeamLogos = ({team1 = 'Team A', team2 = 'Team B'}: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Text style={styles.logoText}>{team1}</Text>
      </View>
      <Text style={styles.vs}>VS</Text>
      <View style={styles.logo}>
        <Text style={styles.logoText}>{team2}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 16,
  },
  logo: {
    backgroundColor: '#eceff1',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
  },
  logoText: {
    fontWeight: '700',
    color: '#263238',
  },
  vs: {
    marginHorizontal: 12,
    fontWeight: '700',
    color: '#ff7043',
  },
});

export default TeamLogos;
