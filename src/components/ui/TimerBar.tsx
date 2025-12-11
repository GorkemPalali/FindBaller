import React, {useEffect, useRef} from 'react';
import {Animated, StyleSheet, View} from 'react-native';

type Props = {
  durationMs: number;
  isRunning: boolean;
};

const TimerBar = ({durationMs, isRunning}: Props) => {
  const widthAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (isRunning) {
      widthAnim.setValue(1);
      Animated.timing(widthAnim, {
        toValue: 0,
        duration: durationMs,
        useNativeDriver: false,
      }).start();
    }
  }, [durationMs, isRunning, widthAnim]);

  return (
    <View style={styles.track}>
      <Animated.View
        style={[
          styles.thumb,
          {
            flex: widthAnim,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  track: {
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
    overflow: 'hidden',
  },
  thumb: {
    backgroundColor: '#ff7043',
  },
});

export default TimerBar;
