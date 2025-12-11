import React from 'react';
import {Pressable, StyleSheet, Text, ViewStyle} from 'react-native';

type Props = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
  style?: ViewStyle;
};

const Button = ({label, onPress, variant = 'primary', style}: Props) => {
  return (
    <Pressable
      onPress={onPress}
      style={({pressed}) => [
        styles.base,
        variant === 'secondary' ? styles.secondary : styles.primary,
        pressed && styles.pressed,
        style,
      ]}>
      <Text style={variant === 'secondary' ? styles.secondaryText : styles.text}>
        {label}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  primary: {
    backgroundColor: '#1e88e5',
  },
  secondary: {
    backgroundColor: '#e3f2fd',
    borderWidth: 1,
    borderColor: '#90caf9',
  },
  pressed: {
    opacity: 0.85,
  },
  text: {
    color: '#fff',
    fontWeight: '600',
  },
  secondaryText: {
    color: '#0d47a1',
    fontWeight: '600',
  },
});

export default Button;
