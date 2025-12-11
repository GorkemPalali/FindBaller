import React from 'react';
import {
  TextInput as RNTextInput,
  StyleSheet,
  TextInputProps,
  View,
  Text,
} from 'react-native';

type Props = TextInputProps & {
  label?: string;
  error?: string;
};

const TextInput = ({label, error, style, ...rest}: Props) => {
  return (
    <View style={styles.container}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <RNTextInput
        {...rest}
        style={[styles.input, error ? styles.inputError : null, style]}
        placeholderTextColor="#9e9e9e"
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  label: {
    marginBottom: 4,
    color: '#0d47a1',
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#cfd8dc',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#263238',
  },
  inputError: {
    borderColor: '#e53935',
  },
  error: {
    marginTop: 4,
    color: '#e53935',
    fontSize: 12,
  },
});

export default TextInput;
