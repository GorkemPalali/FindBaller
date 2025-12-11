import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AuthStackParamList} from '../../navigation/AuthStack';
import Button from '../../components/ui/Button';
import TextInput from '../../components/ui/TextInput';
import {useAuthStore} from '../../state/useAuthStore';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

const RegisterScreen = ({navigation}: Props) => {
  const {signIn} = useAuthStore();

  const handleRegister = () => {
    // TODO: wire real register
    signIn({id: 'new-user', displayName: 'Yeni Oyuncu', isGuest: false});
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>
      <TextInput placeholder="Display Name" autoCapitalize="words" />
      <TextInput placeholder="Email" keyboardType="email-address" autoCapitalize="none" />
      <TextInput placeholder="Password" secureTextEntry />
      <Button label="Sign Up" onPress={handleRegister} />
      <Text style={styles.link} onPress={() => navigation.goBack()}>
        Already have an account? Login
      </Text>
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
    marginBottom: 16,
    color: '#0d47a1',
    textAlign: 'center',
  },
  link: {
    marginTop: 16,
    textAlign: 'center',
    color: '#1e88e5',
    fontWeight: '600',
  },
});

export default RegisterScreen;
