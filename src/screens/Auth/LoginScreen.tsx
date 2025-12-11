import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AuthStackParamList} from '../../navigation/AuthStack';
import Button from '../../components/ui/Button';
import TextInput from '../../components/ui/TextInput';
import {useAuthStore} from '../../state/useAuthStore';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

const LoginScreen = ({navigation}: Props) => {
  const {signIn} = useAuthStore();

  const handleLogin = () => {
    // TODO: wire real auth
    signIn({id: 'demo-user', displayName: 'Futbolsever', isGuest: false});
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Football Career Match</Text>
      <TextInput placeholder="Email" keyboardType="email-address" autoCapitalize="none" />
      <TextInput placeholder="Password" secureTextEntry />
      <Button label="Login" onPress={handleLogin} />
      <Button
        label="Continue as Guest"
        variant="secondary"
        onPress={() => navigation.navigate('Guest')}
        style={styles.spaced}
      />
      <Text style={styles.link} onPress={() => navigation.navigate('Register')}>
        Create account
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
  spaced: {
    marginTop: 12,
  },
  link: {
    marginTop: 16,
    textAlign: 'center',
    color: '#1e88e5',
    fontWeight: '600',
  },
});

export default LoginScreen;
