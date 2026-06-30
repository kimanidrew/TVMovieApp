import React, {useEffect, useRef} from 'react';
import {View, Text, StyleSheet, Animated, Dimensions} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {colors} from '../theme/colors';

const {width, height} = Dimensions.get('window');

interface Props {
  onFinish: () => void;
}

export default function SplashScreen({onFinish}: Props) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    // Fade in and scale up
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
    ]).start();

    // After 2.5 seconds, fade out and transition
    const timer = setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }).start(() => {
        onFinish();
      });
    }, 2500);

    return () => clearTimeout(timer);
  }, [fadeAnim, scaleAnim, onFinish]);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{scale: scaleAnim}],
          },
        ]}
      >
        <Icon name="movie-open-play" size={100} color={colors.primary} style={styles.icon} />
        <Text style={styles.logoText}>MovieFlix</Text>
        <Text style={styles.subText}>AI TV Experience</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width,
    height,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background, // Deep premium dark background
  },
  content: {
    alignItems: 'center',
  },
  icon: {
    marginBottom: 20,
    textShadowColor: 'rgba(0, 240, 255, 0.6)',
    textShadowOffset: {width: 0, height: 0},
    textShadowRadius: 30,
  },
  logoText: {
    fontSize: 54,
    fontWeight: '900',
    color: colors.text,
    letterSpacing: 4,
    textTransform: 'uppercase',
  },
  subText: {
    fontSize: 18,
    color: '#FF007F', // Magenta accent
    fontWeight: '700',
    letterSpacing: 8,
    marginTop: 10,
    textTransform: 'uppercase',
  },
});
